import { group, box, tube, hoop, ball, rock } from "./shapes.js";
const { sin, cos } = Math,
  oak = "#a46139",
  teal = "#287869",
  brass = "#ffc152",
  linen = "#fff1c9";
export function blossom(o, x, y, z, r, hue) {
  for (let k = 0; k < 5; k++) {
    const a = k * 1.257;
    ball(
      o,
      hue,
      x + 0.55 * r * sin(a),
      y + 0.55 * r * cos(a),
      z,
      0.39 * r,
      0.62 * r,
      0.25 * r,
    ).rotation.z = -a;
  }
  ball(o, brass, x, y, z + 0.22 * r, 0.34 * r);
}
export function joinery(g) {
  for (const s of [-1, 1]) {
    for (let i = -2; i <= 2; i++)
      box(g, "#286c64", i * 0.185, 0.82, 2.314, 0.012, 1.21, 0.014);
    box(g, "#f5be72", s * 0.485, 1.1, 2.333, 0.045, 2.14, 0.053);
    for (const y of [0.23, 1.31]) box(g, teal, 0, y, 2.336, 1.04, 0.087, 0.064);
    for (const y of [0.39, 1.2]) ball(g, brass, s * 0.45, y, 2.37, 0.026);
    const x = s * 1.51;
    for (let j = -2; j <= 2; j++)
      ball(g, oak, x + j * 0.244, 1.009, 2.561, 0.015, 0.125, 0.017);
    for (let j = -2; j <= 2; j++) {
      const px = x + 0.231 * j;
      ball(g, "#438747", px, 1.24, 2.56, 0.079, 0.168, 0.046).rotation.z = 0.73;
      blossom(
        g,
        px,
        1.266 + 0.05 * cos(4 * j),
        2.601,
        0.119,
        j % 2 ? "#fc617a" : linen,
      );
    }
    // Trailing roses follow the timbers, with pairs of leaves on alternating nodes.
    for (let j = 0; j < 31; j++) {
      const u = j / 30,
        x =
          s *
          (2.44 + 0.093 * sin(j * 0.7) - 1.58 * Math.max(0, u - 0.64) * 2.75),
        y = 0.47 + 2.43 * Math.min(1, u * 1.57) + 0.064 * cos(j);
      ball(g, "#3d7541", x, y, 2.298, 0.077, 0.117, 0.053);
      for (const k of [-1, 1])
        rock(
          g,
          j % 2 ? "#71a444" : "#508a43",
          x + 0.114 * k,
          y + 0.06,
          2.319,
          0.097,
          0.167,
          0.054,
        ).rotation.z = -k * 0.93;
      if (j % 3 === 0)
        blossom(
          g,
          x + 0.06 * sin(j),
          y,
          2.382,
          0.129,
          j % 2 ? "#fc6c74" : "#ffb598",
        );
    }
    for (let j = 0; j < 9; j++)
      box(
        g,
        j % 2 ? "#e4b884" : "#d7a774",
        s * (0.73 + 0.205 * j),
        0.132,
        2.076,
        0.192,
        0.225,
        0.135,
      );
    for (let j = 0; j < 5; j++)
      box(g, "#8a4b2b", s * 2.501, 1.58, j * 0.91 - 1.81, 0.134, 3.21, 0.13);
    for (let j = 0; j < 5; j++)
      box(g, "#f6a062", 1.62, 4.61 + 0.26 * j, -0.6, 0.741, 0.026, 0.761);
  }
  for (let i = -7; i <= 7; i++)
    tube(
      g,
      i % 2 ? "#b94730" : "#d76340",
      i * 0.397,
      5.166,
      0,
      0.162,
      0.401,
      0.162,
      12,
    ).rotation.z = 1.57;
  for (let j = 0; j < 13; j++) {
    const a = j * 2.4;
    ball(
      g,
      j % 2 ? "#438455" : "#669c43",
      0.358 * cos(a),
      1.77 + 0.358 * sin(a),
      2.462,
      0.087,
      0.059,
      0.041,
    ).rotation.z = a;
    if (j % 3 === 0)
      blossom(g, 0.352 * cos(a), 1.77 + 0.352 * sin(a), 2.49, 0.052, "#ff9665");
  }
}
export function market(g) {
  for (let j = -7; j <= 7; j++)
    box(
      g,
      j % 2 ? "#ba6b38" : "#d38548",
      0.266 * j,
      0.539,
      1.004,
      0.256,
      0.878,
      0.063,
    );
  for (let j = -1; j <= 1; j++) {
    const x = j * 1.31;
    for (let k = 0; k < 2; k++)
      box(g, "#955331", x, 1.149 + k * 0.134, 0.983, 1.292, 0.098, 0.078);
    for (const k of [-1, 1])
      box(g, "#e1a867", x + k * 0.603, 1.223, 0.984, 0.079, 0.327, 0.094);
    box(g, linen, x, 0.826, 1.071, 0.705, 0.344, 0.048);
    const c = ["#ff9014", "#d93637", "#85b444"][j + 1];
    ball(g, c, x, 0.827, 1.114, 0.117, 0.113, 0.038);
    rock(g, "#467440", x + 0.054, 0.94, 1.13, 0.078, 0.039, 0.018).rotation.z =
      0.45;
  }
  for (let j = -8; j <= 8; j++) {
    const x = j * 0.249;
    ball(g, "#fcbd39", x, 2.219 + 0.049 * cos(j * 3.14159), 1.365, 0.043);
    if (j % 4 === 0) blossom(g, x, 2.372, 1.465, 0.097, linen);
  }
}
