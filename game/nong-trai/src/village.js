import { joinery, market } from "./carpentry.js";
import { assets, grain } from "./materials.js";
import { water } from "./water.js";
import { grove } from "./trees.js";
import {
  T,
  group,
  scene,
  box,
  ball,
  rock,
  tube,
  batch,
  hoop,
  line,
  profile,
  bake,
  sceneryQuality,
} from "./shapes.js";
let seed = 456;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = (a) => a[Math.floor(rnd() * a.length)];
const wood = "#935533",
  oak = "#d29455",
  stone = "#dfc8a2",
  ivory = "#fff3ce",
  leaf = "#579937";
export function village() {
  const railFront = group(scene);
  const land = group(scene),
    flora = group(scene),
    lights = new T.MeshBasicMaterial({ color: 0xffdc83 });
  const extras = group(scene);
  // Tileable meadow with scattered blades and overlapping patches.
  // Preserve the original layout by advancing the village random stream.
  for (let j = 0; j < 4200 * 4; j++) rnd();
  const map = assets.meadow;
  const lawn = new T.Mesh(
    new T.PlaneGeometry(110, 110),
    new T.MeshLambertMaterial({ map }),
  );
  lawn.rotation.x = -Math.PI / 2;
  lawn.receiveShadow = true;
  scene.add(lawn);
  const paving = group(scene);
  function path(x, z, w, d) {
    const street = group(paving, x, 0, z);
    for (let j = 0; j < Math.round(d / 0.609); j++) {
      for (let k = 0; k < Math.round(w / 0.8); k++) {
        const stone = ball(
          street,
          pick(["#ffe4b3", "#f1c697", "#edc6a4", "#ffdbac", "#ffe2bd"]),
          -w / 2 +
            0.402 +
            k * 0.8 +
            0.084 * Math.sin(j * 2) +
            rnd() * 0.117 -
            0.056,
          0.005,
          -d / 2 + 0.32 + j * 0.61 + rnd() * 0.102 - 0.05,
          0.376 + rnd() * 0.142,
          0.061,
          0.289 + rnd() * 0.136,
        );
        stone.rotation.y = (rnd() - 0.5) * 1.15;
      }
    }
  }
  path(0, 4.13, 2.4, 18.66);
  for (let j = 0; j < 4 * 3 * 12; j++) rnd();
  path(0, -7.5, 28.8, 4.8);
  const groveScene = grove(rnd);
  const crown = new T.IcosahedronGeometry(1, 4);
  const pts = crown.attributes.position,
    v3 = new T.Vector3();
  for (let i = 0; i < pts.count; i++) {
    v3.fromBufferAttribute(pts, i);
    const { x, y, z } = v3;
    v3.multiplyScalar(
      1 +
        0.098 * Math.cos(6 * x + 3 * z) * Math.sin(5 * y - 3 * x) +
        0.059 * Math.sin(12 * z + 6 * x - 9 * y),
    );
    pts.setXYZ(i, v3.x, v3.y, v3.z);
  }
  function tree(x, z, size, type) {
    const near = Math.abs(x) < 12 && z > -13 && z < 12;
    if (near) return groveScene.tree(x, z, size, type);
    const g = group(flora, x, 0, z);
    g.scale.setScalar(size);
    tube(g, "#75442f", 0, 1.47, 0, 0.158, 2.94, 0.279, 9);
    const palette = [
      ["#db6189", "#f484ac", "#ffa3bd", "#ffc1cf", "#ffd5d7"],
      ["#744298", "#995fc6", "#b681e1", "#c89def", "#e2bff8"],
      ["#3d8e57", "#59a857", "#76bc54", "#8ac463", "#b4dc70"],
    ][type];
    const count = near ? 26 : 9;
    for (let j = 0; j < count; j++) {
      const a = j * 2.4,
        q = j / count,
        r = 1.63 * Math.sqrt(1 - q),
        u = r * Math.cos(a),
        v = r * Math.sin(a),
        y = 2.67 + q * 1.51 + rnd() * 0.42;
      const radius = 1.39 + 0.18 * Math.cos(j * 4);
      ball(
        g,
        palette[Math.floor(q * 4.96)],
        u,
        y,
        v,
        radius,
        radius * 0.83,
        radius,
      ).geometry = crown;
    }
  }
  const house = group(scene);
  function cottage(x, z, scale) {
    const g = group(x === -6.45 ? house : land, x, 0, z);
    g.scale.setScalar(scale);
    joinery(g);
    box(g, "#ffdfa4", 0, 1.62, 0, 5, 3.25, 4);
    for (const i of [-1, 1]) {
      box(g, wood, i * 2.43, 1.6, 2.07, 0.21, 3.22, 0.19);
      box(g, wood, 0, i * 1.35 + 1.66, 2.05, 5, 0.18, 0.15);
      const roof = group(g, 0, 4.05, i * 1.26);
      roof.rotation.x = i * 0.654;
      box(roof, "#913e31", 0, 0, 0, 5.93, 0.24, 3.33);
      if (i === 1)
        for (let j = 0; j < 7; j++)
          for (let k = 0; k < 10; k++) {
            const tile = box(
              roof,
              pick(["#c95839", "#ba4a36", "#db6843", "#ce5835"]),
              -2.695 + k * 0.598,
              0.162,
              -1.42 + j * 0.482,
              0.599,
              0.149,
              0.568,
            );
            tile.rotation.x = -0.132 + 0.022 * Math.cos(k * 2 + j * 7);
            tube(
              roof,
              "#f08351",
              -2.99 + k * 0.598,
              0.219,
              -1.42 + j * 0.482,
              0.045,
              0.557,
              0.045,
              8,
            ).rotation.x = 1.445;
            box(
              roof,
              "#913d30",
              -2.695 + k * 0.598,
              0.196,
              -1.177 + j * 0.482,
              0.582,
              0.04,
              0.063,
            );
          }
      for (const side of [-1, 1]) {
        const shutter = group(g, i * 1.51 + side * 0.741, 1.719, 2.211);
        for (let k = 0; k < 6; k++)
          box(shutter, "#4a9482", 0, k * 0.186 - 0.46, 0, 0.254, 0.171, 0.094);
      }
      box(g, wood, i * 1.51, 1.71, 2.1, 1.24, 1.43, 0.17);
      box(g, ivory, i * 1.51, 1.71, 2.21, 1.06, 1.22, 0.1).material = lights;
      box(g, wood, i * 1.51, 1.71, 2.29, 0.074, 1.28, 0.1);
      box(g, wood, i * 1.51, 1.71, 2.29, 1.08, 0.075, 0.1);
      box(g, oak, i * 1.51, 1, 2.33, 1.34, 0.29, 0.46);
      for (let j = 0; j < 8; j++)
        rock(
          g,
          pick(["#ff4873", "#fffad6", leaf]),
          i * 1.51 + rnd() - 0.5,
          1.21 + rnd() * 0.18,
          2.42,
          0.15,
        );
    }
    const dormer = group(g, 0, 3.88, 1.88);
    box(dormer, "#fff1c9", 0, 0, 0, 1.42, 1.233, 1.04);
    for (const d of [-1, 1]) {
      box(dormer, wood, d * 0.432, 0.617, 0, 1.21, 0.174, 1.59).rotation.z =
        -d * 0.651;
      box(dormer, "#da673e", d * 0.437, 0.734, 0, 1.23, 0.14, 1.58).rotation.z =
        -d * 0.651;
      box(dormer, wood, d * 0.66, 0, 0.543, 0.111, 1.031, 0.15);
    }
    ball(dormer, ivory, 0, 0.07, 0.541, 0.374, 0.375, 0.038).material = lights;
    hoop(dormer, wood, 0, 0.07, 0.567, 0.359, 0.057).rotation.x = 0;
    box(dormer, wood, 0, 0.07, 0.589, 0.061, 0.713, 0.065);
    box(dormer, wood, 0, 0.07, 0.589, 0.713, 0.061, 0.065);
    if (x === -6.45) {
      box(g, "#cb8251", 0, 3.28, 2.53, 1.92, 0.135, 0.62);
      box(g, "#cb8251", 0, 3.65, 2.8, 1.95, 0.066, 0.069);
      for (let j = -4; j <= 4; j++)
        box(g, "#cb8251", j * 0.212, 3.47, 2.8, 0.054, 0.394, 0.054);
      for (const side of [-1, 1]) {
        ball(g, leaf, side * 0.78, 3.62, 2.76, 0.26, 0.147, 0.14);
        for (let j = 0; j < 5; j++)
          ball(
            g,
            j % 2 ? "#ff7c8b" : ivory,
            side * 0.78 + 0.132 * Math.sin(j * 2.4),
            3.68 + 0.09 * Math.cos(j * 2.4),
            2.88,
            0.078,
          );
      }
    }
    box(g, wood, 0, 2.632, 2.161, 1.626, 0.134, 0.456);
    for (let k = -3; k <= 3; k++)
      box(
        g,
        "#c7633a",
        k * 0.228,
        2.761,
        2.226,
        0.231,
        0.104,
        0.518,
      ).rotation.x = 0.224;
    box(g, wood, 0, 1.2, 2.11, 1.39, 2.38, 0.19);
    box(g, "#438c83", 0, 1.12, 2.24, 1.12, 2.2, 0.14);
    ball(g, "#ffd149", 0.38, 1.1, 2.35, 0.083);
    tube(g, wood, 0, 1.77, 2.36, 0.32, 0.11).rotation.x = 1.57;
    tube(g, ivory, 0, 1.77, 2.42, 0.25, 0.11).material = lights;
    g.children.at(-1).rotation.x = 1.57;
    box(g, stone, 0, 0.116, 2.6, 1.8, 0.21, 0.79);
    box(g, "#b26348", 1.62, 4.89, -0.6, 0.72, 2, 0.74);
    box(g, wood, 1.62, 5.89, -0.6, 0.91, 0.23, 0.93);
  }
  cottage(-6.45, -10.95, 1.15);
  cottage(10, -16, 1.24);
  cottage(-4, -22, 0.79);
  for (const [x, z, h, k] of [
    [-11.52, -4.5, 1.36, 0],
    [-3.27, -9.29, 0.81, 0],
    [3.84, -10.35, 1.03, 1],
    [10, -6, 1.45, 0],
    [-8, 1, 1.1, 1],
    [8.7, 2, 1.22, 0],
    [-8, 8, 1, 0],
    [9, 8, 1, 1],
  ])
    tree(x, z, h, k);
  for (let i = 0; i < 28; i++) {
    const x = rnd() * 62 - 31,
      z = -15 - rnd() * 11;
    tree(
      Math.abs(x) < 2.85 ? x + 4.75 : x,
      z,
      0.59 + rnd() * 0.52,
      i % 4 === 0 ? 0 : 2,
    );
    rock(
      land,
      pick(["#86ba99", "#80bca2", "#9dca98", "#77ad99"]),
      x,
      0,
      z - 16,
      7,
      4 + rnd() * 5,
      8,
    );
  }
  for (let i = 0; i < 26; i++)
    tree(
      (i % 2 ? 1 : -1) * (23 + rnd() * 6),
      rnd() * 32 - 15,
      0.7 + rnd(),
      i % 6 === 0 ? 1 : 2,
    );
  // Mabel's fruit stand
  const stall = group(land, 6.4, 0, -6.9);
  market(stall);
  stall.rotation.y = -0.26;
  for (let i of [-1, 1])
    for (let j of [-1, 1])
      box(stall, wood, 1.89 * i, 1.42, j * 0.89, 0.13, 2.84, 0.13);
  box(stall, oak, 0, 0.54, 0, 4, 1, 1.96);
  box(stall, wood, 0, 1.04, 0, 4.28, 0.14, 2.13);
  for (let j = -4; j <= 4; j++) {
    const c = j % 2 ? ivory : "#ef534b";
    box(stall, c, j * 0.526, 2.91, 0, 0.533, 0.13, 2.78).rotation.x = 0.24;
    ball(stall, c, j * 0.526, 2.52, 1.335, 0.27, 0.29, 0.105);
    for (let k = 0; k < 5; k++)
      rock(
        stall,
        ["#ffb126", "#e74c35", "#7abc38"][Math.floor((j + 4) / 3)],
        j * 0.438,
        1.18 + rnd() * 0.11,
        k * 0.36 - 0.7,
        0.214,
      );
  }
  const well = group(land, 0, 0, -7.6);
  const porcelain = "#ffedc9",
    sand = "#d89f71",
    gold = "#f3b440";
  profile(
    well,
    stone,
    0,
    0,
    0,
    [
      [0, 0],
      [1.84, 0],
      [1.892, 0.123],
      [1.815, 0.208],
      [1.68, 0.284],
      [1.694, 0.54],
      [1.813, 0.569],
      [1.872, 0.66],
      [1.79, 0.742],
      [1.605, 0.742],
      [1.572, 0.35],
      [0, 0.35],
    ],
    40,
  );
  for (const [r, y, t] of [
    [1.73, 0.262, 0.049],
    [1.82, 0.624, 0.067],
    [1.731, 0.732, 0.049],
    [0.462, 0.807, 0.067],
    [0.367, 1.19, 0.041],
    [0.812, 1.695, 0.055],
  ])
    hoop(well, porcelain, 0, y, 0, r, t, 40);
  for (let j = 0; j < 24; j++)
    ball(
      well,
      sand,
      1.696 * Math.cos(j * 0.2618),
      0.431,
      1.696 * Math.sin(j * 0.2618),
      0.071,
      0.111,
      0.074,
    );
  profile(well, porcelain, 0, 0, 0, [
    [0.53, 0.62],
    [0.45, 0.86],
    [0.34, 0.94],
    [0.275, 1.21],
    [0.321, 1.351],
    [0.63, 1.46],
    [0.83, 1.63],
    [0.84, 1.706],
    [0, 1.706],
  ]);
  profile(well, sand, 0, 0, 0, [
    [0.239, 1.69],
    [0.184, 1.84],
    [0.157, 2.05],
    [0.222, 2.12],
    [0, 2.13],
  ]);
  ball(well, gold, 0, 2.242, 0, 0.21);
  for (let i = 0; i < 3; i++)
    ball(well, gold, (i - 1) * 0.135, 2.47, 0, 0.067, 0.18, 0.084).rotation.z =
      (1 - i) * 0.681;
  for (const i of [-1, 1]) {
    const bench = group(land, i * 3.61, 0, -4.56);
    for (const s of [-1, 1]) {
      box(bench, wood, s * 0.93, 0.683, 0.09, 0.093, 0.31, 0.112);
      box(bench, oak, s * 0.93, 0.846, 0.072, 0.124, 0.082, 0.471);
      for (const h of [0.68, 0.89, 1.1])
        ball(bench, "#6b3d28", s * 0.78, h, -0.09, 0.027);
    }
    for (let j = 0; j < 3; j++) {
      box(bench, oak, 0, 0.49, j * 0.22, 2, 0.093, 0.201);
      box(bench, oak, 0, 0.68 + j * 0.21, -0.16, 2, 0.18, 0.11);
    }
    for (let j of [-1, 1])
      box(bench, wood, j * 0.78, 0.28, 0.11, 0.126, 0.56, 0.57);
    for (const z of [-3.39, -8.91, 4.65]) {
      const g = group(land, i * (z === 4.65 ? 6.7 : 6), 0, z);
      for (const y of [0.44, 2.44, 3.155])
        tube(g, "#c8863f", 0, y, 0, y < 1 ? 0.173 : 0.246, 0.046);
      tube(g, "#584735", 0, 1.28, 0, 0.066, 2.56, 0.108);
      tube(g, "#584735", 0, 0.21, 0, 0.16, 0.42, 0.24);
      tube(g, "#584735", 0, 2.5, 0, 0.231, 0.15);
      tube(g, ivory, 0, 2.86, 0, 0.231, 0.59, 0.181, 6).material = lights;
      tube(g, "#49614c", 0, 3.27, 0, 0.036, 0.31, 0.413, 6);
      ball(g, "#edaf43", 0, 3.49, 0, 0.084);
    }
    for (let j = 0; j < 2; j++) {
      const rail = group(!j ? railFront : land, i * 3.81, 0, -2.93);
      if (j) {
        rail.position.x = i * 6.59;
        rail.position.z = 0;
        rail.rotation.y = 1.571;
      }
      for (let n = -4; n <= 4; n++) {
        const post = group(rail, n * 0.664, 0, 0);
        post.scale.set(0.91 + rnd() * 0.147, 0.862 + rnd() * 0.216, 1);
        post.rotation.z = 0.108 * (rnd() - 0.5);
        post.rotation.y = 0.156 * (rnd() - 0.5);
        const grain = pick(["#ce834b", "#dfa259", "#ebae65", "#cf9056"]);
        box(post, grain, 0, 0.457, 0, 0.301, 0.914, 0.15);
        for (const h of [0.29, 0.702])
          ball(post, "#8d5834", 0, h, 0.161, 0.037, 0.037, 0.012);
        ball(post, grain, 0, 0.904, 0, 0.15, 0.119, 0.074);
      }
      for (let y of [0.29, 0.702])
        box(rail, "#ffcf83", 0, y, 0.102, 5.69, 0.15, 0.103);
    }
  }
  for (let j = 0; j < 1080; j++) {
    const x = (rnd() * 14 + 1.32) * (j % 2 ? 1 : -1),
      z = rnd() * 18 - 11;
    if (
      Math.abs(x + 13) < 1.35 ||
      (z < 2.67 && z > -3.2 && Math.abs(x) < 6.73) ||
      (z < -5 && z > -10)
    )
      continue;
    const h = rnd() * 0.16 + 0.05;
    for (let k = -1; k <= 1; k++)
      rock(
        flora,
        pick(["#77b93c", "#bbdf56", "#63aa43"]),
        x + k * 0.075,
        h * 0.49,
        z,
        0.048,
        h,
        0.041,
      ).rotation.z = -k * 0.53;
    if (j % 4 === 1) {
      const c = pick(["#fffbed", "#ffdc47", "#ff788d", "#b898ff"]);
      for (let k = 0; k < 5; k++)
        rock(
          flora,
          c,
          x + 0.086 * Math.cos(k * 1.257),
          h + 0.098 + 0.066 * Math.sin(k * 1.257),
          z + 0.04,
          0.063,
        );
      rock(flora, "#ffa932", x, h + 0.104, z + 0.09, 0.051);
    }
    if (j % 17 === 0 && Math.abs(x) > 6.75)
      rock(
        flora,
        pick(["#599d37", "#79b13a", "#96c83f"]),
        x < -6.75 && x > -9.8 && z > 2 ? -10 : x,
        0.23,
        z,
        0.69,
        0.64,
        0.59,
      );
  }
  // Wildflowers along the bed edges, lantern frames and garlands.
  for (const i of [-1, 1]) {
    for (let j = 0; j < 56; j++) {
      const x = (1.51 + rnd() * 5.79) * i,
        z = 2.92 + rnd() * 1.29;
      const h = 0.135 + 0.169 * rnd();
      const c = pick(["#fff7e0", "#ffd56a", "#ff8da3", "#fffcde"]);
      for (let k = 0; k < 3; k++)
        rock(
          extras,
          pick(["#78b23b", "#558d38", "#aacd40"]),
          x + (k - 1) * 0.084,
          0.082,
          z,
          0.085,
          h * 0.74,
          0.087,
        ).rotation.z = (1 - k) * 0.57;
      if (j % 3 === 0) continue;
      for (let k = 0; k < 5; k++)
        ball(
          extras,
          c,
          x + 0.081 * Math.cos(k * 1.257),
          h + 0.071 + 0.069 * Math.sin(k * 1.257),
          z,
          0.066,
          0.067,
          0.054,
        );
      ball(extras, "#ffad32", x, h + 0.071, z + 0.053, 0.051);
    }
    for (const z of [-3.39, -8.91, 4.65])
      for (const dx of [-0.172, 0.172]) {
        const x = i * (z === 4.65 ? 6.7 : 6);
        box(land, "#564133", x + dx, 2.865, z + 0.093, 0.034, 0.625, 0.046);
      }
    for (let j = 0; j < 14; j++) {
      const x = i * (1.06 + j * 0.401);
      if (j >= 4 && j <= 9) {
        rnd();
        continue;
      }
      rock(
        land,
        pick(["#568e3c", "#689e3d", "#87b43d"]),
        x,
        0.26,
        -3.44,
        0.431,
        0.391,
        0.382,
      );
    }
  }
  for (let k = 0; k < 20; k++) {
    const x = -5.7 + k * 0.6,
      y = 3.725 + 0.029 * x * x;
    line(
      land,
      "#845033",
      0.018,
      [
        [x, y, -11.32],
        [x + 0.3, 3.725 + 0.029 * (x + 0.3) ** 2, -11.32],
        [x + 0.6, 3.725 + 0.029 * (x + 0.6) ** 2, -11.32],
      ],
      2,
    );
    tube(
      land,
      ["#ee6373", "#f9cf76", "#75cdb7", "#fff2bf"][k % 4],
      x,
      y - 0.201,
      -11.32,
      0.231,
      0.413,
      0.009,
      3,
    );
  }
  // Flower borders and a winding path beyond the village square.
  for (let j = 0; j < 26; j++) {
    const z = -10.21 - j * 0.617;
    for (let k = -1; k <= 1; k++)
      ball(
        land,
        pick(["#dec499", "#f4cdac", "#efd09e"]),
        k * 0.761 + Math.sin(j * 0.32),
        0.007,
        z,
        0.425,
        0.052,
        0.337,
      );
    for (let i of [-1, 1]) {
      const x = Math.sin(j * 0.32) + i * (1.63 + rnd() * 0.74);
      ball(
        land,
        pick(["#76ac48", "#5c953d", "#5a994e"]),
        x,
        0.19,
        z,
        0.721,
        0.45 + rnd() * 0.52,
        0.632,
      );
      for (let b = 0; b < 14; b++)
        rock(
          extras,
          pick(["#ffc1d1", "#fff8e5", "#ffe595", "#f58098"]),
          x + rnd() - 0.5,
          0.41 + rnd() * 0.36,
          z + 0.32,
          0.083,
        );
    }
  }
  for (const side of [-1, 1]) {
    for (const z of [-10.41, -14.45, -5.67]) {
      const g = group(
        land,
        side * (z === -5.67 ? 5.59 : z === -10.41 ? 2.57 : 1.92),
        0,
        z,
      );
      tube(g, "#815330", 0, 1.31, 0, 0.061, 2.62, 0.097);
      tube(g, "#554a42", 0, 0.215, 0, 0.148, 0.43, 0.211);
      tube(g, "#5e4737", 0, 2.52, 0, 0.24, 0.14);
      tube(g, ivory, 0, 2.83, 0, 0.243, 0.521, 0.193, 8).material = lights;
      tube(g, "#586559", 0, 3.2, 0, 0.033, 0.287, 0.342, 8);
      ball(g, "#f6b857", 0, 3.391, 0, 0.073);
    }
    for (let j = 0; j < 21; j++) {
      const x = side * (2.44 + rnd() * 2.13),
        z = -9.73 + rnd() * 1.19;
      ball(
        land,
        pick(["#86b54a", "#66a738", "#68a552"]),
        x,
        0.14,
        z,
        0.422,
        0.195 + rnd() * 0.432,
        0.363,
      );
      for (let k = 0; k < 5; k++)
        ball(
          extras,
          pick(["#ff7082", "#fcab3e", "#ffce80", "#ffbbbd"]),
          x + 0.34 * Math.sin(k * 2.4),
          0.41 + rnd() * 0.204,
          z + 0.262,
          0.105,
        );
    }
  }
  for (let j = 0; j < 73; j++) {
    const x = (1.72 + rnd() * 10) * (j % 2 === 0 ? 1 : -1),
      z = 2.78 + rnd() * 5.17;
    for (let k = 0; k < 4 + rnd() * 7; k++) {
      const a = k * 2.4,
        r = rnd() * 0.591,
        h = 0.067 + rnd() * 0.217;
      rock(
        extras,
        pick(["#a3c53e", "#82b634", "#619c35", "#c6d95c"]),
        x + Math.sin(a) * r,
        h * 0.47,
        z + Math.cos(a) * r,
        0.033,
        h,
        0.029,
      ).rotation.z = (rnd() - 0.5) * 1.45;
    }
  }
  // Close the southern vista for the orbit camera.
  for (let j = 0; j < 22; j++) {
    const x = (j - 10.5) * 1.84;
    tree(
      x,
      41 + 2 * Math.sin(j * 3.4),
      0.82 + 0.33 * Math.cos(j * 5),
      j % 5 ? 2 : 0,
    );
    if (j % 3 === 0)
      rock(
        land,
        j % 2 ? "#72b79a" : "#629f92",
        x,
        0,
        46,
        8,
        5 + 3 * Math.sin(j * 4),
        8,
      );
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 7; j++) {
      rock(
        land,
        j % 2 ? "#73aa92" : "#92be90",
        side * 33,
        0,
        j * 7 - 22,
        8,
        6 + 3 * Math.sin(j * 1.91),
        8,
      );
    }
    for (let j = 0; j < 25; j++) {
      const x = side * (1.6 + j * 0.48),
        z = 13 + 0.48 * Math.sin(j * 0.72);
      ball(land, j % 2 ? "#60a742" : "#7eaf38", x, 0.24, z, 0.71, 0.63, 0.46);
      for (let k = 0; k < 4; k++)
        ball(
          extras,
          ["#ffb351", "#fff7bf", "#f88c92"][j % 3],
          x + 0.21 * Math.cos(4 * k),
          0.56 + 0.13 * Math.sin(k * 5),
          z - 0.34,
          0.115,
        );
    }
    box(land, oak, side * 1.3, 1.4, 13, 0.19, 2.8, 0.19);
  }
  box(land, wood, 0, 2.81, 13, 3.27, 0.18, 0.24);
  for (let j = 0; j < 16; j++) {
    const x = (j - 7.5) * 0.201;
    ball(land, leaf, x, 2.96, 13, 0.28, 0.32, 0.271);
    ball(
      land,
      j % 2 ? "#ffb0aa" : "#fff0bb",
      x,
      2.84 + 0.14 * Math.cos(j * 4),
      12.77,
      0.143,
    );
  }
  batch(extras);
  // Tiny petals use a coarser shared sphere than the silhouettes of the trees.
  const bud = new T.SphereGeometry(1, 6, 4);
  for (const m of extras.children)
    if (m.geometry.type === "SphereGeometry") m.geometry = bud;
  for (const mesh of extras.children) mesh.castShadow = false;
  const leafQuality = groveScene.finish();
  batch(railFront);
  batch(house, lights);
  for (const m of house.children) {
    m.layers.enable(1);
    m.layers.enable(2);
  }
  lawn.layers.enable(2);
  batch(land, lights);
  batch(paving);
  for (const m of paving.children) m.castShadow = false;
  const { jets, animateWater } = water(land, paving, lawn);
  for (const group of [paving, land, house, railFront])
    for (const o of group.children)
      if (o.isInstancedMesh) {
        if (group !== paving)
          o.material = new T.MeshStandardMaterial({ roughness: 0.78 });
        grain(o.material, group === paving ? 0 : 2);
      }
  for (const b of [...land.children, ...house.children])
    if (b.material === lights) {
      // Keep the same material object for the contact-light pass.
      lights.onBeforeCompile = (s) => {
        s.vertexShader =
          "varying vec2 pane;\n" +
          s.vertexShader.replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\npane=uv;",
          );
        s.fragmentShader =
          "varying vec2 pane;\n" +
          s.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
     float shine=smoothstep(.86,.96,sin((pane.x-pane.y*.6)*12.));
     outgoingLight=mix(outgoingLight,vec3(1.,.95,.76),.23*shine+.18*pane.y);
     #include <opaque_fragment>`,
          );
      };
      break;
    }
  batch(flora);
  for (const part of flora.children)
    if (part.count > 1000) part.castShadow = false;
  for (const mesh of land.children)
    if (mesh.isInstancedMesh && mesh.geometry.type === "SphereGeometry")
      mesh.castShadow = false;
  const villageQuality = sceneryQuality(land, flora);
  return {
    lawn,
    house,
    land,
    paving,
    railFront,
    jets,
    extras,
    animateWater,
    quality(low, t, season) {
      villageQuality(low);
      leafQuality(low, t, season);
    },
    lights,
    flora,
    bulbs: land.children
      .concat(house.children)
      .filter((o) => o.material === lights),
  };
}
