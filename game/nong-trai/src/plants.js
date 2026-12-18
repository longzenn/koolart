import { surface, sculpt } from "./sculpt.js";
import { T, group, ball, tube, bake, line, rock } from "./shapes.js";
const leaf = ["#489747", "#89bf3c", "#5fad31", "#358347"];
const bladeMesh = surface(12, 10, (a, t) => {
  const u = t * 2 - 1,
    w = Math.pow(Math.max(0.00001, 1 - u * u), 0.68) * (1 + 0.19 * u),
    x = w * Math.sin(a);
  const ridge = 0.22 * Math.exp(-32 * x * x),
    vein = 0.06 * Math.sin(25 * u - 5 * Math.abs(x));
  return [
    x * (1 + 0.057 * Math.sin(27 * u)),
    u,
    w * (0.26 * Math.cos(a) + ridge + vein) + 0.84 * u * u - 0.61 * x * x,
  ];
});
const veins = bladeMesh.attributes.position;
for (let k = 0; k < veins.count; k++) {
  const x = veins.getX(k),
    y = veins.getY(k);
  const f =
    0.79 +
    0.09 * Math.sin(25 * y - 5 * Math.abs(x)) +
    0.33 * Math.exp(-93 * x * x) +
    0.12 * y;
  veins.setZ(k, veins.getZ(k) + 0.13 * f);
}
bladeMesh.computeVertexNormals();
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
      foliage(
        green,
        0,
        0.296,
        0,
        j * Math.PI + 1.25,
        0.161 + i * 0.006,
        0.064 + (i % 4) * 0.013,
        0.93 + 0.06 * i,
      );
    foliage(green, 0, 0.311, 0, i * 0.78, 0.094, 0.044, 0.29);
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
      if (i !== 0 && i !== 4)
        for (let k = -1; k <= 1; k++) {
          const bud = group(green, k * 0.228, h + 0.025, 0.178 - 0.04 * k * k);
          for (let n = 0; n < 5; n++) {
            const a = n * 1.257;
            ball(
              bud,
              [2, 5, 6].includes(i)
                ? "#ffcf38"
                : i === 7
                  ? "#ff91aa"
                  : "#fff7e4",
              0.056 * Math.sin(a),
              0.056 * Math.cos(a),
              0,
              0.036,
              0.058,
              0.025,
            ).rotation.z = -a;
          }
          ball(bud, "#e99016", 0, 0, 0.026, 0.031);
        }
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
            surface(18, 24, (a, t) => {
              const r =
                0.19 *
                (1 +
                  0.021 * Math.sin(17 * a + 4 * t) +
                  0.013 * Math.sin(43 * t)) *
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
            surface(18, 24, (a, t) => {
              const r =
                0.163 *
                Math.pow(Math.max(0.000001, Math.sin(t * Math.PI)), 0.52) *
                (0.46 + 0.992 * t);
              return [Math.sin(a) * r, 0.349 * t - 0.166, Math.cos(a) * r];
            }),
          );
          for (let k = 0; k < (detail ? 24 : 13); k++) {
            const u = 0.22 + (0.6 * (k + 0.5)) / (detail ? 24 : 13),
              angle = k * 2.39996;
            const r =
              0.163 * Math.sin(u * Math.PI) ** 0.52 * (0.46 + 0.992 * u);
            ball(
              g,
              "#ffe598",
              Math.sin(angle) * r,
              0.349 * u - 0.166,
              Math.cos(angle) * r,
              0.009,
              0.014,
              0.009,
            );
          }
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
            sculpt(
              g,
              color,
              surface(15, 26, (a, t) => {
                const r =
                  0.227 *
                  Math.sin(Math.PI * t) ** 0.86 *
                  (1 + 0.034 * Math.cos(6 * a));
                return [
                  r * Math.sin(a),
                  -0.201 * Math.cos(Math.PI * t) - 0.035 * t ** 22,
                  r * Math.cos(a),
                ];
              }),
            );
            cap(g, 0.195);
          } else {
            ball(g, color, 0, 0, 0, 0.136);
            ball(g, "#383276", 0, 0.13, 0, 0.044, 0.013, 0.044);
            for (let u = 0; u < 5; u++)
              rock(
                g,
                "#807bcc",
                0.039 * Math.sin(1.257 * u),
                0.138,
                0.039 * Math.cos(1.257 * u),
                0.016,
                0.017,
                0.023,
              );
          }
        }
        if (i === 4) {
          g.position.set((j - 0.5) * 0.475, 0.815 + j * 0.18, 0.098);
          g.rotation.z = j ? -0.417 : 0.417;
          ball(g, color, 0, 0, 0, 0.158, 0.379, 0.158);
          for (let k = 0; k < 8; k++)
            for (let l = 0; l < 8; l++)
              ball(
                g,
                k % 2 ? "#ffdb47" : "#ffbf28",
                Math.sin(l * 0.7854 + k * 0.053) *
                  (0.129 - 0.004 * (k - 3) ** 2),
                k * 0.083 - 0.24,
                Math.cos(l * 0.7854 + k * 0.053) *
                  (0.129 - 0.004 * (k - 3) ** 2),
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
              surface(24, 70, (a, t) => {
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
            const curl = [];
            for (let t = 0; t <= 28; t++)
              curl.push([
                0.11 + 0.009 * t,
                0.6 - 0.005 * t + 0.04 * Math.sin(t * 0.62),
                0.043 * Math.cos(t * 0.62),
              ]);
            line(g, "#527939", 0.013, curl, 26);
            foliage(g, 0.08, 0.54, 0, 1.47, 0.17, 0.115, 1.52);
          } else {
            sculpt(
              g,
              color,
              surface(24, 48, (a, t) => [
                0.562 * Math.sin(a) * Math.sin(t * Math.PI),
                -0.454 * Math.cos(t * Math.PI),
                0.525 * Math.cos(a) * Math.sin(t * Math.PI),
              ]),
            );
            line(g, "#52823f", 0.031, [
              [0, 0.421, 0],
              [0, 0.541, 0],
              [0.08, 0.56, 0.05],
              [0.13, 0.5, 0.036],
              [0.077, 0.49, 0.062],
            ]);
            for (let j = 0; j < 10; j++) {
              const a = j * 0.628,
                points = [];
              for (let k = 0; k < 17; k++) {
                const b = k * 0.18 + 0.131,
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
            ball(
              g,
              d < 0 && stage === 3 ? "#fc7d67" : color,
              d * 0.054,
              0,
              0,
              0.163,
              0.206,
              0.184,
            );
          line(
            g,
            "#76462e",
            0.017,
            [
              [0, 0.162, 0],
              [0, 0.23, 0],
              [0.026, 0.268, -0.024],
            ],
            4,
          );
          foliage(g, 0, 0.203, 0, 1.7, 0.117, 0.061, 1.06);
        }
        if (stage === 2) g.scale.setScalar(0.59);
      }
    }
  }
  bake(green, !detail);
  const body = bake(fruit, false);
  if (body) {
    const a = body.geometry.attributes.color,
      p = body.geometry.attributes.position;
    for (let k = 0; k < a.count; k++) {
      const v =
        0.92 +
        0.066 * Math.sin(p.getX(k) * 87 + Math.sin(p.getY(k) * 106) * 2) +
        0.07 * p.getY(k);
      a.setXYZ(k, a.getX(k) * v, a.getY(k) * v, a.getZ(k) * v);
    }
  }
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
