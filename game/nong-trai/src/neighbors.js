import {
  T,
  scene,
  group,
  tube,
  ball,
  box,
  hoop,
  bake,
  line,
} from "./shapes.js";
import { people, schedule } from "./homestead.js";
const cream = "#fff0d1",
  brown = "#693223",
  gold = "#ffc536",
  red = "#e03b3c";
function character(i) {
  const [, , , , , , color, hair] = people[i],
    skin = i === 1 ? "#e29e68" : "#ffcca5";
  const g = group(scene),
    o = group(g),
    f = i % 2 === 0;
  const feet = [];
  for (const k of [-1, 1]) {
    const leg = group(g, k * 0.132, 0.409, 0);
    tube(leg, f ? cream : "#554257", 0, -0.167, 0, 0.086, 0.315);
    ball(leg, brown, 0, -0.316, 0.042, 0.116, 0.094, 0.167);
    bake(leg);
    feet.push(leg);
  }
  tube(o, color, 0, 0.67, 0, 0.224, 0.576, f ? 0.379 : 0.292, 18);
  ball(o, color, 0, 0.903, 0, 0.251, 0.144, 0.194);
  if (i === 0 || i === 2 || i === 1) {
    ball(o, i === 1 ? "#9b502b" : cream, 0, 0.622, 0.212, 0.213, 0.288, 0.104);
    box(o, color, 0, 0.572, 0.311, 0.226, 0.122, 0.032);
  }
  for (const k of [-1, 1]) {
    ball(o, color, k * 0.29, 0.81, 0, 0.125, 0.196, 0.139).rotation.z =
      0.51 * k;
    ball(o, skin, k * 0.375, 0.65, 0.044, 0.094, 0.132, 0.103);
    ball(o, cream, k * 0.095, 0.942, 0.196, 0.11, 0.075, 0.056);
  }
  ball(o, red, 0, 0.92, 0.254, 0.047);
  ball(o, hair, 0, 1.407, -0.079, 0.507, 0.491, 0.443);
  ball(o, skin, 0, 1.323, 0.066, 0.461, 0.415, 0.411);
  for (const k of [-1, 1]) {
    ball(o, skin, k * 0.444, 1.279, 0, 0.091, 0.121, 0.082);
    ball(o, hair, k * 0.216, 1.651, 0.235, 0.276, 0.136, 0.15).rotation.z =
      k * -0.43;
    ball(o, brown, k * 0.188, 1.342, 0.447, 0.04, 0.065, 0.031);
    ball(o, "white", k * 0.188 + 0.012, 1.367, 0.473, 0.013);
    ball(o, "#f48b7e", k * 0.251, 1.232, 0.407, 0.069, 0.033, 0.02);
    if (i === 0)
      hoop(o, "#8a5239", k * 0.178, 1.337, 0.474, 0.131, 0.012).rotation.x = 0;
    if (i === 4) ball(o, hair, k * 0.428, 1.511, -0.073, 0.203, 0.208, 0.198);
    if (i === 1)
      ball(o, hair, k * 0.084, 1.214, 0.481, 0.109, 0.039, 0.031).rotation.z =
        -k * 0.27;
  }
  line(o, brown, 0.012, [
    [-0.065, 1.218, 0.464],
    [0, 1.186, 0.47],
    [0.065, 1.218, 0.464],
  ]);
  if (i === 0) {
    ball(o, hair, 0, 1.855, -0.084, 0.235, 0.217, 0.222);
    box(o, brown, 0, 1.355, 0.474, 0.095, 0.021, 0.02);
  }
  if (i === 1 || i === 3) {
    ball(o, color, 0, 1.776, 0, 0.516, 0.191, 0.474);
    ball(
      o,
      i === 3 ? "#26427a" : "#b37740",
      0,
      1.691,
      0.276,
      0.518,
      0.051,
      0.385,
    );
    ball(o, gold, 0, 1.799, 0.461, 0.066, 0.058, 0.029);
    if (i === 3) {
      box(o, "#a2522a", 0.29, 0.565, 0.232, 0.346, 0.294, 0.184);
      box(o, cream, 0.29, 0.613, 0.33, 0.246, 0.141, 0.021);
      line(o, brown, 0.041, [
        [-0.271, 0.97, 0.101],
        [0, 0.797, 0.28],
        [0.252, 0.67, 0.332],
      ]);
    }
  }
  if (i === 2 || i === 4) {
    if (i === 2) ball(o, hair, 0, 1.169, -0.297, 0.482, 0.451, 0.253);
    for (let j = 0; j < 5; j++)
      ball(
        o,
        i === 4 ? red : cream,
        0.34 + 0.089 * Math.sin(1.257 * j),
        1.655 + 0.09 * Math.cos(1.257 * j),
        0.369,
        0.073,
      );
    ball(o, gold, 0.34, 1.655, 0.434, 0.061);
  }
  bake(o);
  const shadow = new T.Mesh(
    new T.CircleGeometry(0.4, 24),
    new T.MeshBasicMaterial({
      color: "#45231d",
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    }),
  );
  shadow.position.y = 0.087;
  shadow.rotation.x = -Math.PI / 2;
  g.add(shadow);
  g.scale.setScalar([0.94, 1.14, 1, 0.99, 0.8][i]);
  return { g, o, feet };
}
export function neighbors() {
  const cast = people.map((_, i) => character(i)),
    spots = [
      [5.32, -5.14],
      [-4.78, -6.62],
      [-6.76, -4.16],
      [3.43, -6.68],
      [-1.83, -4.83],
    ];
  const paths = [
    [-4.31, 4.77],
    [4.01, 5.27],
    [-3.42, -3.99],
    [3.47, -3.83],
    [1.59, 4.53],
  ];
  return {
    hit(ray) {
      return cast.findIndex(
        ({ g, o }) => g.visible && ray.intersectObject(o).length,
      );
    },
    update(t, hour, view, editing) {
      cast.forEach(({ g, o, feet }, i) => {
        const shift = schedule(i, hour);
        g.visible = !editing && shift !== 2 && ![3, 4].includes(view);
        if (!g.visible) return;
        const walk = shift === 1,
          u = t * 0.43 + i * 1.27,
          [x, z] = walk ? paths[i] : spots[i];
        g.position.set(
          x + (walk ? 1.32 * Math.sin(u) : 0),
          0.067,
          z + (walk ? 0.58 * Math.cos(u) : 0),
        );
        g.rotation.y = walk
          ? Math.atan2(1.32 * Math.cos(u), -0.58 * Math.sin(u))
          : -0.19 * Math.sign(x) + 0.13 * Math.sin(u);
        o.position.y = walk
          ? 0.052 * Math.abs(Math.sin(t * 6))
          : 0.012 * Math.sin(t * 2 + i);
        o.rotation.z = 0.028 * Math.sin(u * 3);
        feet.forEach(
          (leg, j) =>
            (leg.rotation.x = walk ? 0.56 * Math.sin(t * 6 + j * Math.PI) : 0),
        );
      });
    },
  };
}
