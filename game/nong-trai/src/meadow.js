import { scene, T } from "./shapes.js";
import { ground } from "./trails.js";
// Elliptical patches along the paths. Each owns only instance data.
const patches = [
  [3.7, 3.17, 2.65, 0.38],
  [1.65, 8, 0.46, 4],
  [6.9, 5.4, 0.8, 3],
  [9.4, -4, 0.72, 3.2],
  [6.8, 14.6, 4.6, 0.63],
  [4, 20, 0.84, 3],
  [9, 26.7, 3.7, 0.83],
  [14, 6, 1.35, 4],
  [19, -4, 1.54, 3.5],
  [4.1, -13, 3, 0.92],
];
export function meadow() {
  const beds = patches.flatMap(([x, z, w, h]) =>
    [-x, x].map((a) => ({ x: a, z, w, h })),
  );
  const geo = new T.BufferGeometry(),
    pos = [],
    color = [],
    idx = [];
  for (let i = 0; i < 5; i++) {
    const a = i * 2.4,
      x = Math.cos(a),
      z = Math.sin(a),
      b = i * 6,
      h = 0.18 + 0.069 * Math.cos(7 * i);
    for (let j = 0; j < 3; j++) {
      const u = j * 0.5,
        r = 0.022 + 0.13 * u * u,
        w = 0.019 - 0.016 * u * u;
      for (const d of [-1, 1]) {
        pos.push(x * r + d * z * w, h * u, z * r - d * x * w);
        color.push(0.35 + u * 0.62, 0.52 + 0.46 * u, 0.22 + 0.39 * u);
      }
      if (j < 2) {
        const k = b + j * 2;
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
  }
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(color, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const clock = { value: 0 },
    mat = new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true });
  mat.onBeforeCompile = (s) => {
    s.uniforms.windTime = clock;
    s.vertexShader =
      "uniform float windTime;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n transformed.x+=position.y*position.y*.83*sin(windTime*1.7+instanceMatrix[3].x*2.+instanceMatrix[3].z);",
      );
  };
  const dummy = new T.Object3D(),
    tint = new T.Color();
  function plant(b, id) {
    let seed = 131 + id;
    const rand = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    const mesh = new T.InstancedMesh(geo, mat, 156);
    for (let i = 0; i < 156; i++) {
      const a = rand() * 6.283,
        r = Math.sqrt(rand()),
        x = b.x + Math.cos(a) * r * b.w,
        z = b.z + Math.sin(a) * r * b.h;
      dummy.position.set(x, ground(x, z) + 0.006, z);
      dummy.rotation.y = rand() * 6.28;
      dummy.scale.setScalar(0.41 + rand() * 0.8);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(
        i,
        tint.setHSL(0.19 + rand() * 0.084, 0.62, 0.49 + rand() * 0.22),
      );
    }
    mesh.computeBoundingSphere();
    mesh.receiveShadow = true;
    scene.add(mesh);
    b.mesh = mesh;
  }
  return (camera, t, season, light) => {
    clock.value = t;
    mat.color.set([0xffffff, 0xfaffc3, 0xffb562, 0xddeeff][season]);
    beds.forEach((b, id) => {
      const d = Math.hypot(camera.position.x - b.x, camera.position.z - b.z);
      const limit = light ? 12 : 24;
      if (!b.mesh && d < limit) plant(b, id);
      if (!b.mesh) return;
      if (d > limit + 6) {
        scene.remove(b.mesh);
        b.mesh.dispose();
        b.mesh = null;
        return;
      }
      b.mesh.count = Math.round(
        (light ? 52 : 156) * Math.min(1, Math.max(0, (limit - d) / 5)),
      );
      b.mesh.visible = b.mesh.count > 0 && season !== 3;
    });
  };
}
