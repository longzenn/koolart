import * as T from "three";
export { T };
export const scene = new T.Scene();
export function group(parent, x = 0, y = 0, z = 0) {
  const o = new T.Group();
  parent.add(o);
  o.position.set(x, y, z);
  return o;
}
const geometries = {},
  materials = {};
function shape(parent, key, make, c, x, y, z, w, h, d) {
  const geo = (geometries[key] ??= make());
  const mat = (materials[c] ??= new T.MeshLambertMaterial({
    color: c,
    flatShading: false,
  }));
  const o = new T.Mesh(geo, mat);
  parent.add(o);
  o.position.set(x, y, z);
  o.scale.set(w, h, d);
  o.castShadow = o.receiveShadow = true;
  return o;
}
export const ball = (o, c, x, y, z, w, h = w, d = w) =>
  shape(o, "ball", () => new T.SphereGeometry(1, 10, 7), c, x, y, z, w, h, d);
export const box = (o, c, x, y, z, w, h, d) =>
  shape(
    o,
    "box",
    () => new RoundedBoxGeometry(1, 1, 1, 1, 0.115),
    c,
    x,
    y,
    z,
    w,
    h,
    d,
  );
export const tube = (o, c, x, y, z, r, h, b = r, n = 12) =>
  shape(
    o,
    n + "c" + (r / b).toFixed(3),
    () => new T.CylinderGeometry(r / b, 1, 1, n),
    c,
    x,
    y,
    z,
    b,
    h,
    b,
  );
export const rock = (o, c, x, y, z, w, h = w, d = w) =>
  shape(
    o,
    "rock",
    () => {
      const g = new T.IcosahedronGeometry(1);
      g.setAttribute("normal", g.attributes.position.clone());
      return g;
    },
    c,
    x,
    y,
    z,
    w,
    h,
    d,
  );
export function batch(root, keep) {
  root.updateWorldMatrix(true, true);
  const separate = [];
  const list = new Map(),
    inv = root.matrixWorld.clone().invert();
  root.traverse((o) => {
    if (o.isMesh) {
      if (o.material === keep) {
        separate.push(o);
        return;
      }
      if (!list.has(o.geometry)) list.set(o.geometry, []);
      list.get(o.geometry).push(o);
    }
  });
  for (const obj of separate) root.attach(obj);
  root.clear();
  for (const obj of separate) root.add(obj);
  for (const [geo, arr] of list) {
    const mesh = new T.InstancedMesh(
      geo,
      (materials.white ??= new T.MeshLambertMaterial({ flatShading: false })),
      arr.length,
    );
    arr.forEach((o, i) => {
      mesh.setMatrixAt(i, o.matrixWorld.premultiply(inv));
      mesh.setColorAt(i, o.material.color);
    });
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
}
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export function soft(o, c, x, y, z, w, h = w, d = w) {
  return shape(
    o,
    "soft",
    () => new T.SphereGeometry(1, 20, 13),
    c,
    x,
    y,
    z,
    w,
    h,
    d,
  );
}
export function profile(o, c, x, y, z, points, segments = 32) {
  return shape(
    o,
    "lathe" + segments + JSON.stringify(points),
    () =>
      new T.LatheGeometry(
        points.map(([x, y]) => new T.Vector2(x, y)),
        segments,
      ),
    c,
    x,
    y,
    z,
    1,
    1,
    1,
  );
}
export function hoop(o, c, x, y, z, r, t, n = 32) {
  const m = shape(
    o,
    "rim" + r + "," + t + "," + n,
    () => new T.TorusGeometry(r, t, 7, n),
    c,
    x,
    y,
    z,
    1,
    1,
    1,
  );
  m.rotation.x = Math.PI / 2;
  return m;
}
export function line(o, c, r, points, n = 8) {
  const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  return shape(
    o,
    "line" + r + JSON.stringify(points),
    () => new T.TubeGeometry(path, n, r, 6, false),
    c,
    0,
    0,
    0,
    1,
    1,
    1,
  );
}
// Bake rigid pieces once, preserving independent joints and per-vertex paint.
const paint = new T.MeshLambertMaterial({ vertexColors: true });
const coarseBall = new T.SphereGeometry(1, 7, 5);
const tinyBall = new T.SphereGeometry(1, 5, 4);
const coarseWood = new T.BoxGeometry();
const normals = coarseWood.getAttribute("position").clone();
for (let i = 0; i < normals.count; i++) {
  const v = new T.Vector3()
    .fromBufferAttribute(normals, i)
    .normalize()
    .lerp(
      new T.Vector3().fromBufferAttribute(coarseWood.attributes.normal, i),
      0.74,
    )
    .normalize();
  normals.setXYZ(i, v.x, v.y, v.z);
}
coarseWood.setAttribute("normal", normals);
// Instanced scenery switches buffers without allocating a second copy of the scene.
export function sceneryQuality(...roots) {
  const items = [];
  for (const root of roots)
    root.traverse((m) => {
      if (!m.isInstancedMesh) return;
      const geo = m.geometry;
      if (geo === geometries.ball)
        items.push([m, geo, root === roots[0] ? tinyBall : coarseBall]);
      if (geo === geometries.box) items.push([m, geo, coarseWood]);
    });
  let old = false;
  return (low) => {
    if (old === low) return;
    old = low;
    for (const [m, detailed, light] of items)
      m.geometry = low ? light : detailed;
  };
}
export function bake(root, low = false) {
  root.updateWorldMatrix(true, true);
  const inv = root.matrixWorld.clone().invert(),
    parts = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    const original =
      low && o.geometry === geometries.ball ? coarseBall : o.geometry;
    const g = original.index ? original.toNonIndexed() : original.clone();
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    const colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3)
      o.material.color.toArray(colors, i);
    g.setAttribute("color", new T.BufferAttribute(colors, 3));
    parts.push(g);
  });
  if (!parts.length) return;
  const geo = mergeGeometries(parts);
  root.clear();
  const mesh = new T.Mesh(geo, paint);
  mesh.castShadow = mesh.receiveShadow = true;
  root.add(mesh);
  return mesh;
}
