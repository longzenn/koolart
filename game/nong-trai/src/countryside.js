import {
  T,
  scene,
  group,
  box,
  ball,
  rock,
  tube,
  hoop,
  line,
  batch,
  bake,
} from "./shapes.js";
import { grain } from "./materials.js";
import { blossom } from "./carpentry.js";
import { apples } from "./trails.js";
const { sin, cos, PI } = Math;
const wood = "#9c502f",
  oak = "#df9751",
  cream = "#fff0cb",
  red = "#e7564a",
  green = "#578842",
  honey = "#ffbd32";
export function countryside(shade) {
  const shadows = [
    [14.49, -3.92, 5, 5],
    [6.6, 23, 5.6, 4.7],
    [7.5, 26.38, 5.1, 3.41],
    [-13, 4.9, 6, 3.7],
  ];
  // Separate the regions so distant props can be culled in batches.
  const east = group(scene),
    west = group(scene),
    south = group(scene);
  let seed = 745;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function trail(parent, points) {
    const curve = new T.CatmullRomCurve3(
      points.map(([x, z]) => new T.Vector3(x, 0, z)),
    );
    const n = Math.ceil(curve.getLength() / 0.54);
    for (let j = 0; j <= n; j++) {
      const p = curve.getPointAt(j / n),
        v = curve.getTangentAt(j / n);
      for (const k of [-1, 1]) {
        const x = p.x + 0.29 * v.z * k,
          z = p.z - 0.29 * v.x * k;
        const tile = rock(
          parent,
          ["#eeb778", "#f2cf90", "#edc48b", "#ffdfa7"][j % 4],
          x,
          0.012,
          z,
          0.38 + 0.09 * rnd(),
          0.046,
          0.33 + 0.07 * rnd(),
        );
        tile.rotation.y = rnd() * 1.5;
      }
    }
  }
  function bloom(o, x, z, h, c) {
    tube(o, green, x, h * 0.5, z, 0.015, h);
    for (let j = 0; j < 5; j++)
      rock(
        o,
        c,
        x + 0.083 * cos(j * 1.257),
        h + 0.061 * sin(j * 1.257),
        z,
        0.067,
        0.056,
        0.06,
      );
    rock(o, honey, x, h, z + 0.05, 0.054);
  }
  function border(o, x, z, w, d, n) {
    for (let i = 0; i < n; i++) {
      const a = x + w * (rnd() - 0.5),
        b = z + d * (rnd() - 0.5);
      if (i % 3 === 0)
        bloom(
          o,
          a,
          b,
          0.21 + 0.24 * rnd(),
          [cream, "#ff8996", "#b280ea", honey][i % 4],
        );
      else
        for (let k = -1; k <= 1; k++)
          rock(
            o,
            i % 2 ? "#87bc38" : "#56983b",
            a + k * 0.058,
            0.107,
            b,
            0.046,
            0.12 + rnd() * 0.068,
            0.048,
          ).rotation.z = -k * 0.48;
    }
  }
  trail(east, [
    [6.34, 5.44],
    [10.7, 4.7],
    [12, 0.54],
    [13.21, -2.18],
  ]);
  trail(west, [
    [-6.22, 5.49],
    [-9.7, 5.24],
    [-10.5, 4.9],
  ]);
  trail(west, [
    [-15.48, 4.9],
    [-16.87, 3.71],
    [-17.1, -1.96],
  ]);
  trail(south, [
    [0, 21.44],
    [0, 25.8],
    [-3, 26.17],
    [-7.97, 25.5],
  ]);
  trail(south, [
    [0.54, 25.8],
    [2.35, 26.36],
    [4.82, 26.05],
  ]);
  // Raised western crossing with rope rails.
  for (let j = -10; j <= 10; j++) {
    const x = j * 0.24,
      h = 0.055 + 0.31 * cos(x * 0.59);
    box(
      west,
      j % 2 ? oak : "#f3b469",
      x - 13,
      h,
      4.9,
      0.236,
      0.154,
      2.29,
    ).rotation.z = -0.183 * sin(x * 0.59);
    for (const k of [-1, 1]) {
      ball(west, wood, x - 13, h + 0.08, 4.9 + k * 0.886, 0.034, 0.011, 0.034);
      if (j % 5 === 0) {
        for (let n = -1; n <= 1; n++)
          tube(
            west,
            "#efc77d",
            x - 13,
            h + 0.758 + 0.043 * n,
            4.9 + k * 1.047,
            0.121,
            0.036,
          );
        blossom(
          west,
          x - 13,
          h + 0.606,
          5.018 + k * 1.047,
          0.143,
          k > 0 ? red : cream,
        );
        tube(west, wood, x - 13, h + 0.34, 4.9 + k * 1.047, 0.098, 1.04, 0.129);
        ball(west, honey, x - 13, h + 0.91, 4.9 + k * 1.047, 0.111);
      }
    }
  }
  for (const k of [-1, 1])
    for (let j = 0; j < 4; j++) {
      const x = -2.4 + j * 1.2;
      line(
        west,
        "#ecbb70",
        0.046,
        [0, 0.6, 1.2].map((t) => [
          x + t - 13,
          0.84 + 0.31 * cos((x + t) * 0.59) - (t === 0.6 ? 0.174 : 0),
          4.9 + k * 1.047,
        ]),
      );
    }
  for (let i = 0; i < 24; i++) {
    const a = i * 2.4,
      x = -17 + cos(a) * (2.07 + rnd()),
      z = -2.2 + sin(a) * (2.74 + rnd());
    if (x > -15.2 || (z > -0.5 && Math.abs(x + 17) < 1.1)) continue;
    const r = 0.26 + rnd() * 0.48;
    shadows.push([x, z, r * 3.6, r * 2.8]);
    tube(west, cream, x, r * 0.54, z, 0.26 * r, 1.16 * r, 0.44 * r);
    ball(west, i % 2 ? "#e64245" : "#f87942", x, 1.24 * r, z, r, 0.652 * r, r);
    for (let j = 0; j < 8; j++)
      ball(
        west,
        cream,
        x + 0.63 * r * sin((j * PI) / 4),
        1.72 * r,
        z + 0.63 * r * cos((j * PI) / 4),
        r * 0.149,
        r * 0.085,
        r * 0.15,
      );
    for (let j = 0; j < 12; j++) {
      const a = j * 0.524;
      ball(
        west,
        "#ffddb1",
        x + r * 0.56 * sin(a),
        r * 0.85,
        z + r * 0.56 * cos(a),
        0.056 * r,
        0.066 * r,
        0.229 * r,
      ).rotation.y = a;
    }
    ball(west, cream, x, r * 1.87, z, 0.24 * r, 0.074 * r, 0.24 * r);
  }
  border(west, -17, -3.45, 4.2, 5.9, 95);
  border(east, 15.8, 2.36, 4, 8, 120);
  border(east, 10.11, -1.84, 1.95, 4.6, 61);
  // Orchard and picket fence.
  for (const [x, z] of apples) {
    shadows.push([x, z, 5.4, 4.5], [x, z, 1.3, 1.1]);
    tube(south, wood, x, 1.04, z, 0.137, 2.08, 0.239);
    for (const k of [-1, 1])
      tube(south, wood, x + k * 0.375, 1.32, z, 0.075, 1.24, 0.154).rotation.z =
        -k * 0.72;
    for (let j = 0; j < 10; j++)
      rock(
        south,
        j % 2 ? "#73aa3b" : "#a7ce4d",
        x + 0.35 * sin(j * 2.4),
        0.16,
        z + 0.36 * cos(j * 2.4),
        0.071,
        0.204,
        0.063,
      ).rotation.z = sin(j * 2.4);
    for (let j = 0; j < 56; j++) {
      const a = j * 2.4,
        u = sin(j * 1.97),
        radius = 1.42 * Math.sqrt(1 - u * u);
      const leaf = ball(
        south,
        ["#67a72c", "#aad64a", "#76b730", "#549f36"][j % 4],
        x + radius * sin(a),
        2.25 + 1.18 * u,
        z + radius * cos(a),
        0.145,
        0.072,
        0.276,
      );
      leaf.rotation.set(u * 0.65, a, 0.32);
    }
    for (let j = 0; j < 8; j++) {
      const a = j * 2.4,
        r = 0.76 * sin(j * 0.37);
      ball(
        south,
        ["#5c9937", "#84b938", "#95c24a", "#70aa3b"][j % 4],
        x + r * cos(a),
        1.79 + j * 0.154,
        z + r * sin(a),
        1.03,
        0.96,
        1.021,
      );
    }
    for (let j = 0; j < 17; j++) {
      const a = j * 2.4,
        ax = x + 1.51 * sin(a),
        az = z + 1.51 * cos(a),
        ay = 1.85 + 0.89 * rnd();
      tube(south, wood, ax, ay + 0.195, az, 0.016, 0.132).rotation.z = 0.33;
      rock(
        south,
        "#4e963c",
        ax + 0.078,
        ay + 0.21,
        az + 0.041,
        0.116,
        0.041,
        0.05,
      ).rotation.z = 0.38;
      ball(south, j % 3 ? red : "#ed3134", ax, ay, az, 0.19, 0.192, 0.188);
      ball(south, cream, ax - 0.048, ay + 0.078, az + 0.154, 0.033);
      ball(
        south,
        green,
        ax + 0.061,
        ay + 0.21,
        az,
        0.061,
        0.12,
        0.041,
      ).rotation.z = -0.96;
    }
  }
  for (let j = 0; j < 20; j++)
    box(south, "#fff1ce", -13 + 0.6 * j, 0.478, 21.54, 0.396, 0.956, 0.153);
  for (const h of [0.29, 0.74])
    box(south, "#f3c489", -7.33, h, 21.46, 12, 0.154, 0.122);
  border(south, -7.4, 23.37, 11.7, 1.76, 90);
  // Striped canvas tent, bunting, checked picnic rug, food and wicker basket.
  const tent = group(south, 6.6, 0, 23);
  for (const i of [-1, 1]) {
    for (let j = -4; j <= 4; j++)
      box(
        tent,
        j % 2 ? "#f08660" : cream,
        i * 0.83,
        1.24,
        j * 0.32,
        2.974,
        0.082,
        0.33,
      ).rotation.z = -i * 0.98;
    line(tent, wood, 0.062, [
      [i * 1.72, 0.04, 1.49],
      [i * 0.77, 1.3, 1.49],
      [-i * 0.24, 2.81, 1.49],
    ]);
    ball(
      tent,
      i > 0 ? "#ffbe48" : "#5bb9aa",
      i * 0.443,
      0.28,
      -0.52,
      0.435,
      0.211,
      0.47,
    ).rotation.z = 0.28 * i;
  }
  for (let j = -8; j <= 8; j++) {
    const x = j * 0.179;
    const y = 2.335 - 1.38 * Math.abs(x);
    ball(tent, j % 2 ? cream : "#e35b53", x, y, 1.526, 0.109, 0.162, 0.049);
    ball(tent, honey, x, y - 0.15, 1.533, 0.038);
  }
  for (const k of [-1, 1]) {
    const lamp = group(tent, k * 1.757, 0, 1.62);
    tube(lamp, wood, 0, 0.072, 0, 0.166, 0.113);
    tube(lamp, "#ffcf68", 0, 0.289, 0, 0.132, 0.346);
    tube(lamp, green, 0, 0.531, 0, 0.038, 0.16, 0.203);
    hoop(lamp, wood, 0, 0.649, 0, 0.084, 0.015).rotation.x = 0;
  }
  const back = new T.BufferGeometry();
  back.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      [-1.59, 0.05, -1.38, 1.59, 0.05, -1.38, 0, 2.42, -1.38],
      3,
    ),
  );
  back.computeVertexNormals();
  tent.add(
    new T.Mesh(
      back,
      new T.MeshLambertMaterial({ color: "#ffcc87", side: T.DoubleSide }),
    ),
  );
  box(tent, oak, 0, 2.465, 0, 0.103, 0.123, 3.56);
  box(tent, "#eb9258", 0, 0.045, 0, 3.26, 0.086, 2.86);
  for (let j = -5; j <= 5; j++)
    for (let k = -3; k <= 3; k++)
      box(
        south,
        (j + k) % 2
          ? j % 2
            ? "#ffb5a1"
            : "#ffccb4"
          : j % 2
            ? "#e85655"
            : cream,
        7.48 + j * 0.34,
        0.057,
        26.38 + k * 0.34,
        0.346,
        0.039,
        0.347,
      );
  const basket = group(south, 8.47, 0.128, 25.81);
  for (let j = 0; j < 5; j++)
    tube(
      basket,
      j % 2 ? oak : "#b86631",
      0,
      j * 0.082,
      0,
      0.419 + j * 0.026,
      0.094,
    );
  for (let j = 0; j < 23; j++) {
    const a = j * 0.27318;
    tube(
      basket,
      oak,
      0.474 * sin(a),
      0.153,
      0.474 * cos(a),
      0.016,
      0.39,
    ).rotation.set(0.236 * cos(a), 0, -0.236 * sin(a));
  }
  hoop(basket, wood, 0, 0.327, 0, 0.484, 0.041).rotation.x = 0;
  for (let j = -1; j <= 1; j++)
    ball(basket, j ? red : honey, j * 0.25, 0.46, 0.09, 0.164);
  tube(south, cream, 6.75, 0.126, 26.09, 0.419, 0.069);
  for (let j = -1; j <= 1; j++)
    ball(south, "#e09243", 6.75 + 0.184 * j, 0.243, 26.09, 0.143, 0.136, 0.267);
  for (const x of [3.69, 9.83]) tube(south, wood, x, 1.84, 23.03, 0.067, 3.68);
  line(south, wood, 0.024, [
    [3.69, 3.62, 23.03],
    [6.64, 3.03, 23.03],
    [9.83, 3.62, 23.03],
  ]);
  for (let j = -6; j <= 6; j++)
    tube(
      south,
      [red, honey, "#69c3bb", cream][(j + 6) % 4],
      6.7 + 0.464 * j,
      2.826 + 0.014 * j * j,
      23.03,
      0.235,
      0.416,
      0.015,
      4,
    );
  border(south, 11, 25, 2.1, 6, 100);
  border(south, 3.27, 23.46, 1.8, 2.8, 43);
  const patches = new T.InstancedMesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({
      map: shade,
      color: "#391e2b",
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    }),
    shadows.length,
  );
  const stamp = new T.Object3D();
  shadows.forEach(([x, z, w, d], j) => {
    stamp.rotation.x = -PI / 2;
    stamp.position.set(x, 0.039, z);
    stamp.scale.set(w, d, 1);
    stamp.updateMatrix();
    patches.setMatrixAt(j, stamp.matrix);
  });
  scene.add(patches);
  const finish = grain(new T.MeshStandardMaterial({ roughness: 0.79 }), 2);
  for (const zone of [west, east, south]) {
    batch(zone);
    for (const item of zone.children) {
      item.material = finish;
      item.layers.enable(1);
    }
  }
  return (x, z, view, slow) => {
    west.visible = x < 1 || [11, 13].includes(view);
    east.visible = x > -2 || view === 9;
    south.visible = z > (slow ? 7 : 0) || [8, 14, 15].includes(view);
  };
}
