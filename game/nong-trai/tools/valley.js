import {
  T,
  group,
  ball,
  box,
  rock,
  tube,
  line,
  hoop,
  bake,
  profile,
} from "../src/shapes.js";
import { surface, sculpt, sweep } from "../src/sculpt.js";
import { furniture } from "../src/furniture.js";
const { sin, cos, PI } = Math;
const oak = "#d99657",
  wood = "#995038",
  jade = "#3f9967",
  sun = "#ffbb2b",
  cream = "#fff2c1";
export function valley() {
  const root = new T.Group();
  function part(name) {
    const o = group(root);
    o.name = name;
    return o;
  }
  const bridge = part("Bridge"),
    banks = part("Banks"),
    flowers = part("Blooms"),
    duck = part("Duck"),
    trees = part("Fir"),
    lotus = part("Lotus"),
    umbrella = part("Parasol");
  let seed = 621;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let j = -14; j <= 14; j++) {
    let z = j * 0.32,
      h = 0.15 + 0.62 * cos(z * 0.34);
    for (const s of [-1, 1]) {
      ball(bridge, wood, 0.933 * s, h + 0.092, 17 + z, 0.037, 0.021, 0.037);
      if (j % 4 === 0) {
        tube(bridge, "#f9b653", s * 1.094, h + 0.551, 17 + z, 0.082, 0.055);
        ball(bridge, cream, s * 1.094, h + 0.613, 17 + z, 0.063);
      }
    }
    box(
      bridge,
      j % 2 ? "#d89354" : "#e5a566",
      0,
      h,
      17 + z,
      2.34,
      0.14,
      0.315,
    ).rotation.x = 0.207 * sin(z * 0.34);
    for (let i of [-1, 1]) {
      ball(bridge, wood, i * 0.93, h + 0.076, 17 + z, 0.026);
      if (j % 4 === 0) {
        tube(
          bridge,
          wood,
          i * 1.094,
          (h + 0.914) / 2,
          17 + z,
          0.084,
          h + 0.914,
          0.119,
        );
        ball(bridge, sun, i * 1.094, h + 0.966, 17 + z, 0.116);
      }
    }
  }
  for (const i of [-1, 1])
    for (let y of [0.22, 0.67, 0.95])
      line(
        bridge,
        y === 0.95 ? "#b75239" : wood,
        0.057,
        [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((z) => [
          i * 1.094,
          y + 0.156 + 0.62 * cos(z * 0.34),
          17 + z,
        ]),
        24,
      );
  for (let i = 0; i < 115; i++) {
    let a = i * 0.05464,
      x = 8.05 * sin(a),
      z = 17 + 3.72 * cos(a);
    if (Math.abs(x) < 1.23) continue;
    rock(
      banks,
      ["#876e55", "#baa581", "#89a548", "#739a41"][i % 4],
      x,
      0.085,
      z,
      0.33 + r() * 0.49,
      0.12 + r() * 0.37,
      0.39 + r() * 0.25,
    );
    if (i % 3 === 0)
      for (let k = -2; k <= 2; k++) {
        let h = 0.48 + r() * 0.69;
        rock(
          banks,
          jade,
          x + k * 0.099,
          h * 0.46,
          z,
          0.048,
          h * 0.51,
          0.054,
        ).rotation.z = k * 0.14;
        if (k === 1) ball(banks, "#b26630", x, h * 0.91, z, 0.05, 0.157, 0.05);
      }
  }
  for (let i = 0; i < 36; i++) {
    const a = 2.4 * i,
      f = 0.4 + r() * 0.49,
      x = 7.8 * f * sin(a),
      z = 17 + 3.69 * f * cos(a);
    if (Math.abs(x) < 1.56) continue;
    ball(lotus, i % 2 ? jade : "#76bb54", x, 0.168, z, 0.41, 0.041, 0.314);
    if (i % 3 === 0) continue;
    for (let j = 0; j < 9; j++)
      ball(
        lotus,
        j % 2 ? "#ff9aa4" : "#fff1da",
        x + 0.101 * cos(j * 0.698),
        0.267,
        z + 0.101 * sin(j * 0.698),
        0.064,
        0.136,
        0.063,
      ).rotation.set(0.74 * sin(j * 0.698), 0, -0.74 * cos(j * 0.698));
    ball(lotus, sun, x, 0.298, z, 0.092);
  }
  for (let i = 0; i < 108; i++) {
    const a = i * 0.05818,
      x = -13 + 1.37 * sin(a),
      z = -1 + 11 * cos(a);
    rock(
      banks,
      ["#bc9b75", "#709b46", "#8ab540", "#a69961"][i % 4],
      x,
      0.026,
      z,
      0.24 + r() * 0.26,
      0.11 + r() * 0.22,
      0.36 + r() * 0.22,
    );
    if (i % 3 === 0) {
      const xx = x + 0.41 * Math.sign(sin(a));
      for (let j = 0; j < 6; j++)
        ball(
          banks,
          i % 2 ? "#ff7c96" : "#ffeeb9",
          xx + 0.092 * sin(j * 1.047),
          0.377 + 0.084 * cos(j * 1.047),
          z,
          0.067,
          0.07,
          0.048,
        );
      tube(banks, jade, xx, 0.165, z, 0.023, 0.33);
      ball(banks, sun, xx, 0.377, z + 0.041, 0.062);
    }
  }
  // A mallard with a swept tail and sculpted wings.
  sweep(
    duck,
    cream,
    [
      [0, 0.29, -0.498, 0],
      [0, 0.18, -0.335, 0.168],
      [0, 0.16, -0.061, 0.262],
      [0, 0.17, 0.195, 0.235],
      [0, 0.252, 0.332, 0.116],
      [0, 0.31, 0.335, 0],
    ],
    26,
    22,
  );
  ball(duck, "#fff7d5", 0, 0.424, 0.224, 0.208, 0.206, 0.21);
  ball(duck, "#ec8e24", 0, 0.371, 0.421, 0.123, 0.053, 0.132);
  for (const i of [-1, 1]) {
    ball(duck, "#472522", i * 0.135, 0.444, 0.375, 0.028);
    ball(duck, "white", i * 0.132, 0.453, 0.393, 0.009);
    ball(
      duck,
      "#f4c975",
      i * 0.214,
      0.194,
      -0.079,
      0.079,
      0.124,
      0.251,
    ).rotation.x = 0.25;
    ball(duck, "#ffa587", i * 0.173, 0.39, 0.317, 0.031, 0.018, 0.042);
  }
  for (let j = 0; j < 4; j++) {
    const g = surface(15, 36, (a, t) => {
      const scallop = 0.5 + 0.5 * sin(a * 9 + j * 3),
        w = (1 - 0.147 * j) * (1 - 0.98 * t) ** 0.8 * (1 + 0.079 * scallop);
      return [
        w * sin(a),
        0.47 + j * 0.69 + 1.88 * t - 0.24 * scallop * (1 - t),
        w * cos(a),
      ];
    });
    sculpt(trees, ["#227867", "#409573", "#65af72", "#96c875"][j], g);
  }
  tube(trees, wood, 0, 0.74, 0, 0.182, 1.48, 0.265);
  for (let i = 0; i < 25; i++) {
    let x = 13.3 + r() * 5,
      z = -2 + r() * 10,
      h = 0.77 + r() * 0.59;
    const f = group(flowers, x, 0, z);
    f.rotation.y = -1.15 + r() * 0.75;
    tube(f, jade, 0, h * 0.5, 0, 0.025, h);
    for (let k of [-1, 1])
      ball(f, jade, k * 0.135, h * 0.54, 0, 0.104, 0.254, 0.056).rotation.z =
        -k * 0.89;
    for (let j = 0; j < 10; j++) {
      let a = (j * PI) / 5;
      ball(
        f,
        sun,
        0.19 * sin(a),
        h + 0.19 * cos(a),
        0,
        0.08,
        0.154,
        0.046,
      ).rotation.z = -a;
    }
    ball(f, "#844229", 0, h, 0.04, 0.143, 0.148, 0.061);
  }
  // Scalloped waterproof umbrella with piping along each seam.
  for (let i = 0; i < 10; i++) {
    const a = i * PI * 0.2;
    // Surface closes in azimuth; use explicit quad strips for an open panel.
    const points = [],
      indices = [],
      uv = [];
    for (let k = 0; k <= 12; k++)
      for (let l = 0; l <= 7; l++) {
        const t = k / 12,
          u = l / 7,
          angle = a + (u * PI) / 5,
          r = t * 1.15,
          b = points.length / 3;
        points.push(
          r * sin(angle),
          0.569 * (1 - t * t) - 0.098 * t * t * sin(u * PI),
          r * cos(angle),
        );
        uv.push(t, u);
        if (k && l) indices.push(b - 9, b - 1, b, b - 9, b, b - 8);
      }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    sculpt(umbrella, i % 2 ? "#ffbc29" : "#ffdc59", geo);
    line(
      umbrella,
      cream,
      0.014,
      [0, 0.25, 0.5, 0.75, 1].map((t) => [
        1.15 * t * sin(a),
        0.57 * (1 - t * t),
        1.15 * t * cos(a),
      ]),
    );
    ball(umbrella, wood, 1.15 * sin(a), 0, 1.15 * cos(a), 0.032);
  }
  ball(umbrella, wood, 0, 0.603, 0, 0.06, 0.097, 0.06);
  line(
    umbrella,
    wood,
    0.028,
    [
      [0, 0.575, 0],
      [0, -0.67, 0],
      [-0.1, -1.17, 0],
      [-0.27, -1.65, 0],
      [-0.36, -1.733, 0],
      [-0.452, -1.62, 0],
    ],
    24,
  );
  for (const o of [bridge, banks, duck, flowers, trees, lotus, umbrella])
    bake(o, o !== duck);
  const mill = furniture(10);
  mill.name = "Mill";
  root.add(mill);
  return root;
}
