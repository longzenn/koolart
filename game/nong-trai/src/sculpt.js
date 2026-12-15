import { T } from "./shapes.js";
// Closed rings with shared seam normals. UVs are also needed by the rigid-mesh baker.
export function surface(rows, sides, point) {
  const pos = [],
    uv = [],
    indices = [];
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i < sides; i++) {
      const a = (2 * Math.PI * i) / sides,
        v = j / rows;
      pos.push(...point(a, v, j));
      uv.push(i / sides, v);
      const k = j * sides + i,
        l = j * sides + ((i + 1) % sides);
      if (j < rows) indices.push(k, l, k + sides, l, l + sides, k + sides);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
const mats = new Map();
export function sculpt(root, color, geo) {
  if (!mats.has(color)) mats.set(color, new T.MeshLambertMaterial({ color }));
  const m = new T.Mesh(geo, mats.get(color));
  root.add(m);
  m.castShadow = m.receiveShadow = true;
  return m;
}
// Sweep a varying elliptical section around a curved spine.
export function sweep(o, color, control, segments = 16, sides = 12) {
  const path = new T.CatmullRomCurve3(
    control.map((p) => new T.Vector3(...p)),
    false,
    "catmullrom",
    0.44,
  );
  const width = new T.CatmullRomCurve3(
    control.map((p) => new T.Vector3(p[3], p[4] ?? p[3], 0)),
    false,
    "catmullrom",
    0.36,
  );
  const X = new T.Vector3(0, 0, 1),
    Y = new T.Vector3(),
    center = new T.Vector3(),
    r = new T.Vector3();
  const geom = surface(segments, sides, (a, t) => {
    if (!a) {
      const d = path.getTangent(t);
      if (Math.abs(d.dot(X)) > 0.999) X.set(1, 0, 0);
      Y.crossVectors(d, X).normalize();
      X.crossVectors(Y, d).normalize();
      path.getPoint(t, center);
      width.getPoint(t, r);
    }
    return center
      .clone()
      .addScaledVector(Y, Math.sin(a) * Math.max(0.0001, r.x))
      .addScaledVector(X, Math.cos(a) * Math.max(0.0001, r.y))
      .toArray();
  });
  return sculpt(o, color, geom);
}
