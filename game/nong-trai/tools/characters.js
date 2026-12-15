import { sweep, sculpt, surface } from "../src/sculpt.js";
import {
  T,
  box,
  tube,
  scene,
  group,
  ball,
  soft,
  hoop,
  line,
  profile,
  bake,
} from "../src/shapes.js";
const cream = "#fff1d9",
  milk = "#fffbf5",
  blush = "#ff9291",
  pink = "#fb82a2",
  berry = "#cc4568",
  skin = "#ffcca0",
  iris = "#50232b",
  hair = "#843c29",
  sienna = "#a34e2f",
  lilac = "#aa84e3";
function flower(o, x, y, z, size) {
  const f = group(o, x, y, z);
  f.scale.setScalar(size);
  for (let j = 0; j < 7; j++) {
    const a = (j * Math.PI * 2) / 7;
    ball(
      f,
      milk,
      0.57 * Math.cos(a),
      0.57 * Math.sin(a),
      0,
      0.48,
      0.274,
      0.19,
    ).rotation.z = a;
  }
  ball(f, "#ffaf26", 0, 0, 0.16, 0.43, 0.43, 0.29);
}
function ribbon(o, x, y, z, size) {
  const g = group(o, x, y, z);
  g.scale.setScalar(size);
  for (let i of [-1, 1]) {
    soft(g, pink, i * 0.102, 0.018, 0, 0.11, 0.081, 0.051).rotation.z =
      i * 0.31;
    ball(g, berry, i * 0.095, 0.014, 0.043, 0.054, 0.012, 0.014).rotation.z =
      i * 0.27;
    ball(g, pink, i * 0.068, -0.069, 0, 0.041, 0.091, 0.02).rotation.z =
      i * 0.55;
  }
  soft(g, "#ffb6bd", 0, 0, 0.046, 0.054, 0.055, 0.039);
}
function eye(o, x, y, z, side, s = 1) {
  const g = group(o, x, y, z);
  g.rotation.y = side * 0.32;
  g.scale.setScalar(s);
  soft(g, "#3d1c23", 0, 0, 0, 0.061, 0.087, 0.031);
  ball(g, "#97432a", 0, -0.041, 0.022, 0.04, 0.03, 0.01);
  ball(g, "white", -0.014, 0.035, 0.028, 0.019);
  ball(g, "#fff3d2", 0.022, -0.03, 0.029, 0.009);
}
export function actors() {
  const girl = group(scene, 0, 0, 2.3),
    body = group(girl),
    torso = group(body),
    head = group(body, 0, 1.52),
    face = group(head);
  const pet = group(scene, 1.07, 0, 2.904),
    bunny = group(pet),
    plush = group(bunny),
    ears = [],
    arms = [],
    feet = [];
  // Layered skirt with a scalloped petticoat and stitched bib.
  soft(torso, milk, 0, 0.94, 0, 0.298, 0.234, 0.239);
  const bunEyes = group(bunny);
  // Smooth, slightly full cheeks. Project the front onto a single painted surface.
  const cheeks = group(head);
  const skinMesh = surface(48, 80, (a, t) => {
    const y = -Math.cos(Math.PI * t);
    const r = Math.sin(Math.PI * t);
    const fullness = 1 + 0.052 * Math.exp(-((y + 0.36) ** 2) / 0.082);
    const x = 0.525 * r * fullness * Math.sin(a);
    const z =
      0.016 +
      0.501 * r * Math.cos(a) +
      0.018 * Math.exp(-((y + 0.28) ** 2) / 0.07) * Math.max(0, Math.cos(a));
    return [x, y * 0.454, z];
  });
  const { position, uv } = skinMesh.attributes;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i);
    uv.setXY(i, z < 0 ? 0.01 : 0.5 + x / 1.12, 0.5 + y / 1.12);
  }
  sculpt(cheeks, "white", skinMesh);
  bake(cheeks);
  const skirt = (color, rows) =>
    sculpt(
      torso,
      color,
      surface(rows.length - 1, 72, (a, t, j) => {
        const [y, r] = rows[j],
          flare = Math.max(0, (0.84 - y) / 0.46),
          fold = Math.cos(10 * a + 0.8 * t);
        const radius =
          r * (1 + flare * (0.076 * fold + 0.022 * Math.cos(5 * a)));
        return [
          radius * Math.sin(a),
          y + flare * 0.015 * Math.sin(10 * a + 0.71),
          radius * Math.cos(a) * 0.92,
        ];
      }),
    );
  skirt(milk, [
    [0.38, 0],
    [0.381, 0.418],
    [0.401, 0.468],
    [0.45, 0.452],
  ]);
  skirt(lilac, [
    [0.419, 0],
    [0.423, 0.468],
    [0.439, 0.473],
    [0.497, 0.461],
    [0.578, 0.429],
    [0.662, 0.384],
    [0.766, 0.291],
    [0.854, 0.271],
    [0.956, 0.254],
    [0.976, 0.219],
    [0.986, 0],
  ]);
  skirt("#ffe5fc", [
    [0.46, 0.475],
    [0.476, 0.471],
  ]);
  soft(torso, "#8055bb", 0, 0.644, 0.347, 0.122, 0.096, 0.047);
  flower(torso, 0, 0.644, 0.398, 0.066);
  const locksRoot = group(head);
  // Overlapping ringlets curl at different heights behind the shoulders.
  for (let j = -5; j <= 5; j++) {
    const a = j * 0.307,
      x = 0.491 * Math.sin(a),
      z = -0.435 * Math.cos(a) - 0.092;
    const side = Math.sign(j) || 1,
      tip = -0.908 + 0.1 * Math.cos(j * 1.71) + 0.045 * Math.abs(j);
    const locks = [
      [x * 0.72, 0.305, z * 0.73, 0.105],
      [x, 0.079, z, 0.159],
      [x * 1.05, -0.172, z - 0.016, 0.166],
      [x * 0.97, -0.437, z - 0.058, 0.156],
      [x * 1.15 + 0.038 * Math.cos(j * 2), tip + 0.131, z - 0.136, 0.116],
      [x * 1.14 + 0.054 * Math.sin(j * 2), tip, z - 0.097, 0.077],
      [x * 1.07 + 0.039 * Math.sin(j * 2), tip - 0.077, z - 0.019, 0],
    ];
    sweep(locksRoot, ["#773328", "#93462a", "#843822"][(j + 6) % 3], locks);
    sweep(
      locksRoot,
      "#b76336",
      locks.map(([px, y, pz, r], k) => [
        px + Math.sin(a) * r * 0.923 + side * 0.03,
        y,
        pz - r * 0.965 * Math.cos(a),
        k && k < 5 ? 0.015 : 0,
      ]),
      13,
      5,
    );
  }

  soft(face, hair, 0, 0.179, -0.097, 0.591, 0.41, 0.54);
  for (const i of [-1, 1]) {
    soft(face, skin, 0.511 * i, -0.072, 0.054, 0.092, 0.118, 0.084);
    sweep(face, hair, [
      [i * 0.353, 0.335, 0.193, 0.089],
      [i * 0.477, 0.155, 0.196, 0.119],
      [i * 0.495, -0.104, 0.211, 0.103],
      [i * 0.461, -0.291, 0.239, 0.073],
      [i * 0.483, -0.409, 0.224, 0.043],
      [i * 0.511, -0.43, 0.214, 0],
    ]);
    sweep(face, sienna, [
      [i * 0.428, 0.222, 0.313, 0],
      [i * 0.473, 0.081, 0.315, 0.021],
      [i * 0.49, -0.104, 0.311, 0.017],
      [i * 0.456, -0.324, 0.297, 0],
    ]);
    // Swept fringe, tapered ends and a pair of side curls.
    sweep(
      face,
      i < 0 ? "#8c4029" : "#843721",
      [
        [-0.075, 0.43, 0.31, 0.078],
        [i * 0.13, 0.341, 0.424, 0.124],
        [i * 0.276, 0.26, 0.407, 0.103],
        [i * 0.39, 0.216, 0.346, 0.079],
        [i * 0.454, 0.134, 0.306, 0.045],
        [i * 0.443, 0.084, 0.307, 0],
      ],
      24,
      16,
    );
    sweep(face, "#a64e2e", [
      [i * 0.091, 0.386, 0.49, 0],
      [i * 0.199, 0.322, 0.517, 0.014],
      [i * 0.299, 0.263, 0.498, 0.009],
      [i * 0.369, 0.211, 0.432, 0],
    ]);
    flower(face, i * 0.498, -0.155, 0.168, 0.056);
    soft(torso, milk, i * 0.127, 1.037, 0.2, 0.115, 0.074, 0.076);
    line(torso, lilac, 0.046, [
      [i * 0.215, 1.105, 0],
      [i * 0.196, 1.056, 0.182],
      [i * 0.163, 0.929, 0.204],
    ]);
    ball(torso, "#ffbe43", i * 0.163, 0.928, 0.231, 0.04, 0.04, 0.027);
    const shoulder = group(body, i * 0.271, 0.981, 0.044),
      upper = group(shoulder);
    const elbow = group(shoulder, 0, -0.241, 0),
      lower = group(elbow),
      wrist = group(elbow, 0, -0.211, 0);
    arms.push({ shoulder, elbow, wrist });
    soft(upper, milk, 0, -0.055, 0, 0.134, 0.137, 0.135);
    hoop(upper, "#ffe7ec", 0, -0.14, 0, 0.091, 0.014);
    sweep(upper, skin, [
      [0, -0.1, 0, 0.092],
      [0, -0.21, 0, 0.077],
      [0, -0.246, 0, 0.075],
      [0, -0.293, 0, 0],
    ]);
    sweep(lower, skin, [
      [0, 0.059, 0, 0],
      [0, 0.006, 0, 0.074],
      [0, -0.08, 0, 0.081],
      [0, -0.196, 0, 0.059],
      [0, -0.226, 0, 0.057],
    ]);
    // Palm, four curled fingers, and an opposed thumb.
    sweep(wrist, skin, [
      [0, 0.024, 0, 0.052],
      [0, -0.043, 0, 0.092, 0.077],
      [0, -0.089, 0, 0.095, 0.073],
      [0, -0.137, 0.008, 0],
    ]);
    for (let n = 0; n < 4; n++) {
      const x = (n - 1.5) * 0.042,
        len = [0.141, 0.155, 0.15, 0.13][n];
      sweep(
        wrist,
        skin,
        [
          [x, -0.068, 0.006, 0.029],
          [x, -0.102, 0.016, 0.029],
          [x * 0.92, -len + 0.013, 0.027, 0.025],
          [x * 0.86, -len, 0.033, 0],
        ],
        7,
        8,
      );
    }
    sweep(
      wrist,
      skin,
      [
        [i * -0.054, -0.033, 0.031, 0.042],
        [i * -0.095, -0.072, 0.061, 0.041],
        [i * -0.096, -0.099, 0.079, 0.026],
        [i * -0.086, -0.109, 0.087, 0],
      ],
      9,
      9,
    );
    bake(upper);
    bake(lower);
    bake(wrist);
    const foot = group(body, i * 0.159, 0.456);
    feet.push(foot);
    soft(foot, milk, 0, -0.19, 0, 0.088, 0.212, 0.092);
    hoop(foot, "#dec8ff", 0, -0.172, 0, 0.091, 0.016);
    const shoe = (color, rings) =>
      sculpt(
        foot,
        color,
        surface(rings.length - 1, 24, (a, t, j) => {
          const [y, r, d, z] = rings[j];
          return [
            r * Math.sin(a) * (1 + 0.14 * Math.cos(a)),
            y,
            z + d * Math.cos(a),
          ];
        }),
      );
    shoe("#583126", [
      [-0.451, 0, 0, 0],
      [-0.448, 0.123, 0.173, 0.048],
      [-0.423, 0.14, 0.199, 0.048],
      [-0.394, 0.138, 0.192, 0.048],
    ]);
    shoe("#a65231", [
      [-0.413, 0.138, 0.196, 0.05],
      [-0.364, 0.14, 0.195, 0.05],
      [-0.327, 0.132, 0.176, 0.043],
      [-0.298, 0.115, 0.134, 0.017],
      [-0.275, 0.108, 0.113, 0],
      [-0.259, 0.106, 0.102, 0],
      [-0.258, 0.078, 0.081, 0],
    ]);
    hoop(foot, "#713522", 0, -0.269, 0, 0.108, 0.013);
    line(foot, "#f9ba68", 0.012, [
      [-0.115, -0.303, 0.089],
      [0, -0.279, 0.143],
      [0.115, -0.303, 0.089],
    ]);
    ball(foot, "#ffe695", i * 0.086, -0.299, 0.131, 0.026);
    bake(foot);
  }
  sweep(
    face,
    "#943f26",
    [
      [0.059, 0.422, 0.366, 0.062],
      [0.039, 0.323, 0.441, 0.097],
      [-0.055, 0.244, 0.478, 0.081],
      [-0.136, 0.19, 0.471, 0.042],
      [-0.201, 0.177, 0.456, 0],
    ],
    24,
    16,
  );
  flower(face, -0.424, 0.196, 0.399, 0.078);
  flower(face, -0.35, 0.163, 0.44, 0.047);
  const hat = group(head, 0, 0.396, -0.024);
  hat.rotation.x = -0.115;
  hat.rotation.z = 0.036;
  profile(
    hat,
    "#f9c356",
    0,
    0,
    0,
    [
      [0, -0.047],
      [0.58, -0.049],
      [0.815, -0.073],
      [0.851, -0.052],
      [0.845, -0.016],
      [0.599, 0.045],
      [0.555, 0.065],
      [0.51, 0.238],
      [0.442, 0.342],
      [0.299, 0.397],
      [0, 0.422],
    ],
    48,
  );
  for (let i = 0; i < 6; i++)
    hoop(hat, "#ffd982", 0, 0.041 - i * 0.011, 0, 0.59 + i * 0.049, 0.009, 48);
  for (const [r, y] of [
    [0.5, 0.26],
    [0.473, 0.3],
    [0.437, 0.34],
    [0.36, 0.38],
  ])
    hoop(hat, "#ffdc85", 0, y, 0, r, 0.009, 48);
  profile(
    hat,
    "#fa702c",
    0,
    0,
    0,
    [
      [0.575, 0.047],
      [0.582, 0.065],
      [0.545, 0.21],
      [0.531, 0.218],
    ],
    48,
  );
  hoop(hat, "#ffac46", 0, 0.182, 0, 0.553, 0.009);
  flower(hat, 0.405, 0.132, 0.444, 0.137);
  flower(hat, 0.252, 0.116, 0.518, 0.076);
  // Ribbon tails, scalloped embroidery and small brass studs.
  for (let i = 0; i < 32; i++) {
    let a = (i * Math.PI) / 16,
      r =
        0.451 * (1 + 0.065 * Math.cos(10 * a + 0.28) + 0.018 * Math.cos(5 * a));
    ball(
      torso,
      "#fff4dc",
      r * Math.sin(a),
      0.51 + 0.015 * Math.sin(10 * a),
      r * 0.93 * Math.cos(a),
      0.012,
    );
  }
  for (const i of [-1, 1]) {
    line(hat, "#f88c37", 0.035, [
      [i * 0.08, 0.15, -0.58],
      [i * 0.23, 0.1, -0.68],
      [i * 0.31, 0.035, -0.85],
      [i * 0.27, -0.175, -0.91],
    ]);
  }
  bake(locksRoot);
  bake(hat);

  bake(face);
  bake(torso);
  // Plush rabbit, with an articulated floppy ear.
  soft(plush, cream, 0, 0.285, 0, 0.313, 0.277, 0.266);
  soft(plush, milk, 0, 0.259, 0.116, 0.245, 0.24, 0.174);
  soft(plush, cream, 0, 0.62, 0, 0.395, 0.332, 0.351);
  soft(plush, milk, 0, 0.533, 0.284, 0.152, 0.094, 0.076);
  for (const i of [-1, 1]) {
    const paw = group(plush, i * 0.189, 0.105, 0.136);
    paw.rotation.z = i * 0.17;
    paw.rotation.y = i * 0.24;
    sweep(paw, cream, [
      [0, -0.096, 0.059, 0],
      [0, -0.082, 0.072, 0.112, 0.147],
      [0, 0.004, 0.076, 0.141, 0.172],
      [0, 0.086, 0.026, 0.117, 0.127],
      [0, 0.159, -0.03, 0.08, 0.092],
      [0, 0.197, -0.042, 0],
    ]);
    soft(paw, "#ffb3b0", 0, -0.007, 0.245, 0.056, 0.035, 0.01);
    for (let k = -1; k <= 1; k++)
      ball(
        paw,
        "#ffb7af",
        k * 0.041,
        0.038 + 0.009 * (1 - Math.abs(k)),
        0.235 - 0.01 * Math.abs(k),
        0.015,
      );
    sweep(plush, cream, [
      [i * 0.206, 0.398, 0.081, 0.052],
      [i * 0.286, 0.351, 0.114, 0.092],
      [i * 0.352, 0.268, 0.16, 0.089],
      [i * 0.36, 0.213, 0.197, 0.068],
      [i * 0.356, 0.183, 0.214, 0],
    ]);
    eye(bunEyes, i * 0.139, 0.613, 0.329, i, 0.63);
    soft(
      plush,
      blush,
      i * 0.237,
      0.546,
      0.273,
      0.067,
      0.036,
      0.018,
    ).rotation.y = i * 0.685;
    line(plush, "#7c443b", 0.008, [
      [0, 0.532, 0.361],
      [0.035 * i, 0.507, 0.359],
      [0.062 * i, 0.53, 0.351],
    ]);
    const ear = group(bunny, i * 0.16, 0.847, -0.048);
    ears.push(ear);
    const curve =
      i < 0
        ? [
            [0, 0, 0, 0.071],
            [0, 0.226, 0, 0.108],
            [-0.019, 0.42, 0.038, 0.12],
            [0.017, 0.551, 0.067, 0.076],
            [0.043, 0.596, 0.066, 0],
          ]
        : [
            [0, 0, 0, 0.078],
            [0.063, 0.195, 0.036, 0.091],
            [0.205, 0.263, 0.092, 0.108],
            [0.336, 0.181, 0.145, 0.118],
            [0.36, 0.047, 0.182, 0.084],
            [0.333, -0.011, 0.201, 0],
          ];
    sweep(
      ear,
      cream,
      curve.map(([x, y, z, r]) => [x, y, z, r, r * 0.756]),
      24,
      16,
    );
    sweep(
      ear,
      "#ffb2b3",
      curve.map(([x, y, z, r], j) => [
        x,
        y,
        z + r * 0.663,
        j ? r * 0.574 : 0,
        j ? r * 0.164 : 0,
      ]),
      24,
      12,
    );
    bake(ear);
  }
  ball(plush, "#e57485", 0, 0.551, 0.359, 0.035, 0.024, 0.019);
  const bow = group(bunny);
  ribbon(bow, 0, 0.321, 0.317, 0.84);
  bake(bow);
  for (let j = 0; j < 9; j++) {
    const a = -0.88 + j * 0.22;
    ball(
      plush,
      "#ebbe98",
      0.009,
      0.636 + 0.328 * Math.cos(a),
      0.347 * Math.sin(a),
      0.007,
      0.014,
      0.019,
    );
  }
  const bow2 = group(bunny);
  ribbon(bow2, 0, 0.321, 0.317, 0.93);
  flower(bow2, 0, 0.33, 0.386, 0.053);
  bake(bow2);
  bow2.children[0].geometry.attributes.color.array.forEach((v, i, arr) => {
    if (i % 3 === 0 && arr[i + 1] < 0.55) {
      arr[i] = 0.096;
      arr[i + 1] = 0.53;
      arr[i + 2] = 0.51;
    }
  });
  const cap = group(bunny, -0.052, 0.92, 0.066);
  cap.rotation.z = 0.2;
  soft(cap, "#ed6065", 0, 0.054, 0, 0.23, 0.113, 0.199);
  soft(cap, "#fa8581", 0, 0.031, 0.164, 0.189, 0.03, 0.119);
  ball(cap, "#ffcb53", 0, 0.172, 0, 0.046);
  for (let j = 0; j < 8; j++)
    ball(
      cap,
      "#ffe398",
      0.189 * Math.sin(j * 0.785),
      0.098,
      0.167 * Math.cos(j * 0.785),
      0.014,
    );
  flower(cap, 0.128, 0.127, 0.101, 0.058);
  bake(cap);
  const bag = group(bunny);
  box(bag, "#b46336", 0, 0.336, -0.287, 0.494, 0.441, 0.207);
  box(bag, "#cf8245", 0, 0.398, -0.406, 0.48, 0.212, 0.065);
  for (let i of [-1, 1]) {
    box(bag, "#844530", i * 0.137, 0.345, -0.441, 0.06, 0.222, 0.037);
    ball(bag, "#ffd765", i * 0.137, 0.296, -0.471, 0.03);
    line(bag, "#b2643a", 0.028, [
      [i * 0.18, 0.2, -0.3],
      [i * 0.293, 0.194, 0.068],
      [i * 0.184, 0.37, 0.221],
      [i * 0.199, 0.455, -0.143],
    ]);
  }
  flower(bag, 0, 0.413, -0.447, 0.066);
  bake(bag);
  const coat = group(bunny);
  profile(
    coat,
    "#7c9fe7",
    0,
    0,
    0,
    [
      [0.17, 0.083],
      [0.289, 0.127],
      [0.32, 0.231],
      [0.303, 0.303],
      [0.261, 0.355],
    ],
    32,
  );
  hoop(coat, "#fff4d0", 0, 0.143, 0, 0.296, 0.019);
  for (let i of [-1, 1]) flower(coat, i * 0.082, 0.203, 0.303, 0.037);
  bake(coat);
  const joy = group(bunny),
    shock = group(bunny);
  for (let i of [-1, 1])
    line(joy, "#44201f", 0.012, [
      [0.139 * i - 0.039, 0.596, 0.35 + 0.016 * i],
      [0.139 * i, 0.627, 0.353],
      [0.139 * i + 0.039, 0.596, 0.35 - 0.016 * i],
    ]);
  ball(shock, "#712d3b", 0, 0.51, 0.365, 0.03, 0.038, 0.013);
  bake(joy);
  bake(shock);
  soft(plush, milk, 0, 0.245, -0.266, 0.133);
  bake(bunEyes);
  bake(plush);

  const tags = {
    girl,
    body,
    torso,
    head,
    face,
    pet,
    bunny,
    plush,
    cheeks,
    bunEyes,

    hat,
    locksRoot,
    bow,
    bow2,
    cap,
    bag,
    coat,
    joy,
    shock,
  };
  for (let j = 0; j < 2; j++) {
    tags["ear" + j] = ears[j];
    tags["foot" + j] = feet[j];
    for (const [name, o] of Object.entries(arms[j])) tags[name + j] = o;
  }
  for (const [name, o] of Object.entries(tags)) o.name = name;
  // Two-bone hair skin, with full weight at the ends of the locks.
  const mesh = locksRoot.children[0],
    geo = mesh.geometry,
    ids = [],
    weights = [];
  for (let j = 0; j < geo.attributes.position.count; j++) {
    const w = T.MathUtils.smoothstep(
      -geo.attributes.position.getY(j),
      0.02,
      0.85,
    );
    ids.push(0, 1, 0, 0);
    weights.push(1 - w, w, 0, 0);
  }
  geo.setAttribute("skinIndex", new T.Uint16BufferAttribute(ids, 4));
  geo.setAttribute("skinWeight", new T.Float32BufferAttribute(weights, 4));
  const hairMesh = new T.SkinnedMesh(geo, mesh.material),
    root = new T.Bone(),
    tips = new T.Bone();
  root.name = "roots";
  tips.name = "tips";
  tips.position.y = -0.18;
  root.add(tips);
  locksRoot.clear();
  locksRoot.add(hairMesh, root);
  scene.updateMatrixWorld(true);
  hairMesh.bind(new T.Skeleton([root, tips]));
  return scene;
}
