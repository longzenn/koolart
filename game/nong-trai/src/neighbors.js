import { T, scene, group } from "./shapes.js";
import { assets } from "./materials.js";
import { people, schedule } from "./homestead.js";
import { surface } from "./sculpt.js";
const head = surface(28, 42, (a, t) => {
  const v = -Math.cos(t * Math.PI),
    r = Math.sin(t * Math.PI);
  return [
    0.463 * r * Math.sin(a) * (1 + 0.055 * Math.exp(-((v + 0.32) ** 2) / 0.08)),
    v * 0.422,
    0.064 + 0.416 * r * Math.cos(a),
  ];
});
const { position, uv } = head.attributes;
for (let i = 0; i < position.count; i++)
  uv.setXY(
    i,
    position.getZ(i) < 0 ? 0.01 : 0.5 + position.getX(i),
    0.5 + position.getY(i),
  );
function portrait(i) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d"),
    tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  const mat = new T.MeshLambertMaterial({ map: tex });
  function oval(x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  function ink(d, w, c = "#512536") {
    ctx.lineCap = "round";
    ctx.lineWidth = w;
    ctx.strokeStyle = c;
    ctx.stroke(new Path2D(d));
  }
  let state = -1;
  function paint(s) {
    if (state === s) return;
    state = s;
    const skin = ctx.createRadialGradient(252, 230, 85, 256, 248, 238);
    skin.addColorStop(0, i === 1 ? "#ffc98d" : "#ffe5c8");
    skin.addColorStop(1, i === 1 ? "#d78357" : "#ffb89e");
    ctx.fillStyle = skin;
    ctx.fillRect(0, 0, 512, 512);
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.translate(256, 247);
      ctx.scale(dir, 1);
      const blush = ctx.createRadialGradient(132, 50, 2, 132, 50, 56);
      blush.addColorStop(0, "#ff6a82bc");
      blush.addColorStop(1, "#fa626500");
      oval(132, 50, 58, 38, blush);
      for (let j = 0; j < 3; j++)
        oval(117 + j * 11, 45 + (j % 2) * 7, 2, 2.5, "#c76855");
      ink(
        i === 1 ? "M60 -37 Q89 -57 115 -42" : "M60 -50 Q86 -65 111 -49",
        i === 1 ? 11 : 6,
        i === 0 ? "#a78476" : people[i][7],
      );
      ctx.translate(89, 2);
      if (s === 1 || s === 2)
        ink(s === 1 ? "M-26 0Q0 13 26 0" : "M-26 6Q0 -26 26 6", 8);
      else {
        const r = [24, 23, 29, 25, 34][i];
        oval(0, 0, r + 3, r * 1.21, "#fffaf1");
        oval(-3, 0, r, r * 1.22, "#48222b");
        oval(
          -3,
          4,
          r * 0.83,
          r * 0.94,
          ["#ab6c39", "#99502d", "#548866", "#4b78ad", "#ae4e28"][i],
        );
        oval(-3, -4, r * 0.64, r * 0.86, "#3b1920");
        oval(-dir * 10, -12, 8, 9, "#fff");
        oval(dir * 8, 11, 4, 4, "#fff3ce");
        if (i % 2 === 0) ink("M-24 -16 Q-3 -40 23 -23 Q29 -20 35 -29", 6);
      }
      ctx.restore();
    }
    oval(256, 280, 7, 4, "#ea9f82");
    ctx.save();
    ctx.translate(256, i === 1 ? 326 : 309);
    if (s === 2) {
      oval(0, 5, 24, 16, "#80373b");
      oval(0, 12, 15, 7, "#ff98a4");
    } else ink("M-24 0 Q0 26 24 0", 6, "#883f37");
    ctx.restore();
    tex.needsUpdate = true;
  }
  paint(0);
  return { mat, paint };
}
const tailoring = new T.MeshPhongMaterial({
  vertexColors: true,
  shininess: 19,
  specular: 0x241818,
});
function character(i) {
  const g = group(scene),
    o = group(g),
    feet = [],
    arms = [],
    face = portrait(i);
  function part(key, parent, x, y) {
    const m = assets.villagers.getObjectByName("V" + i + key);
    m.material = tailoring;
    m.castShadow = m.receiveShadow = true;
    m.position.set(x, y, 0);
    parent.add(m);
    return m;
  }
  part("Body", o, 0, 0);
  const smile = new T.Mesh(head, face.mat);
  smile.position.y = 1.323;
  o.add(smile);
  for (const side of [-1, 1]) {
    const suffix = side < 0 ? "L" : "R";
    feet.push(part("Foot" + suffix, g, 0.132 * side, 0.409));
    arms.push(part("Arm" + suffix, o, 0.265 * side, 0.916));
  }
  const shadow = new T.Mesh(
    new T.CircleGeometry(0.44, 32),
    new T.MeshBasicMaterial({
      color: 0x512923,
      transparent: true,
      opacity: 0.21,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.022;
  g.add(shadow);
  g.scale.setScalar([0.94, 1.12, 1, 0.99, 0.81][i]);
  return { g, o, feet, arms, paint: face.paint };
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
      cast.forEach(({ g, o, feet, arms, paint }, i) => {
        const photo = view === 16;
        const shift = photo ? 0 : schedule(i, hour);
        g.visible =
          !editing && view !== 17 && shift !== 2 && ![3, 4].includes(view);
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
        if (photo) {
          const col = [0, -2, 1, 2, -1][i];
          g.position.set(col * 1.26, 0.069, -1.78 - 0.08 * col * col);
          g.rotation.y = -0.115 * col;
        }
        const wave = photo || (!walk && Math.sin(u * 0.87) > 0.91);
        const smiling = wave && Math.sin(2 * t + i) > 0.32;
        paint(smiling ? 2 : Math.sin(2.3 * t + i * 2) > 0.991 ? 1 : 0);
        arms.forEach((arm, j) => {
          const hi = wave && j === i % 2;
          arm.rotation.z =
            (j ? 1 : -1) *
            (hi
              ? 1.37 + 0.19 * Math.sin(5 * t + i)
              : 0.085 + 0.05 * Math.sin(u * 4));
          arm.rotation.x = hi
            ? -0.46
            : walk
              ? -0.53 * Math.sin(t * 6 + j * Math.PI)
              : -0.18;
        });
        feet.forEach(
          (leg, j) =>
            (leg.rotation.x = walk ? 0.56 * Math.sin(t * 6 + j * Math.PI) : 0),
        );
      });
    },
  };
}
