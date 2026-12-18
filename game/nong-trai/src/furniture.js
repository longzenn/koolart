import { grain } from "./materials.js";
import {
  T,
  group,
  ball,
  box,
  tube,
  hoop,
  line,
  profile,
  bake,
} from "./shapes.js";
const wood = "#a15a37",
  oak = "#df9553",
  milk = "#fff2ca",
  rose = "#ef6975",
  leaf = "#549843",
  gold = "#ffbe38",
  mint = "#419f89",
  iron = "#414352";
const catalog = [
  ["Hướng dương", 8, 0.47],
  ["Tulip", 9, 0.46],
  ["Cẩm tú cầu", 12, 0.55],
  ["Oải hương", 10, 0.46],
  ["Hồng leo", 15, 0.53],
  ["Đèn nấm", 22, 0.39],
  ["Đèn lồng", 32, 0.42],
  ["Đèn dây", 45, 1.28],
  ["Hộp thư", 18, 0.42],
  ["Giếng cổ", 52, 0.87],
  ["Cối xay gió", 68, 0.89],
  ["Xích đu", 55, 1.24],
  ["Bàn trà", 34, 0.75],
  ["Ghế dài", 28, 1.02],
  ["Võng", 48, 1.27],
  ["Rào gỗ", 6, 0.68],
  ["Rào trắng", 9, 0.68],
  ["Rào hoa", 12, 0.68],
  ["Đá cuội", 4, 0.49],
  ["Gạch nung", 5, 0.49],
  ["Ván gỗ", 6, 0.49],
];
export { catalog };
function bloom(g, x, y, z, color, r) {
  for (let j = 0; j < 7; j++) {
    const a = (j * 6.283) / 7;
    ball(
      g,
      color,
      x + r * 0.64 * Math.sin(a),
      y + r * 0.64 * Math.cos(a),
      z,
      r * 0.33,
      r * 0.53,
      r * 0.27,
    ).rotation.z = -a;
  }
  ball(
    g,
    color === gold ? "#86462b" : gold,
    x,
    y,
    z + r * 0.2,
    r * 0.5,
    r * 0.5,
    r * 0.29,
  );
}
function flowers(g, id) {
  for (let j = 0; j < (id === 2 ? 5 : id === 3 ? 9 : 3); j++) {
    const x = j === 0 ? 0 : Math.sin(j * 2.4) * 0.29,
      z = j === 0 ? -0.1 : Math.cos(j * 2.4) * 0.21,
      y =
        (id === 0 ? 1.33 : id === 2 ? 0.61 : 0.89) -
        0.22 * Math.abs(Math.sin(j * 1.9));
    tube(g, leaf, x, y / 2, z, 0.022, y);
    for (const i of [-1, 1])
      ball(
        g,
        i < 0 ? leaf : "#83bb47",
        x + i * 0.085,
        y * 0.46,
        z,
        0.076,
        y * 0.23,
        0.056,
      ).rotation.z = -i * 0.57;
    if (id === 0) bloom(g, x, y, z, gold, j ? 0.198 : 0.248);
    if (id === 1)
      for (let i = -1; i <= 1; i++)
        ball(
          g,
          [rose, "#ffae35", "#ff92bc"][j],
          x + i * 0.065,
          y + Math.abs(i) * 0.025,
          z + i * 0.029,
          0.077,
          0.143,
          0.093,
        ).rotation.z = -i * 0.35;
    if (id === 2)
      for (let i = 0; i < 14; i++)
        ball(
          g,
          ["#a489ef", "#8db7ff", "#e5bcff"][i % 3],
          x + 0.15 * Math.sin(i * 2.4),
          y + (i - 6) * 0.02,
          z + 0.135 * Math.cos(i * 2.4),
          0.103,
        );
    if (id === 3)
      for (let i = 0; i < 6; i++)
        ball(
          g,
          i % 2 ? "#9964d1" : "#c292fc",
          x + 0.016 * Math.sin(i * 3),
          y + i * 0.043,
          z,
          0.058 - i * 0.005,
        );
    if (id === 4) {
      ball(g, leaf, x, y - 0.15, z, 0.28, 0.32, 0.24);
      bloom(g, x, y, z + 0.17, j ? rose : "#ffabb6", 0.153);
    }
  }
}
function make(id) {
  const g = new T.Group(),
    bulbs = [];
  const post = (x, h, z = 0, c = wood) =>
    box(g, c, x, h / 2, z, 0.129, h, 0.129);
  const lamp = (x, y, z, r) => {
    ball(g, "#fff2a6", x, y, z, r, r * 1.16, r);
    bulbs.push([x, y, z, r]);
  };
  let motion;
  if (id < 5) flowers(g, id);
  if (id === 5) {
    lamp(0, 0.34, 0, 0.236);
    profile(
      g,
      rose,
      0,
      0,
      0,
      [
        [0, 0.45],
        [0.39, 0.47],
        [0.41, 0.51],
        [0.32, 0.68],
        [0.16, 0.77],
        [0, 0.79],
      ],
      16,
    );
    for (let i = 0; i < 8; i++)
      ball(
        g,
        milk,
        0.33 * Math.sin(i * 0.785),
        0.635,
        0.33 * Math.cos(i * 0.785),
        0.054,
      );
  }
  if (id === 6) {
    post(0, 1.49);
    box(g, iron, 0, 1.43, 0, 0.448, 0.09, 0.448);
    lamp(0, 1.69, 0, 0.21);
    tube(g, mint, 0, 2.04, 0, 0.053, 0.252, 0.37, 6);
    ball(g, gold, 0, 2.19, 0, 0.071);
    for (let i of [-1, 1])
      box(g, iron, i * 0.187, 1.68, 0.132, 0.035, 0.46, 0.042);
  }
  if (id === 7) {
    for (const i of [-1, 1]) post(i * 1.16, 2.19);
    line(
      g,
      iron,
      0.019,
      [
        [-1.16, 2.15, 0],
        [0, 1.81, 0],
        [1.16, 2.15, 0],
      ],
      16,
    );
    for (let i = -3; i <= 3; i++)
      lamp(i * 0.31, 1.72 + i * i * 0.026, 0, 0.084);
  }
  if (id === 8) {
    post(0, 1);
    box(g, rose, 0, 1.17, 0, 0.56, 0.45, 0.65);
    tube(g, rose, 0, 1.38, 0, 0.28, 0.65).rotation.x = Math.PI / 2;
    box(g, iron, 0, 1.27, 0.331, 0.359, 0.067, 0.042);
    box(g, milk, 0, 1.07, 0.335, 0.256, 0.122, 0.025);
    post(0.31, 0.4).position.y = 1.49;
    box(g, gold, 0.403, 1.698, 0, 0.229, 0.156, 0.054);
  }
  if (id === 9 || id === 11) {
    const w = id === 9 ? 0.58 : 1.03;
    for (const i of [-1, 1]) {
      post(w * i, 2.04);
      ball(g, oak, w * i, 2.05, 0, 0.099);
    }
    box(g, oak, 0, 2.05, 0, 2 * w + 0.3, 0.165, 0.18);
    if (id === 9) {
      tube(g, "#d5ac82", 0, 0.355, 0, 0.654, 0.71);
      tube(g, "#458da5", 0, 0.722, 0, 0.538, 0.025);
      for (let i = 0; i < 12; i++)
        box(
          g,
          i % 2 ? milk : "#ffd9a0",
          0.61 * Math.sin(i * 0.524),
          0.73,
          0.61 * Math.cos(i * 0.524),
          0.326,
          0.184,
          0.201,
        ).rotation.y = i * 0.524;
      for (let i of [-1, 1])
        box(g, "#c74c38", 0, 2.09, i * 0.28, 1.85, 0.143, 0.762).rotation.x =
          i * 0.55;
      tube(g, wood, 0, 1.56, 0, 0.086, 1.54).rotation.z = Math.PI / 2;
      tube(g, wood, 0, 1.24, 0, 0.02, 0.66);
      tube(g, oak, 0, 0.986, 0, 0.175, 0.234, 0.13);
    } else {
      motion = group(g, 0, 2, 0);
      for (const i of [-1, 1])
        tube(motion, "#e5c282", i * 0.71, -0.68, 0, 0.03, 1.38);
      box(motion, mint, 0, -1.34, 0, 1.63, 0.121, 0.536);
      box(motion, mint, 0, -1.12, -0.21, 1.59, 0.43, 0.09);
      box(motion, milk, 0, -1.233, 0.024, 1.32, 0.124, 0.386);
      for (let i = -2; i <= 2; i++)
        bloom(g, i * 0.35, 2.06, 0.114, i % 2 ? rose : milk, 0.127);
    }
  }
  if (id === 10) {
    tube(g, milk, 0, 1.1, 0, 0.42, 2.2, 0.75, 32);
    for (let j = 0; j < 7; j++) {
      const r = 0.773 - j * 0.096;
      tube(
        g,
        j % 2 ? "#c74e37" : "#ea7542",
        0,
        2.166 + j * 0.102,
        0,
        r - 0.101,
        0.139,
        r,
        28,
      );
    }
    for (let j = 0; j < 14; j++) {
      const a = j * 0.448799;
      const rail = group(g, 0.702 * Math.sin(a), 1.426, 0.702 * Math.cos(a));
      rail.rotation.y = a;
      box(rail, wood, 0, 0, 0, 0.038, 0.325, 0.046);
      box(rail, oak, 0, 0.15, 0, 0.336, 0.063, 0.066);
      box(rail, wood, 0, -0.165, -0.101, 0.331, 0.08, 0.308);
      box(rail, oak, 0, -0.301, -0.115, 0.045, 0.344, 0.049).rotation.x = 0.63;
    }
    for (const side of [-1, 1]) {
      box(g, wood, 0.354 * side, 0.994, 0.493, 0.243, 0.334, 0.144);
      box(g, "#ffeec0", 0.354 * side, 0.994, 0.569, 0.176, 0.26, 0.022);
      box(g, wood, 0.354 * side, 0.994, 0.588, 0.027, 0.262, 0.024);
      box(g, wood, 0.354 * side, 0.994, 0.589, 0.178, 0.024, 0.023);
    }
    for (let k = -2; k <= 2; k++)
      box(g, oak, k * 0.078, 0.444, 0.727, 0.068, 0.784, 0.016);
    tube(g, "#dc6041", 0, 2.49, 0, 0.062, 0.75, 0.756);
    box(g, wood, 0, 0.444, 0.67, 0.46, 0.87, 0.1);
    ball(g, gold, 0.115, 0.405, 0.734, 0.048);
    for (let i of [-1, 1]) {
      box(g, mint, 0.354 * i, 0.994, 0.481, 0.186, 0.284, 0.124);
      hoop(g, oak, 0, 1.11 + i * 0.975, 0, 0.594 - i * 0.141, 0.047);
    }
    motion = group(g, 0, 1.895, 0.817);
    for (let j = 0; j < 4; j++) {
      const arm = group(motion);
      for (const s of [-1, 1])
        box(
          arm,
          wood,
          s * 0.165 + 0.04,
          0.843,
          0.041,
          0.024,
          1.018,
          0.026,
        ).rotation.z = -0.064 - s * 0.072;
      for (let k = 0; k < 6; k++)
        box(
          arm,
          oak,
          k * 0.019,
          0.39 + k * 0.18,
          0.045,
          0.231 + 0.032 * k,
          0.021,
          0.018,
        );
      arm.rotation.z = (j * Math.PI) / 2;
      box(arm, wood, 0, 0.68, 0, 0.064, 1.32, 0.048);
      for (let k = 0; k < 5; k++)
        box(
          arm,
          k % 2 ? milk : "#ffc266",
          k * 0.019,
          0.484 + k * 0.18,
          0,
          0.23 + 0.031 * k,
          0.17,
          0.064,
        );
    }
    ball(motion, gold, 0, 0, 0.06, 0.16);
  }
  if (id === 12) {
    tube(g, wood, 0, 0.386, 0, 0.112, 0.72, 0.176);
    tube(g, oak, 0, 0.075, 0, 0.419, 0.123);
    tube(g, oak, 0, 0.777, 0, 0.717, 0.113, 0.717, 24);
    tube(g, milk, 0, 0.839, 0, 0.534, 0.022);
    ball(g, mint, 0, 1.014, -0.138, 0.207);
    ball(g, gold, 0, 1.24, -0.138, 0.064);
    line(g, mint, 0.051, [
      [0, 1, -0.138],
      [0.24, 1.04, -0.138],
      [0.33, 1.17, -0.138],
    ]);
    for (let i of [-1, 1]) {
      tube(g, milk, i * 0.32, 0.869, 0.229, 0.153, 0.021, 0.143, 22);
      hoop(g, gold, i * 0.32, 1.002, 0.229, 0.104, 0.008);
      hoop(g, rose, i * 0.438, 0.946, 0.229, 0.052, 0.013).rotation.x = 0;
      tube(g, rose, i * 0.32, 0.923, 0.229, 0.104, 0.155, 0.071);
      tube(g, wood, i * 0.32, 1.002, 0.229, 0.089, 0.011);
    }
  }
  if (id === 13) {
    for (let i of [-1, 1]) {
      post(i * 0.731, 0.57);
      box(g, oak, i * 0.847, 0.758, 0.065, 0.079, 0.39, 0.102);
      box(g, wood, i * 0.847, 0.936, 0.012, 0.105, 0.079, 0.511);
      for (let j = 0; j < 3; j++)
        ball(g, gold, i * 0.753, 0.732 + 0.195 * j, -0.137, 0.019);
      box(g, wood, i * 0.731, 0.84, -0.204, 0.116, 0.726, 0.096);
    }
    for (let j = 0; j < 3; j++) {
      box(g, oak, 0, 0.552, (j - 1) * 0.19, 1.89, 0.108, 0.178);
      box(g, mint, 0, 0.732 + j * 0.195, -0.187, 1.89, 0.173, 0.095);
    }
  }
  if (id === 14) {
    for (let i of [-1, 1]) post(i * 1.16, 1.51);
    for (let j = -5; j <= 5; j++)
      line(
        g,
        j % 2 ? rose : milk,
        0.046,
        [
          [-1.16, 1.39, 0],
          [-0.79, 0.814, j * 0.056],
          [0, 0.51, j * 0.081],
          [0.79, 0.814, j * 0.056],
          [1.16, 1.39, 0],
        ],
        14,
      );
  }
  if (id >= 15 && id <= 17) {
    const c = id === 16 ? milk : oak;
    for (let i = -1; i <= 1; i++) {
      post(i * 0.48, 0.874, 0, c);
      ball(g, c, i * 0.48, 0.878, 0, 0.09);
    }
    for (let i of [0.263, 0.647]) box(g, c, 0, i, 0.071, 1.312, 0.15, 0.082);
    if (id === 17)
      for (let i = -2; i <= 2; i++) {
        ball(g, leaf, i * 0.235, 0.52, 0.118, 0.259, 0.29, 0.163);
        bloom(
          g,
          i * 0.235,
          0.54 + 0.1 * Math.sin(i * 3.73),
          0.29,
          i % 2 ? milk : rose,
          0.119,
        );
      }
  }
  if (id === 18) ball(g, "#e5c399", 0, 0.047, 0, 0.54, 0.079, 0.456);
  if (id === 19)
    for (let i of [-1, 1])
      for (let j of [-1, 1])
        box(
          g,
          i === j ? "#d8744d" : "#bc5c3e",
          i * 0.24,
          0.06,
          j * 0.24,
          0.459,
          0.117,
          0.459,
        );
  if (id === 20)
    for (let j = -1; j <= 1; j++)
      box(g, j ? oak : wood, 0, 0.059, j * 0.318, 0.954, 0.123, 0.305);
  if (motion) {
    g.remove(motion);
    bake(motion, true);
  }
  const shell = bake(g, false);
  if (shell)
    shell.material = grain(
      new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 }),
      2,
    );
  if (motion) {
    g.add(motion);
    motion.name = "motion";
  }
  g.userData.bulbs = bulbs;
  return g;
}
const cache = new Map();
export function furniture(id) {
  if (!cache.has(id)) cache.set(id, make(id));
  return cache.get(id).clone();
}
