import { blocked } from "./trails.js";
import { expressions } from "./face.js";
import { T, scene } from "./shapes.js";
import { assets, cloth } from "./materials.js";
export function actors() {
  const rig = assets.friends;
  scene.add(rig);
  const nodes = new Map();
  rig.traverse((o) => {
    if (o.name) nodes.set(o.name, o);
  });
  const get = (n) => nodes.get(n);
  const [girl, pet, head, body, bunny, cheeks, bunEyes, tips] = [
    "girl",
    "pet",
    "head",
    "body",
    "bunny",
    "cheeks",
    "bunEyes",

    "tips",
  ].map(get);
  const feet = [get("foot0"), get("foot1")],
    ears = [get("ear0"), get("ear1")];
  const arms = [0, 1].map((i) => ({
    shoulder: get("shoulder" + i),
    elbow: get("elbow" + i),
    wrist: get("wrist" + i),
  }));
  rig.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = o.receiveShadow = true;
      cloth(o);
    }
  });
  for (const key of ["cap", "bow2", "bag", "coat", "shock", "joy"])
    get(key).visible = false;
  const smile = expressions(cheeks.children[0]);
  let swing = 0;
  const glow = new T.PointLight(0xffe4aa, 0, 2.8);
  pet.add(glow);
  glow.position.set(0, 0.86, 1.03);
  let action = "",
    elapsed = 2;
  let cheer = 0,
    stride = 0,
    phase = 0,
    hop = 0;
  function turn(o, target, dt) {
    const a = target - o.rotation.y;
    o.rotation.y +=
      Math.atan2(Math.sin(a), Math.cos(a)) * (1 - Math.exp(-16 * dt));
  }
  let idle = 0,
    doze = 0;
  function move(dx, dz, dt, t, dark, seatTime, dry, nap, pose) {
    const sitting = seatTime >= 0;
    idle = dx || dz || elapsed < 1.2 || nap || sitting ? 0 : idle + dt;
    const cycle =
      pose === 1
        ? 5.3
        : pose === 2
          ? 21.5
          : pose === 3
            ? 27
            : pose === 6
              ? 1
              : idle % 34;
    const pulse = (start, len) =>
      Math.sin(Math.PI * T.MathUtils.clamp((cycle - start) / len, 0, 1)) ** 2;
    const wave = pose === 6;
    const adjust = pulse(4, 2.6),
      yawn = pulse(11, 3.2),
      stretch = pulse(20, 3);
    const blink = Math.max(
      yawn,
      Math.pow(Math.max(0, Math.sin(t * 1.91)), 112),
    );
    smile(
      blink,
      yawn,
      pose === 4 || cheer > 0 || (action === "pick" && elapsed < 1.1),
      pose === 5,
    );
    const walking = Math.hypot(dx, dz) > 0.05;
    if (walking) {
      turn(girl, Math.atan2(dx, dz), dt);
      const nx = girl.position.x + dx * dt * 4.8,
        nz = girl.position.z + dz * dt * 4.8;
      if (!blocked(nx, girl.position.z)) girl.position.x = nx;
      if (!blocked(girl.position.x, nz)) girl.position.z = nz;
    }
    stride += ((walking ? 1 : 0) - stride) * (1 - Math.exp(-14 * dt));
    swing += ((walking ? dx * 0.18 : 0) - swing) * (1 - Math.exp(-dt * 5));
    tips.rotation.z = swing + 0.031 * Math.sin(2.6 * t);
    tips.rotation.x = stride * (0.099 + 0.054 * Math.sin(phase));
    phase += dt * 10.4;
    body.position.y =
      0.085 * stride * Math.abs(Math.sin(phase)) + 0.01 * Math.sin(t * 3);
    body.rotation.z = 0.043 * stride * Math.sin(phase);
    head.rotation.z = 0.032 * Math.sin(t * 2);
    head.rotation.x = -0.146 + 0.028 * Math.sin(t * 2.5);
    if (wave) head.rotation.z -= 0.08;
    head.rotation.z += 0.15 * (adjust - stretch);
    head.rotation.x -= 0.14 * (stretch + yawn);
    elapsed += dt;
    const progress = Math.min(1, elapsed / (action === "water" ? 1.18 : 0.86));
    const reach = Math.sin(progress * Math.PI) ** 2;
    body.rotation.x = reach * (action === "plant" ? 0.286 : 0.103);
    feet.forEach((f, j) => {
      f.position.z = 0;
      f.rotation.x = Math.sin(phase + j * Math.PI) * stride * 0.648;
      const { shoulder, elbow, wrist } = arms[j],
        side = j ? 1 : -1;
      const lift =
        reach *
        (action === "pick" ? 1.31 : action === "water" ? 1.09 : 0.96) *
        (j || action === "pick" ? 1 : 0.45);
      shoulder.rotation.order = "ZXY";
      shoulder.rotation.z =
        side *
        (0.617 + 0.027 * Math.sin(t * 2) + 0.021 * stride + lift * 0.106);
      shoulder.rotation.x = -0.117 - 0.89 * f.rotation.x - lift;
      elbow.rotation.x = -0.26 - 0.21 * stride - lift * 0.32;
      elbow.rotation.z = -side * (0.21 + 0.13 * reach);
      wrist.rotation.x =
        0.086 +
        (action === "plant" ? 0.65 : action === "pick" ? -0.38 : 0.18) * reach;
      wrist.rotation.z = side * (action === "water" ? -0.84 * reach : 0.121);
      const tip = j ? 0 : adjust;
      shoulder.rotation.z += side * (stretch * 1.81 + tip * 1.74 - 0.38 * yawn);
      shoulder.rotation.x -= 0.43 * stretch + 0.75 * tip + yawn * 1.15;
      elbow.rotation.x -= 1.38 * tip + 1.28 * yawn;
      elbow.rotation.z -= side * (0.8 * yawn + 0.76 * tip);
      if (wave && j === 0) {
        shoulder.rotation.z = -1.52;
        shoulder.rotation.x = -0.45;
        elbow.rotation.z = -0.96 - 0.21 * Math.sin(t * 5);
        elbow.rotation.x = -0.63;
        wrist.rotation.z = -0.32 + 0.36 * Math.sin(t * 5 - 0.45);
      }
      if (sitting) {
        f.position.z = 0.224;
        f.rotation.x = -0.94 + 0.19 * Math.sin(3 * t + j * Math.PI);
        shoulder.rotation.z = 0.49 * side;
        shoulder.rotation.x = -0.32;
        elbow.rotation.x = -0.76;
      }
    });
    const v = girl.position.clone().sub(pet.position);
    v.y = 0;
    const dist = v.length(),
      running = !sitting && dist > 1.24;
    if (running) {
      turn(pet, Math.atan2(v.x, v.z), dt);
      pet.position.addScaledVector(v, Math.min(dt * 5, (dist - 1.19) / dist));
    } else if (!walking) turn(pet, 0, dt * 0.28);
    cheer = Math.max(0, cheer - dt);
    hop += ((running ? 1 : 0) - hop) * (1 - Math.exp(-dt * 10));
    const jump = cheer
      ? 0.85 * Math.abs(Math.sin(cheer * Math.PI * 2))
      : hop * 0.32 * Math.abs(Math.sin(phase));
    bunny.position.y = jump;
    bunny.scale.y =
      0.938 + 0.062 * hop + 0.022 * Math.sin(t * 3) + jump * 0.107;
    bunny.rotation.z = 0.036 * Math.sin(t * 3) + 0.14 * jump;
    ears[0].rotation.z =
      0.19 + 0.41 * Math.pow(Math.cos(t * 1.4), 12) * Math.sin(t * 18);
    ears[1].rotation.z = -0.21 + 0.12 * Math.sin(t * 5) + jump * 0.52;
    // Pivot around the centre of the plush body during a roll.
    const free = !nap && !cheer && !running && !sitting && dry;
    const roll = free ? T.MathUtils.smoothstep(cycle, 15, 16.8) : 0;
    const desired = nap
      ? 1
      : free
        ? T.MathUtils.smoothstep(cycle, 23, 25) *
          (1 - T.MathUtils.smoothstep(cycle, 31, 33))
        : 0;
    doze += (desired - doze) * (1 - Math.exp(-dt * 11));
    const sleep = nap ? 1 : doze;
    const chase = free
      ? T.MathUtils.smoothstep(cycle, 4, 6) *
        (1 - T.MathUtils.smoothstep(cycle, 10, 12))
      : 0;
    const tilt = roll * 2 * Math.PI + sleep * 1.47;
    bunny.rotation.z += tilt;
    bunny.position.x =
      0.39 * Math.sin(tilt) + chase * (0.52 - 0.53 * Math.cos(3 * cycle));
    bunny.position.y +=
      0.39 * (1 - Math.cos(tilt)) +
      chase * 0.38 * Math.abs(Math.sin(6 * cycle));
    bunny.position.z = chase * 0.34 * Math.sin(3 * cycle);
    bunEyes.scale.y =
      1 - 0.9 * Math.max(sleep, Math.pow(Math.max(0, Math.sin(t * 1.5)), 99));
    bunEyes.position.y = 0.613 * (1 - bunEyes.scale.y);
    if (sitting) {
      const hopIn = T.MathUtils.smoothstep(seatTime, 0.35, 1.15);
      pet.position.z += 0.93 * (1 - hopIn);
      pet.position.y = 0.535 * hopIn + 0.68 * Math.sin(hopIn * Math.PI);
      head.rotation.y =
        0.34 * (1 - T.MathUtils.smoothstep(seatTime, 1.5, 3)) +
        0.08 * Math.sin(t * 0.8);
      head.rotation.x = -0.06 + 0.028 * Math.sin(t * 2);
      pet.rotation.y = -0.27 + 0.1 * Math.sin(t * 1.3);
      bunny.position.y = 0;
    } else head.rotation.y = 0;
    glow.intensity = dark * (sitting ? 0.21 : 0.53);
  }
  return {
    girl,
    pet,
    get,
    arms,
    head,
    body,
    bunny,
    move,
    get idle() {
      return idle % 34;
    },
    gesture(kind) {
      action = kind;
      elapsed = 0;
    },
    celebrate: () => (cheer = 1.5),
  };
}
