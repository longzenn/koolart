import { surface, sculpt } from "./sculpt.js";
import { T, group, ball, tube, bake, line, rock } from "./shapes.js";
const leaf = ["#489747", "#89bf3c", "#5fad31", "#358347"];
const bladeMesh = surface(7, 8, (a, t) => {
  const u = t * 2 - 1,
    w = Math.pow(Math.max(0.00001, 1 - u * u), 0.68) * (1 + 0.19 * u),
    x = w * Math.sin(a);
  return [x, u, w * 0.396 * Math.cos(a) + 0.641 * u * u - 0.47 * x * x];
});
function foliage(o, x, y, z, a, len, w, pitch) {
  const blade = sculpt(o, leaf[Math.abs(Math.floor(a * 3)) % 4], bladeMesh);
  blade.position.set(
    x + Math.sin(a) * len * 0.69,
    y,
    z + Math.cos(a) * len * 0.69,
  );
  blade.scale.set(w, len, 0.396 * w);
  blade.rotation.order = "YXZ";
  blade.rotation.y = a;
  blade.rotation.x = pitch;
  return blade;
}
function cap(g, y) {
  for (let j = 0; j < 5; j++)
    foliage(g, 0, y, 0, j * 1.257, 0.076, 0.026, 1.88).scale.z = 0.021;
}
function model(i, stage, detail) {
  const root = new T.Group(),
    green = group(root),
    fruit = group(root);
  const h = [0.37, 0.57, 0.95, 0.8, 1.29, 0.4, 0.37, 1.54][i];
  if (!stage) {
    tube(green, leaf[0], 0, 0.145, 0, 0.024, 0.29);
    for (let j = 0; j < 2; j++)
      foliage(green, 0, 0.296, 0, j * Math.PI + 1.25, 0.179, 0.096, 1.08);
  } else {
    if (i === 7) {
      tube(green, "#98522e", 0, 0.53, 0, 0.064, 1.06, 0.108);
      for (let j = 0; j < 7; j++)
        ball(
          green,
          leaf[j % 4],
          0.312 * Math.cos(j * 2.4),
          1.08 + j * 0.072,
          0.312 * Math.sin(j * 2.4),
          0.351,
          0.334,
          0.347,
        );
    } else if (i === 4) {
      tube(green, "#80af36", 0, 0.723, 0, 0.036, 1.446, 0.063);
      for (let j = 0; j < 5; j++)
        line(
          green,
          "#efb45a",
          0.018,
          [
            [0, 1.375, 0],
            [(j - 2) * 0.076, 1.55, 0.02],
            [(j - 2) * 0.105, 1.604, 0.064],
          ],
          3,
        );
    } else if (i === 2 || i === 3)
      tube(green, leaf[0], 0, h / 2, 0, 0.023, h, 0.05);
    if (i === 0) {
      for (let j = 0; j < 3; j++) {
        const g = group(green, (j - 1) * 0.325, 0.17, j === 1 ? 0.139 : -0.119);
        for (let k = 0; k < (detail ? 6 : 3); k++)
          foliage(g, 0, 0.321, 0, k * 2.4, 0.234, 0.07, 0.42 + k * 0.102);
      }
    } else {
      for (let j = 0; j < (detail ? 13 : 7); j++) {
        const a = j * 2.4,
          tall = i === 4;
        foliage(
          green,
          0,
          i === 7
            ? 1.34 + (j % 3) * 0.094
            : tall
              ? 0.31 + j * 0.058
              : 0.19 + (j % 4) * h * 0.181,
          0,
          a,
          tall ? 0.441 : 0.35,
          tall ? 0.105 : 0.164,
          tall ? 0.64 : 1.21,
        );
      }
    }
    if (stage === 1) {
      if (i === 1 || i === 2 || i === 7)
        for (let j = 0; j < 3; j++)
          ball(
            green,
            i === 2 ? "#ffd836" : "#fff5ed",
            0.24 * (j - 1),
            h + 0.054,
            0.25,
            0.094,
          );
    } else {
      const n = [3, 5, 5, 12, 2, 1, 1, 6][i];
      for (let j = 0; j < n; j++) {
        const a = j * 2.4,
          g = group(
            fruit,
            0.405 * Math.sin(a),
            0.39 + (j % 3) * 0.16,
            0.405 * Math.cos(a),
          );
        const color =
          stage === 2
            ? "#b9d552"
            : [
                "#ff8425",
                "#f42f50",
                "#ff4323",
                "#5153ac",
                "#ffc321",
                "#ff9016",
                "#73bc40",
                "#ff9974",
              ][i];
        if (i === 0) {
          g.position.set((j - 1) * 0.325, 0.108, j === 1 ? 0.139 : -0.119);
          sculpt(
            g,
            color,
            surface(10, 12, (a, t) => {
              const r =
                0.19 *
                Math.pow(Math.sin(t * Math.PI), 0.464) *
                (0.744 + 0.484 * t);
              return [r * Math.sin(a), 0.709 * t - 0.366, r * Math.cos(a)];
            }),
          );
          for (let k = 0; k < 2; k++)
            ball(
              g,
              "#d36020",
              0.043 - k * 0.096,
              0.063 + k * 0.093,
              0.169 - k * 0.025,
              0.068,
              0.012,
              0.013,
            );
        }
        if (i === 1) {
          g.position.y = 0.278 + (j % 2) * 0.202;
          sculpt(
            g,
            color,
            surface(10, 12, (a, t) => {
              const r =
                0.163 *
                Math.pow(Math.max(0.000001, Math.sin(t * Math.PI)), 0.52) *
                (0.46 + 0.992 * t);
              return [Math.sin(a) * r, 0.349 * t - 0.166, Math.cos(a) * r];
            }),
          );
          if (detail)
            for (let k = 0; k < 7; k++)
              ball(
                g,
                "#ffeab5",
                Math.sin(k * 2.4) * 0.139,
                0.037 + 0.06 * Math.sin(k),
                Math.cos(k * 2.4) * 0.14,
                0.016,
                0.024,
                0.017,
              );
          cap(g, 0.182);
        }
        if (i === 2 || i === 3) {
          if (i === 3) g.position.y = 0.38 + j * 0.041;
          line(
            green,
            "#508b3e",
            0.021,
            [
              [0, h * 0.56, 0],
              [g.position.x * 0.5, g.position.y + 0.183, g.position.z * 0.5],
              [g.position.x, g.position.y + 0.068, g.position.z],
            ],
            4,
          );
          if (i === 2) {
            ball(g, color, 0, 0, 0, 0.224, 0.202, 0.224);
            cap(g, 0.195);
          } else {
            ball(g, color, 0, 0, 0, 0.136);
            ball(g, "#34327e", 0, 0.127, 0, 0.055, 0.014, 0.055);
          }
        }
        if (i === 4) {
          g.position.set((j - 0.5) * 0.475, 0.815 + j * 0.18, 0.098);
          g.rotation.z = j ? -0.417 : 0.417;
          ball(g, color, 0, 0, 0, 0.158, 0.379, 0.158);
          if (detail)
            for (let k = 0; k < 7; k++)
              for (let l = 0; l < 6; l++)
                rock(
                  g,
                  k % 2 ? "#ffdb47" : "#ffbf28",
                  Math.sin(l * 1.047) * 0.129,
                  k * 0.083 - 0.24,
                  Math.cos(l * 1.047) * 0.129,
                  0.077,
                  0.064,
                  0.08,
                );
          for (const side of [-1, 1])
            ball(
              g,
              leaf[1],
              side * 0.164,
              -0.188,
              0,
              0.063,
              0.29,
              0.167,
            ).rotation.z = -side * 0.31;
        }
        if (i === 5 || i === 6) {
          g.position.set(0, 0.409, 0);
          if (i === 5) {
            sculpt(
              g,
              color,
              surface(13, 48, (a, t) => {
                const r =
                  0.57 *
                  (1 + 0.073 * Math.cos(10 * a)) *
                  Math.pow(Math.max(0, Math.sin(t * Math.PI)), 0.706);
                return [
                  r * Math.sin(a),
                  -0.419 * Math.cos(Math.PI * t) +
                    0.035 * Math.sin(t * 2 * Math.PI),
                  r * Math.cos(a),
                ];
              }),
            );
            line(g, "#6a832a", 0.062, [
              [0, 0.335, 0],
              [0.015, 0.519, 0],
              [0.115, 0.6, 0],
            ]);
            foliage(g, 0.08, 0.54, 0, 1.47, 0.17, 0.115, 1.52);
          } else {
            ball(g, color, 0, 0, 0, 0.562, 0.454, 0.525);
            for (let j = 0; j < 10; j++) {
              const a = j * 0.628,
                points = [];
              for (let k = 0; k < 11; k++) {
                const b = k * 0.286 + 0.141,
                  f = a + 0.038 * Math.sin(k * 2);
                points.push([
                  Math.sin(f) * 0.551 * Math.sin(b),
                  0.444 * Math.cos(b),
                  Math.cos(f) * 0.517 * Math.sin(b),
                ]);
              }
              line(g, "#28723d", 0.038, points, 10);
            }
          }
        }
        if (i === 7) {
          g.position.multiplyScalar(1.42);
          g.position.y += 0.567;
          for (const d of [-1, 1])
            ball(g, color, d * 0.067, 0, 0, 0.148, 0.201, 0.181);
          foliage(g, 0, 0.203, 0, 1.7, 0.117, 0.061, 1.06);
        }
        if (stage === 2) g.scale.setScalar(0.59);
      }
    }
  }
  bake(green, !detail);
  bake(fruit, !detail);
  return root;
}
const cache = new Map(),
  finishes = new Map();
