import { T, scene, group, ball, bake } from "./shapes.js";
const { sin, cos, PI } = Math;
function insect(bee, color) {
  const root = group(scene),
    body = group(root),
    wings = [];
  ball(body, "#542f2a", 0, 0, 0, 0.032, 0.034, 0.11);
  if (bee) {
    ball(body, "#ffb329", 0, 0, -0.018, 0.077, 0.072, 0.104);
    for (const z of [-0.058, 0.01])
      ball(body, "#422839", 0, 0, z, 0.078, 0.073, 0.023);
    ball(body, "#472a20", 0, 0, 0.075, 0.061);
  }
  for (const side of [-1, 1]) {
    const wing = group(root);
    wings.push(wing);
    if (bee) ball(wing, "#dcfaff", side * 0.08, 0.049, 0, 0.09, 0.014, 0.052);
    else {
      for (const [x, z, r] of [
        [0.118, 0.054, 0.126],
        [0.089, -0.086, 0.085],
      ]) {
        ball(wing, "#642948", side * x, 0, z, r, 0.013, r * 0.82);
        ball(wing, color, side * x, 0, z, r * 0.89, 0.017, r * 0.69);
        ball(wing, "#fff9cd", side * x * 1.36, 0, z, 0.023, 0.02, 0.022);
      }
      ball(
        body,
        "#623638",
        side * 0.025,
        0.025,
        0.108,
        0.009,
        0.009,
        0.051,
      ).rotation.y = side * 0.44;
    }
    bake(wing);
  }
  bake(body);
  return { root, wings, bee };
}
function sparrow() {
  const g = group(scene),
    head = group(g, 0, 0.222, 0.053),
    body = group(g);
  ball(body, "#a76339", 0, 0.14, 0, 0.16, 0.139, 0.202);
  ball(body, "#ffe6b6", 0, 0.133, 0.069, 0.15, 0.13, 0.154);
  ball(body, "#65321d", 0, 0.138, -0.211, 0.083, 0.035, 0.186).rotation.x =
    0.35;
  ball(head, "#ffda9f", 0, 0.045, 0, 0.14, 0.135, 0.151);
  ball(head, "#944e30", 0, 0.101, -0.012, 0.144, 0.099, 0.148);
  ball(head, "#ec852c", 0, 0.024, 0.15, 0.047, 0.034, 0.058);
  for (const i of [-1, 1]) {
    ball(head, "#402321", i * 0.084, 0.051, 0.113, 0.023);
    ball(head, "#fff6d5", i * 0.082, 0.059, 0.132, 0.007);
    ball(body, "#f08b37", i * 0.061, 0.013, 0, 0.025, 0.025, 0.076);
    ball(
      body,
      "#834120",
      i * 0.133,
      0.16,
      -0.046,
      0.052,
      0.089,
      0.17,
    ).rotation.x = 0.23;
  }
  bake(head);
  bake(body);
  return { g, head };
}
export function life(shade) {
  const flock = ["#ff9e28", "#66dfff", "#ff82ae", "#fff279", null, null].map(
    (c) => insect(!c, c),
  );
  const birds = [sparrow(), sparrow(), sparrow()];
  const smoke = Array.from({ length: 8 }, () => {
    const puff = new T.Sprite(
      new T.SpriteMaterial({
        map: shade,
        transparent: true,
        depthWrite: false,
        color: 0xfff5ea,
      }),
    );
    scene.add(puff);
    return puff;
  });
  const track = Array.from({ length: 12 }, () => {
    const m = new T.Mesh(
      new T.CircleGeometry(1, 12),
      new T.MeshBasicMaterial({
        transparent: true,
        depthWrite: false,
        color: 0x473023,
      }),
    );
    m.scale.set(0.092, 0.157, 1);
    m.rotation.x = -PI / 2;
    scene.add(m);
    m.visible = false;
    return m;
  });
  const last = new T.Vector3();
  let foot = 0,
    wasWet = false,
    dried = -100;
  return function animate(t, wet, dark, low, cast, view, moving, winter) {
    const { girl, pet, idle } = cast;
    if (wasWet && !wet) dried = t;
    wasWet = wet;
    flock.forEach(({ root, wings, bee }, i) => {
      root.visible =
        view !== 16 && !winter && !wet && dark < 0.64 && (!low || i % 2 === 0);
      if (!root.visible) return;
      const a = t * (bee ? 1.55 : 0.74) + i * 2.3;
      let x = (i % 2 ? -1 : 1) * (3.68 + 1.94 * cos(a)),
        y = (bee ? 0.62 : 1.17) + 0.24 * sin(3 * a),
        z = 3.38 + 0.51 * sin(a * 2);
      if (i === 0) {
        x = pet.position.x + 0.63 + 0.58 * cos(a * 2);
        z = pet.position.z + 0.4 * sin(a * 2);
        y = 1.65 + 0.25 * sin(2 * a);
        if (idle >= 4 && idle < 12) {
          x = pet.position.x + 0.68 - 0.57 * cos(3 * idle);
          y = 1.57 + 0.22 * sin(6 * idle);
        }
      }
      if (view === 3 && i === 0) {
        x = -2.92 + 0.48 * sin(a);
        z = -4.6;
        y = 2.17 + 0.4 * sin(a * 2);
      }
      if (i === 2) {
        x = -2.43 + 0.61 * sin(a);
        z = -4.41 + 0.17 * cos(a);
        y = 1.76 + 0.38 * sin(2 * a);
      }
      if (i === 3) {
        x = -4 + 1.55 * sin(a);
        z = -0.45 + 0.95 * cos(a);
        y = 1.72 + 0.35 * cos(a * 2);
      }
      root.position.set(x, y, z);
      root.rotation.set(0.35 + 0.3 * sin(a), a, 0.32 * sin(a * 2));
      wings[0].rotation.z = -0.56 - 0.71 * sin(t * (bee ? 51 : 25) + i);
      wings[1].rotation.z = -wings[0].rotation.z;
    });
    birds.forEach(({ g, head }, i) => {
      g.visible =
        !(view === 3 && i === 0) && !wet && dark < 0.75 && (!low || i < 2);
      const side = i === 1 ? 1 : -1,
        j = Math.floor((t + 3 * i) / 7) % 2;
      const p = Math.min(1, ((t + 3 * i) % 7) * 2.9);
      const u = j ? 1 - p : p;
      g.position.set(
        i === 2 ? 6.59 : side * (1.93 + i * 2.3 + 0.64 * u),
        0.775 + 0.296 * sin(PI * p),
        i === 2 ? 1.72 + u : -2.83,
      );
      g.rotation.y = side * -0.68 + sin(t * 0.7 + i) * 0.35;
      head.rotation.y = 0.75 * sin(t * 3 + i);
      head.rotation.x = 0.83 * Math.max(0, cos(t * 3 + i)) ** 12;
    });
    smoke.forEach((m, i) => {
      const u = (t * 0.18 + i / 8) % 1;
      m.position.set(
        -4.59 + u * (0.8 + 0.35 * sin(t)),
        6.84 + u * 2.91,
        -11.64,
      );
      m.material.opacity = 0.33 * (1 - u) * (1 - dark * 0.68);
      m.scale.setScalar(0.56 + u * 1.85);
    });
    if (
      moving &&
      !view &&
      (wet || t - dried < 14) &&
      last.distanceTo(girl.position) > 0.44
    ) {
      last.copy(girl.position);
      const m = track[foot++ % track.length],
        a = girl.rotation.y,
        s = foot % 2 ? 0.16 : -0.16;
      m.position.set(
        last.x + s * cos(a),
        last.y ? last.y + 0.012 : 0.083,
        last.z - s * sin(a),
      );
      m.rotation.order = "YXZ";
      m.rotation.y = a;
      m.userData.at = t;
    }
    for (const m of track) {
      const age = t - (m.userData.at ?? -30);
      m.visible = age < 3.8;
      if (m.visible) m.material.opacity = 0.47 * (1 - age / 3.8);
    }
    return !wet
      ? Math.min(1, (t - dried) / 2, Math.max(0, (54 - t + dried) / 7)) *
          (1 - dark)
      : 0;
  };
}
