import { grain } from "./materials.js";
import { T, scene, group, box, rock, batch, ball } from "./shapes.js";
import { plant } from "./plants.js";
import { rnd } from "./village.js";
export function garden(s) {
  const field = group(scene),
    base = group(field),
    tiles = [];
  for (let k = 0; k < 18; k++) {
    const x = (k < 9 ? -3.79 : 3.79) + ((k % 3) - 1) * 1.68,
      z = (Math.floor((k % 9) / 3) - 1) * 1.68;
    const dirt = box(field, "#945032", x, 0.109, z, 1.613, 0.238, 1.613);
    dirt.material = grain(new T.MeshPhongMaterial({ shininess: 12 }), 1);
    const hit = box(field, "#774433", x, 0.55, z, 1.66, 0.82, 1.66);
    hit.visible = false;
    hit.userData.id = k;
    for (let j = 0; j < 17; j++)
      rock(
        base,
        j % 2 ? "#71381e" : "#b87144",
        x + rnd() * 1.44 - 0.72,
        0.224,
        z + rnd() * 1.43 - 0.715,
        0.065,
        0.032,
        0.055,
      );
    for (let j = -1; j <= 1; j++)
      ball(
        base,
        "#743d2d",
        x,
        0.224,
        z + j * (0.379 + rnd() * 0.099),
        0.45 + rnd() * 0.21,
        0.012,
        0.035 + rnd() * 0.042,
      ).rotation.y = (rnd() - 0.5) * 0.17;
    tiles.push({
      x,
      z,
      dirt,
      hit,
      size: 0.874 + rnd() * 0.197,
      yaw: (rnd() - 0.5) * 1.19,
      tone: rnd() - 0.5,
    });
  }
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      box(base, "#bb763b", i * 3.79, 0.122, j * 2.56, 5.29, 0.27, 0.122);
      box(base, "#e3a259", i * 3.79 + j * 2.56, 0.122, 0, 0.129, 0.28, 5.17);
    }
  batch(base);
  const ring = new T.Mesh(
    new T.RingGeometry(0.69, 0.746, 48),
    new T.MeshBasicMaterial({ color: 0x84ff91, side: T.DoubleSide }),
  );
  field.add(ring);
  ring.rotation.x = -1.571;
  const halo = new T.Mesh(
    new T.RingGeometry(0.63, 0.783, 56),
    new T.MeshBasicMaterial({
      color: 0x85ffab,
      transparent: true,
      opacity: 0.21,
      depthWrite: false,
    }),
  );
  ring.add(halo);
  const sparkle = new T.OctahedronGeometry(1),
    drop = new T.SphereGeometry(1, 7, 5);
  const particles = new T.InstancedMesh(
    sparkle,
    new T.MeshBasicMaterial(),
    240,
  );
  const beads = new T.InstancedMesh(
    drop,
    new T.MeshPhongMaterial({
      color: 0xa4ebff,
      specular: 0xffffff,
      shininess: 28,
    }),
    90,
  );
  field.add(particles, beads);
  for (const m of [particles, beads]) m.frustumCulled = false;
  const dummy = new T.Object3D(),
    color = new T.Color();
  function add(m, x, y, z, a, b, c, tint, spin = 0) {
    if (m.count >= m.instanceMatrix.count) return;
    dummy.position.set(x, y, z);
    dummy.scale.set(a, b, c);
    dummy.rotation.set(0, spin, spin);
    dummy.updateMatrix();
    m.setMatrixAt(m.count, dummy.matrix);
    m.setColorAt(m.count++, color.set(tint));
  }
  const bursts = [];
  function burst(k, kind) {
    bursts.push({ time: performance.now() / 1000, tile: tiles[k], kind });
    if (bursts.length > 5) bursts.shift();
  }
  function update(t, now, weather, target, slow) {
    particles.count = beads.count = 0;
    for (const [k, tile] of tiles.entries()) {
      const { x, z, dirt } = tile,
        p = s.plots[k];
      tile.shade.visible = !!p;
      tile.hit.scale.y =
        p?.i === 7 ? 1.28 : p?.end <= now ? 0.77 : p ? 0.4 : 0.045;
      tile.hit.position.y = 0.24 + tile.hit.scale.y / 2;
      const wet = weather === 1 || p?.wet;
      dirt.material.color
        .set(wet ? "#49312b" : "#88462d")
        .offsetHSL(tile.tone * 0.022, 0, tile.tone * 0.052);
      dirt.material.specular.set(wet ? "#9d9da4" : "#170b08");
      if (k === target) {
        ring.position.set(x, 0.274, z);
        ring.scale.setScalar(0.985 + 0.027 * Math.sin(t * 3));
      }
      if (!p) {
        if (tile.obj) field.remove(tile.obj);
        tile.obj = null;
        continue;
      }
      const f = Math.min(1, (now - p.start) / (p.end - p.start)),
        stage = f < 0.18 ? 0 : f < 0.48 ? 1 : f < 1 ? 2 : 3;
      const detail = !!s.pref.detail && !slow;
      const key = [stage, detail, p.i, ...p.tags].join();
      if (!tile.obj || key !== tile.key) {
        if (tile.obj) field.remove(tile.obj);
        tile.obj = plant(p, stage, detail);
        tile.key = key;
        tile.obj.rotation.y = tile.yaw;
        const foliage = tile.obj.children[0].children[0];
        if (foliage) {
          tile.leafMaterial ??= foliage.material.clone();
          tile.leafMaterial.color.setHSL(
            0.214 + tile.tone * 0.113,
            0.417,
            0.878 + tile.tone * 0.114,
          );
          foliage.material = tile.leafMaterial;
        }
        field.add(tile.obj);
        tile.obj.position.set(x, 0.24, z);
      }
      const o = tile.obj;
      o.scale.setScalar(
        stage === 0
          ? 0.72 + f
          : stage === 1
            ? 0.46 + f * 0.79
            : stage === 2
              ? 0.72 + f * 0.25
              : 1,
      );
      o.scale.multiplyScalar(tile.size);
      o.rotation.z = 0.026 * Math.sin(t * 2.21 + k);
      const h = (p.i === 7 ? 1.71 : p.i === 4 ? 1.42 : 1.01) * o.scale.x;
      if (p.shine || p.metal)
        for (let j = 0; j < (p.shine ? 5 : 2); j++) {
          const a = t * (p.shine ? 1.5 : 0.64) + j * 2.4 + k,
            u = x + Math.sin(a) * 0.51,
            v = 0.3 + h * (0.61 + 0.44 * Math.cos(a * 2)),
            w = z + 0.49 * Math.cos(a),
            size = 0.068 + 0.054 * Math.sin(t * 6 + j);
          for (let l = 0; l < 2; l++)
            add(
              particles,
              u,
              v,
              w,
              0.021,
              size,
              0.021,
              p.metal === "Bạc" ? 0xe4faff : 0xffed94,
              (l * Math.PI) / 2,
            );
        }
      if (p.moon)
        for (let j = 0; j < 4; j++)
          add(
            particles,
            x + 0.56 * Math.sin(t + j * 1.57),
            0.48 + 0.134 * Math.sin(2 * t + j),
            z + 0.56 * Math.cos(t + j * 1.57),
            0.032,
            0.046,
            0.032,
            0x9ddaff,
          );
      if (p.wet)
        for (let j = 0; j < 3; j++)
          add(
            beads,
            x + 0.29 * Math.sin(k + j * 3),
            0.29 + (0.3 + 0.11 * j) * h,
            z + 0.315 + 0.04 * Math.cos(k + j),
            0.034,
            0.05,
            0.035,
            0xe6ffff,
          );
    }
    while (bursts.length && t - bursts[0].time > 0.81) bursts.shift();
    for (const { time, tile, kind } of bursts) {
      const u = (t - time) / 0.81;
      for (let j = 0; j < 14; j++) {
        const leaf = kind === "pick" || j % 4 === 1,
          a = j * 2.4,
          r = (0.12 + 0.78 * u) * (1 + (j % 3) * 0.19),
          y = 0.25 + u * (1 - u) * (leaf ? 5 : 2.6);
        add(
          kind === "water" ? beads : particles,
          tile.x + Math.cos(a) * r,
          y,
          tile.z + Math.sin(a) * r,
          0.045 * (1 - u),
          (0.15 - u * 0.15) * (leaf ? 1 : 0.47),
          0.04,
          kind === "water" ? 0xb3e8ff : leaf ? 0x96cb43 : 0x864425,
          a + t * 6,
        );
      }
    }
    for (const m of [particles, beads])
      if (m.count) {
        m.instanceMatrix.needsUpdate = true;
        m.instanceColor.needsUpdate = true;
      }
  }
  return { ring, field, tiles, update, burst };
}