export function plant(p, stage, detail) {
  const key = [p.i, stage, detail].join();
  if (!cache.has(key)) cache.set(key, model(p.i, stage, detail));
  const root = cache.get(key).clone(),
    f = root.children[1].children[0];
  if (f) {
    const id = [p.metal, !!p.wet, !!p.moon].join();
    if (!finishes.has(id))
      finishes.set(
        id,
        new T.MeshPhongMaterial({
          color: 0xffffff,
          vertexColors: true,
          emissive: p.moon ? 0x325ca2 : 0x000000,
          specular: p.metal ? 0x9caabe : p.wet ? 0xd4faff : 0x402b22,
          shininess: p.wet ? 52 : p.metal ? 18 : 26,
        }),
      );
    f.material = finishes.get(id);
    if (p.metal && !f.material.userData.brushed) {
      f.material.userData.brushed = true;
      const gold = p.metal === "Vàng";
      f.material.customProgramCacheKey = () => (gold ? "gilt" : "silver");
      f.material.onBeforeCompile = (shader) => {
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
        vec3 base=diffuseColor.rgb;
        float greens=smoothstep(.03,.21,base.g-max(base.r,base.b));
        float rim=pow(1.-abs(normal.z),2.);
        float gleam=pow(max(0.,cos(5.1*normal.y+1.56*normal.x-.91)),7.);
        float silver=(.14+.39*rim+.245*gleam)*(1.-.91*greens);
        vec3 filterColor=${gold ? "vec3(1.,.53,.071)" : "vec3(.69,.82,.96)"};
        outgoingLight=mix(outgoingLight,filterColor*(.39+.31*normal.y+.25*gleam),silver);
        #include <opaque_fragment>`,
        );
      };
    }
  }
  return root;
}
