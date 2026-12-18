import { T, group, scene, bake } from "./shapes.js";
import { grain } from "./materials.js";
import { surface, sculpt, sweep } from "./sculpt.js";

// Paint a small spray of petals once and share it across all flowering trees.
function sprayMap(pendant, random) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = pendant ? 512 : 256;
  const ctx = c.getContext("2d");
  function ellipse(x, y, w, h, angle, color, alpha) {
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < (pendant ? 113 : 64); i++) {
    const a = i * 2.4,
      u = random(),
      radius = 101 * Math.sqrt(u);
    const x = pendant
      ? 128 + (random() - 0.5) * 194 * (1 - u)
      : 128 + radius * Math.cos(a);
    const y = pendant ? 30 + u * 451 : 128 + radius * Math.sin(a);
    const shade = Math.floor(145 + random() * 106);
    const tone = "rgb(" + shade + "," + shade + "," + shade + ")";
    if (pendant) {
      const r = (1 - u * 0.64) * (12 + random() * 17);
      ellipse(x, y, r * 0.75, r * 1.3, (x - 128) * -0.009, tone, 0.93);
      ellipse(
        x - r * 0.19,
        y - r * 0.41,
        r * 0.45,
        r * 0.58,
        0.32,
        "white",
        0.61,
      );
    } else if (i % 3) {
      ellipse(x, y, 9 + random() * 9, 23, a, tone, 0.63 + random() * 0.37);
    } else {
      const r = 6 + random() * 6;
      for (let j = 0; j < 5; j++) {
        const f = j * 1.257;
        ellipse(
          x + r * Math.cos(f),
          y + r * Math.sin(f),
          r,
          r * 0.783,
          f,
          "white",
          0.92,
        );
      }
      ellipse(x, y, r * 0.51, r * 0.51, 0, "#ffd17d", 0.96);
    }
  }
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}
export function grove(rnd) {
  const bark = group(scene),
    cards = [[], []],
    clusters = [];
  function tree(x, z, size, type) {
    const o = group(bark, x, 0, z);
    o.scale.setScalar(size);
    const phase = rnd() * 6.28;
    const spine = [
      [0, -0.1, 0, 0.428],
      [-0.039, 0.36, 0.042, 0.291],
      [0.081, 1, 0.024, 0.219],
      [0.037, 1.57, -0.071, 0.191],
      [-0.215, 2.22, 0.053, 0.132],
      [-0.496, 3.18, 0, 0.046],
    ];
    sweep(o, "#875036", spine, 22, 13);
    for (let j = 0; j < 10; j++) {
      const a = j * 0.628;
      sweep(
        o,
        j % 2 ? "#a66b41" : "#663723",
        spine.map(([x, y, z, r], k) => [
          x + 0.989 * r * Math.cos(a + 0.181 * k),
          y,
          z + 0.989 * r * Math.sin(a + 0.181 * k),
          k === 5 ? 0 : 0.015,
        ]),
        16,
        4,
      );
    }
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4 + phase,
        c = Math.cos(a),
        s = Math.sin(a);
      sweep(
        o,
        "#805032",
        [
          [0, 0.47, 0, 0.158],
          [0.263 * c, 0.106, 0.26 * s, 0.114],
          [0.617 * c, -0.009, 0.56 * s, 0.026],
        ],
        6,
        7,
      );
      sweep(
        o,
        "#83472b",
        [
          [0.052, 1.26 + i * 0.094, 0, 0.139],
          [0.68 * c, 2.05 + 0.18 * Math.sin(a), 0.56 * s, 0.105],
          [1.32 * c, 2.41, 0.97 * s, 0.066],
          [1.82 * c, 3.16, 1.37 * s, 0.018],
        ],
        10,
        8,
      );
      sweep(
        o,
        "#8d5034",
        [
          [0.68 * c, 2.05 + 0.18 * Math.sin(a), 0.56 * s, 0.077],
          [0.81 * c - 0.42 * s, 2.53, 0.77 * s + 0.41 * c, 0.051],
          [0.85 * c - 0.75 * s, 3.19, 0.89 * s + 0.67 * c, 0.013],
        ],
        8,
        7,
      );
    }
    function crown(a, v) {
      const f = v * Math.PI,
        r =
          Math.sin(f) *
          (1 +
            0.099 * Math.sin(5 * a + phase) +
            0.065 * Math.sin(9 * a - 3 * f) +
            0.047 * Math.cos(15 * a + 5 * f));
      return [
        2.36 * r * Math.sin(a),
        3.52 -
          1.318 * Math.cos(f) +
          r * (0.224 * Math.cos(4 * a) + 0.124 * Math.sin(11 * a + phase)),
        1.992 * r * Math.cos(a),
      ];
    }
    const core = surface(20, 64, crown);
    const palette = type
      ? ["#543065", "#8e51a9", "#b778d7", "#d5a7fa", "#f6dcff"]
      : ["#a04661", "#db6388", "#ff91aa", "#ffc3d0", "#fff3e9"];
    const m = sculpt(scene, palette[1], core);
    m.position.set(x, 0, z);
    m.scale.setScalar(size);
    m.layers.enable(1);
    for (let k = 0; k < 5; k++) {
      const a = k * 1.257 + phase;
      sweep(
        o,
        "#865537",
        [
          [0.13 * Math.cos(a), 0.61, 0.13 * Math.sin(a), 0.12],
          [0.26 * Math.cos(a), 0.147, 0.26 * Math.sin(a), 0.137],
          [0.57 * Math.cos(a), 0.06, 0.57 * Math.sin(a), 0.075],
          [0.81 * Math.cos(a + 0.16), -0.02, 0.81 * Math.sin(a + 0.16), 0.014],
        ],
        9,
        6,
      );
    }
    clusters.push(m);
    for (let j = 0; j < 575; j++) {
      const v = 0.105 + 0.799 * rnd(),
        a = j * 2.399;
      const [u, h, w] = crown(a, v);
      const scale = size * (0.53 + 0.48 * rnd());
      cards[0].push([
        x + size * u * 1.017,
        size * (h + rnd() * 0.227 - 0.093),
        z + size * w * 1.017,
        scale,
        scale * 0.946,
        palette[Math.min(4, Math.floor(v * 3.12 + rnd() * 1.86))],
        rnd() * 6.283,
      ]);
    }
    if (type)
      for (let j = 0; j < 106; j++) {
        const a = j * 2.399,
          r = 0.45 + rnd() * 0.511;
        const length = 0.97 + rnd() * 1.19;
        cards[1].push([
          x + size * r * 2.21 * Math.sin(a),
          size * (3.19 - length * 0.421),
          z + size * r * 1.86 * Math.cos(a),
          size * (0.31 + rnd() * 0.361),
          length * size,
          palette[1 + (j % 3)],
          (rnd() - 0.5) * 0.3,
        ]);
      }
  }
  function finish() {
    const trunk = bake(bark);
    trunk.material = grain(
      new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.89 }),
      2,
    );
    trunk.layers.enable(1);
    const wind = { value: 0 };
    const leaves = cards.map((list, i) => {
      const map = sprayMap(i, rnd);
      const curved = new T.PlaneGeometry(1, 1, 3, 3),
        p = curved.attributes.position;
      for (let k = 0; k < p.count; k++) {
        const x = p.getX(k),
          y = p.getY(k);
        p.setZ(
          k,
          0.125 -
            0.36 * x * x -
            0.185 * y * y +
            0.029 * Math.sin(y * 8 + x * 3),
        );
      }
      curved.computeVertexNormals();
      const material = new T.MeshLambertMaterial({
        map,
        transparent: true,
        alphaTest: 0.27,
        side: T.DoubleSide,
        depthWrite: true,
      });
      material.forceSinglePass = true;
      material.onBeforeCompile = (shader) => {
        shader.uniforms.wind = wind;
        shader.vertexShader =
          "uniform float wind;\n" +
          shader.vertexShader.replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
        float phase=wind*1.72+instanceMatrix[3].x*1.5+instanceMatrix[3].z;
        transformed.z+=.051*cos(phase+position.y*3.2)*(.6-position.y);
        transformed.x+=(.055*sin(phase)+.024*sin(phase*2.34))*(.68-position.y);
        `,
          );
      };
      const mesh = new T.InstancedMesh(curved, material, list.length),
        tmp = new T.Object3D();
      // Interleave trees so reducing the instance count thins every crown.
      for (let k = list.length - 1; k > 0; k--) {
        const j = Math.floor(rnd() * (k + 1));
        [list[j], list[k]] = [list[k], list[j]];
      }
      list.forEach(([x, y, z, w, h, color, a], k) => {
        tmp.position.set(x, y, z);
        tmp.scale.set(w, h, 1);
        tmp.rotation.set(
          i ? -0.08 : -0.34 - rnd() * 0.39,
          (rnd() - 0.5) * 1.22,
          a,
        );
        tmp.updateMatrix();
        mesh.setMatrixAt(k, tmp.matrix);
        mesh.setColorAt(k, new T.Color(color));
      });
      scene.add(mesh);
      mesh.layers.enable(1);
      mesh.receiveShadow = true;
      mesh.renderOrder = 1 + i;
      return mesh;
    });
    clusters.forEach((m) => (m.material = m.material.clone()));
    const originals = leaves.map((m) => m.instanceColor.array.slice()),
      bases = clusters.map((m) => m.material.color.clone());
    const shade = new T.Color(),
      other = new T.Color();
    let prev = -1;
    return (low, t, season) => {
      if (season !== prev) {
        prev = season;
        const palette = [
          null,
          ["#327746", "#c5e853", "#218369", "#9cdc64"],
          ["#b52b28", "#ff9943", "#d56217", "#ffe766"],
          ["#617e9d", "#ffffff", "#5b80a0", "#e8faff"],
        ][season];
        clusters.forEach((m, j) => {
          m.material.color.copy(bases[j]);
          if (palette) m.material.color.set(palette[j % 2 ? 2 : 0]);
        });
        for (const [i, m] of leaves.entries()) {
          for (let k = 0; k < originals[i].length / 3; k++) {
            shade.fromArray(originals[i], k * 3);
            if (palette) {
              const p = shade.b > shade.r ? 2 : 0;
              const a = Math.min(
                1,
                (shade.r + shade.g + shade.b) * 0.38 + (k % 11) * 0.025,
              );
              shade.set(palette[p]).lerp(other.set(palette[p + 1]), a);
            }
            m.setColorAt(k, shade);
          }
          m.instanceColor.needsUpdate = true;
        }
      }
      wind.value = t;
      for (const m of leaves)
        m.count = Math.ceil(m.instanceMatrix.count * (low ? 0.73 : 1));
    };
  }
  return { tree, finish };
}
