import { T } from "./shapes.js";
import { cloth } from "./materials.js";
import { unzlibSync } from "three/addons/libs/fflate.module.js";

// Slot order is shared with tools/atelier.py. Bind to the existing animated
// meshes instead of replacing the character controller or the skeleton.
const slots = [
  "torso",
  "face",
  "cheeks",
  "locksRoot",
  "hat",
  "shoulder0",
  "elbow0",
  "wrist0",
  "foot0",
  "shoulder1",
  "elbow1",
  "wrist1",
  "foot1",
  "plush",
  "bunEyes",
  "ear0",
  "ear1",
  "bow",
];
async function unpack() {
  let response;
  if (location.protocol === "file:") {
    await new Promise((done, fail) => {
      const el = document.createElement("script");
      el.src = "art/atelier.js";
      el.onload = () => {
        el.remove();
        done();
      };
      el.onerror = fail;
      document.head.append(el);
    });
    const bytes = atob(window.atelierData);
    delete window.atelierData;
    const local = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) local[i] = bytes.charCodeAt(i);
    response = new Response(local);
  } else response = await fetch("art/atelier.bin");
  if (!response.ok) throw Error("Thiếu dữ liệu nhân vật");
  if (typeof DecompressionStream !== "undefined" && response.body)
    return new Response(
      response.body.pipeThrough(new DecompressionStream("deflate")),
    ).arrayBuffer();
  return unzlibSync(new Uint8Array(await response.arrayBuffer())).buffer;
}
function geometryReader(buffer) {
  let offset = 0;
  function read(C, n) {
    const size = C.BYTES_PER_ELEMENT * n,
      start = offset;
    offset += size;
    return start % C.BYTES_PER_ELEMENT
      ? new C(buffer.slice(start, offset))
      : new C(buffer, start, n);
  }
  function mesh(i) {
    const [n, len] = read(Uint32Array, 2);
    const pos = read(Int16Array, n * 3),
      normal = read(Int8Array, n * 3),
      color = read(Uint8Array, n * 3);
    const g = new T.BufferGeometry(),
      xyz = new Float32Array(n * 3);
    for (let k = 0; k < xyz.length; k++) {
      xyz[k] = pos[k] / 20000;
      color[k] = Math.round((color[k] * color[k]) / 255);
    }
    g.setAttribute("position", new T.BufferAttribute(xyz, 3));
    g.setAttribute("normal", new T.BufferAttribute(normal, 3, true));
    g.setAttribute("color", new T.BufferAttribute(color, 3, true));
    g.setIndex(
      new T.BufferAttribute(
        read(n < 65536 ? Uint16Array : Uint32Array, len),
        1,
      ),
    );
    if (i === 2) {
      const uv = new Float32Array(n * 2);
      for (let k = 0; k < n; k++) {
        uv[2 * k] = xyz[k * 3 + 2] < 0 ? 0.01 : 0.5 + xyz[k * 3] / 1.12;
        uv[2 * k + 1] = 0.5 + xyz[k * 3 + 1] / 1.12;
      }
      g.setAttribute("uv", new T.BufferAttribute(uv, 2));
    }
    if (i === 3) {
      const ids = new Uint8Array(4 * n),
        weights = new Float32Array(4 * n);
      for (let k = 0; k < n; k++) {
        const w = T.MathUtils.smoothstep(-xyz[k * 3 + 1], 0.02, 0.85);
        ids[4 * k + 1] = 1;
        weights[4 * k] = 1 - w;
        weights[4 * k + 1] = w;
      }
      g.setAttribute("skinIndex", new T.BufferAttribute(ids, 4));
      g.setAttribute("skinWeight", new T.BufferAttribute(weights, 4));
    }
    return g;
  }
  return {
    mesh,
    spines: (n) => read(Int16Array, n * 9),
    done: () => offset === buffer.byteLength,
  };
}
// One reusable triangular tube, bent around three sampled points per fibre.
function fleece(spines, material) {
  const g = new T.InstancedBufferGeometry(),
    p = [],
    faces = [];
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 3; k++) {
      const u = (k * 2 * Math.PI) / 3;
      p.push(Math.cos(u), Math.sin(u), j);
      if (j) {
        const a = 3 * j + k,
          b = 3 * j + ((k + 1) % 3);
        faces.push(a - 3, a, b, b, b - 3, a - 3);
      }
    }
  g.setIndex(faces);
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  const strands = new T.InstancedInterleavedBuffer(spines, 9);
  ["baseP", "midP", "tipP"].forEach((name, i) =>
    g.setAttribute(name, new T.InterleavedBufferAttribute(strands, 3, i * 3)),
  );
  const o = new T.Mesh(g, material);
  o.frustumCulled = false;
  o.name = "Lông nhung";
  o.raycast = () => {};
  return o;
}
function velvet() {
  const m = new T.MeshLambertMaterial({ color: 0xffebd3, side: T.FrontSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      "attribute vec3 baseP,midP,tipP;\n" +
      s.vertexShader
        .replace(
          "#include <beginnormal_vertex>",
          `
 vec3 axis=normalize(tipP-baseP);
 vec3 side=normalize(cross(axis,abs(axis.z)<.95?vec3(0.,0.,1.):vec3(1.,0.,0.)));
 vec3 radial=position.x*side+position.y*cross(side,axis);
 vec3 objectNormal=normalize(axis+.34*radial);
 `,
        )
        .replace(
          "#include <begin_vertex>",
          `
 vec3 spine=position.z<.5?baseP:(position.z<1.5?midP:tipP);
 vec3 transformed=spine*.00005+radial*(position.z<.5?.0014:(position.z<1.5?.001:.00014));
 `,
        );
  };
  return m;
}
export function atelier(cast, notify) {
  const parts = slots.map((key) =>
    cast.get(key).getObjectByProperty("isMesh", true),
  );
  const originals = parts.map((o) => o.geometry),
    extras = [],
    fur = [];
  let detailed,
    requested = false,
    last = -1;
  async function load() {
    requested = true;
    try {
      const reader = geometryReader(await unpack());
      const meshes = [];
      for (let i = 0; i < 22; i++) {
        meshes.push(reader.mesh(i));
        if (i % 5 === 4) await new Promise((resolve) => setTimeout(resolve, 0));
      }
      const mat = velvet();
      for (const [key, count] of [
        ["plush", 46000],
        ["ear0", 4600],
        ["ear1", 4600],
      ]) {
        const o = fleece(reader.spines(count), mat);
        o.visible = false;
        cast.get(key).add(o);
        fur.push([o, count]);
      }
      if (!reader.done()) throw Error("Sai dữ liệu nhân vật");
      meshes.slice(18).forEach((g, i) => {
        const o = new T.Mesh(g);
        o.visible = false;
        cast.get(i === 3 ? "torso" : "hat").add(o);
        cloth(o);
        extras.push(o);
      });
      detailed = meshes;
    } catch (e) {
      console.error(e);
      notify("Chưa tải được chi tiết nhân vật. Vườn vẫn chơi được.");
    }
  }
  return (mode, slow, view, camera, quality) => {
    const distance =
      camera.position.distanceTo(cast.girl.position) /
      camera.zoom /
      cast.girl.scale.x;
    const near = view === 2 || view === 3 || view === 4 || distance < 6;
    const level =
      mode === 0
        ? 0
        : mode === 2
          ? 3
          : slow
            ? near
              ? 1
              : 0
            : near
              ? quality >= 2
                ? 3
                : 2
              : quality >= 2
                ? 2
                : 1;
    if (level && !requested) load();
    if (!detailed || last === level) return;
    last = level;
    parts[2].userData.faceSize = level === 3 ? 2048 : level === 0 ? 512 : 1024;
    parts.forEach((o, i) => {
      const fine =
        level >= 2 || (level === 1 && [2, 7, 11, 15, 16].includes(i));
      o.geometry = fine ? detailed[i] : originals[i];
      if (o.isSkinnedMesh) o.boundingSphere = null;
    });
    extras.forEach(
      (o, i) => (o.visible = level >= 2 || (level === 1 && i >= 2)),
    );
    for (const [o, n] of fur) {
      o.visible = level >= 2;
      o.geometry.instanceCount = level === 3 ? n : Math.floor(n * 0.25);
    }
  };
}
