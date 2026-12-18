import { meadow } from "./meadow.js";
import { atelier } from "./atelier.js";
import { ground, places } from "./trails.js";
import { countryside } from "./countryside.js";
import { festivals } from "./festivals.js";
import { neighbors } from "./neighbors.js";
import { calendar } from "./homestead.js";
import { studio } from "./studio.js";
import { companion } from "./pate.js";
import { valley } from "./valley.js";
import { decorate, paintShop } from "./decor.js";
import { orbit, lens } from "./camera.js";
import { life } from "./life.js";
import { atmosphere, contacts } from "./atmosphere.js";
import { T, scene, group, ball, batch } from "./shapes.js";
import { actors } from "./actors.js";
import { village, rnd } from "./village.js";
import { garden } from "./garden.js";
export function world(canvas, s, select, save, notify, meet) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  const camera = new T.PerspectiveCamera(50, 1, 0.12, 104),
    ray = new T.Raycaster(),
    pointer = new T.Vector2();
  const sun = new T.DirectionalLight(0xffefce, 2),
    ambient = new T.HemisphereLight(0xfff9ed, 0xffdaee, 1.9);
  scene.add(sun, sun.target, ambient);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -14,
    right: 14,
    top: 14,
    bottom: -14,
    near: 0.5,
    far: 60,
  });
  sun.shadow.radius = 2.27;
  sun.shadow.normalBias = 0.019;
  sun.shadow.bias = -0.0005;
  const size = innerWidth < 800 ? 768 : 1536;
  sun.shadow.mapSize.set(size, size);
  renderer.shadowMap.type = T.PCFShadowMap;
  scene.background = new T.Color();
  scene.fog = new T.Fog(0xffffff, 16, 54);
  const cast = actors(),
    dress = atelier(cast, notify),
    { girl, pet, move, gesture, celebrate } = cast,
    {
      lawn,
      house,
      land,
      paving,
      railFront,
      jets,
      lights,
      flora,
      bulbs,
      extras,
      animateWater,
      quality,
    } = village(),
    { ring, field, tiles, update, burst } = garden(s);
  const folks = neighbors(),
    festival = festivals(lawn, flora);
  const valleyFrame = valley(girl, cast.arms);
  const pal = companion(s, cast, save, notify, setView);
  const nightSun = new T.Color(0x9abaff),
    nightAir = new T.Color(0x7898ee),
    nightGround = new T.Color(0x6652a3),
    nightSky = new T.Color(0x0c1639),
    nightHorizon = new T.Color(0x263564);
  girl.traverse((m) => m.layers.enable(1));
  pet.traverse((m) => m.layers.enable(1));
  const air = atmosphere();
  const fill = new T.DirectionalLight(0xffdfbd, 0.33);
  fill.position.set(0, 5, 8);
  scene.add(fill);
  for (const obj of [sun, ambient, fill]) obj.layers.enable(2);
  const petals = group(scene);
  for (let i = 0; i < 165; i++)
    ball(
      petals,
      i % 2 ? "#ffb3cc" : "#ffddde",
      rnd() * 29 - 14,
      1 + rnd() * 6,
      rnd() * 18 - 13,
      0.048,
      0.019,
      0.036,
    ).rotation.z = i * 1.484;
  batch(petals);
  const breeze = { value: 0 };
  for (const m of petals.children) {
    m.castShadow = false;
    m.frustumCulled = false;
    m.material = m.material.clone();
    m.material.onBeforeCompile = (shader) => {
      shader.uniforms.breeze = breeze;
      shader.vertexShader =
        "uniform float breeze;\n" +
        shader.vertexShader.replace(
          "#include <project_vertex>",
          `
       vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
       float seed=instanceMatrix[3].x;
       // Wrap the centre once per petal. Wrapping vertices separately stretches
       // triangles across the entire garden when they straddle the ground.
       float centerY=instanceMatrix[3].y;
       float height=mod(centerY-breeze*(.57+.13*sin(seed)),7.);
       mvPosition.y+=height-centerY;
       mvPosition.x+=.58*sin(seed+breeze*1.4)+.42*cos(breeze*.6);
       mvPosition.z+=.32*sin(breeze*1.6+seed);
       mvPosition=modelViewMatrix*mvPosition;
       gl_Position=projectionMatrix*mvPosition;`,
        );
    };
  }
  const rainGeo = new T.BufferGeometry(),
    drops = [],
    bugsGeo = new T.BufferGeometry(),
    bugs = [];
  for (let i = 0; i < 2360; i++) {
    const x = rnd() * 29 - 14.5,
      y = rnd() * 13,
      z = rnd() * 26 - 16;
    drops.push(x, y, z, x + 0.061, y + 0.39, z);
    if (i < 230) bugs.push(x, y * 0.27 + 0.31, z);
  }
  rainGeo.setAttribute("position", new T.Float32BufferAttribute(drops, 3));
  bugsGeo.setAttribute("position", new T.Float32BufferAttribute(bugs, 3));
  const rain = new T.LineSegments(
    rainGeo,
    new T.LineBasicMaterial({
      color: 0xdeefff,
      transparent: true,
      opacity: 0.51,
    }),
  );
  const flies = new T.Points(
    bugsGeo,
    new T.PointsMaterial({
      color: 0xffef74,
      size: 0.267,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  scene.add(rain, flies);
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d"),
    gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "white");
  gradient.addColorStop(0.39, "rgba(255,255,255,.65)");
  gradient.addColorStop(0.76, "rgba(255,255,255,.117)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const shade = new T.CanvasTexture(c);
  for (const group of [flora, paving, extras])
    group.traverse((o) => o.layers.enable(3));
  const trails = countryside(shade);
  const grasses = meadow();
  const fire = document.createElement("canvas");
  fire.width = fire.height = 64;
  const pen = fire.getContext("2d"),
    grad = pen.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, a] of [
    [0, 1],
    [0.17, 0.99],
    [0.22, 0.55],
    [0.44, 0.18],
    [1, 0],
  ])
    grad.addColorStop(at, "rgba(255,254,144," + a + ")");
  pen.fillStyle = grad;
  pen.fillRect(0, 0, 64, 64);
  flies.material.map = new T.CanvasTexture(fire);
  const wildlife = life(shade);
  const pools = contacts(bulbs, shade);
  const stars = new T.BufferGeometry(),
    starPts = [];
  for (let i = 0; i < 450; i++)
    starPts.push(rnd() * 90 - 45, 8 + rnd() * 27, -52);
  stars.setAttribute("position", new T.Float32BufferAttribute(starPts, 3));
  const glitter = new T.Points(
    stars,
    new T.PointsMaterial({
      map: shade,
      size: 0.22,
      transparent: true,
      fog: false,
      depthWrite: false,
    }),
  );
  scene.add(glitter);
  const halo = new T.SpriteMaterial({
    map: shade,
    color: 0xffba4b,
    blending: T.AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });
  for (const bulb of bulbs) {
    const sprite = new T.Sprite(halo);
    sprite.position.copy(bulb.position);
    sprite.position.z += 0.39;
    sprite.scale.setScalar(2.45);
    if (bulb.parent === house) house.add(sprite);
    else scene.add(sprite);
  }
  function shadow(g) {
    const m = new T.Mesh(
      new T.CircleGeometry(1, 24),
      new T.MeshBasicMaterial({
        color: 0x301324,
        transparent: true,
        opacity: 0.79,
        map: shade,
        depthWrite: false,
      }),
    );
    m.rotation.x = -Math.PI / 2;
    m.scale.set(g === girl ? 0.68 : 0.51, g === girl ? 0.5 : 0.37, 1);
    g.add(m);
    m.position.y = 0.087;
    for (const side of [-1, 1]) {
      const foot = m.clone();
      foot.scale.set(0.295, 0.294, 1);
      foot.position.set(side * 0.171, 0.086, g === girl ? 0.058 : 0.189);
      g.add(foot);
    }
  }
  shadow(girl);
  shadow(pet);
  const soft = new T.MeshBasicMaterial({
    color: 0x451720,
    transparent: true,
    opacity: 0.67,
    map: shade,
    depthWrite: false,
  });
  const base = new T.PlaneGeometry(1, 1);
  for (const tile of tiles) {
    const m = (tile.shade = new T.Mesh(base, soft));
    m.rotation.x = -Math.PI / 2;
    m.position.set(tile.x, 0.256, tile.z);
    m.scale.set(1.5, 1.14, 1);
    field.add(m);
  }
  const keys = new Set(),
    stick = { x: 0, z: 0 },
    offset = new T.Vector3();
  let view = 0,
    heading = 0;
  let target = 8,
    preset = s.pref.quality,
    slow = preset === 0,
    fps = 0,
    frames = 0,
    last = performance.now(),
    sample = last,
    bad = 0;
  function resize() {
    const w = innerWidth,
      h = innerHeight;
    const level = slow ? 0 : preset;
    const limit = [1060, 1450, 1920, 2560][level];
    renderer.setPixelRatio(
      Math.min(
        Math.max(devicePixelRatio, level === 3 ? 1.45 : 1),
        [1, 1.6, 2, 2.4][level],
        limit / Math.max(w, h),
      ),
    );
    const map = [
      512,
      size,
      2048,
      Math.min(renderer.capabilities.maxTextureSize, 3072),
    ][level];
    if (sun.shadow.mapSize.x !== map) {
      sun.shadow.map?.dispose();
      sun.shadow.map = null;
      sun.shadow.mapSize.set(map, map);
    }
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 59 : 50;
    camera.updateProjectionMatrix();
    const factor = Math.max(0.92, Math.min(2.26, 0.93 / camera.aspect));
    offset.set(0, 6.73 * factor, 9.35 * factor);
    girl.scale.setScalar(Math.max(1, factor * 0.64));
    pet.scale.copy(girl.scale);
  }
  resize();
  window.addEventListener("resize", resize);
  const focus = girl.position.clone();
  const editor = decorate(
    s,
    renderer,
    camera,
    shade,
    paintShop(land, paving, railFront, house),
    save,
  );
  const control = orbit(canvas, camera, editor, () => view, pal),
    optics = studio(camera),
    draw = lens(renderer, camera, optics);
  let portrait = false,
    focusDepth = 10;
  function aim(e) {
    pointer.set(
      (e.clientX / innerWidth) * 2 - 1,
      1 - (e.clientY / innerHeight) * 2,
    );
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(
      tiles.map((o) => o.hit),
      false,
    )[0];
    if (hit) target = hit.object.userData.id;
    return !!hit;
  }
  canvas.onpointermove = (e) => {
    if (!editor.active && !view && !e.buttons && e.pointerType === "mouse")
      canvas.style.cursor = aim(e) ? "pointer" : "default";
  };
  const benchHit = new T.Mesh(new T.BoxGeometry(2, 1.18, 0.74));
  benchHit.position.set(-3.61, 0.59, -4.36);
  benchHit.updateMatrixWorld();
  let saved, seatStart;
  canvas.onclick = (e) => {
    if (control.suppress) return;
    if (view === 10) {
      pal.touch("pet");
      return;
    }
    if (view) {
      if (portrait) {
        optics.focus.x = e.clientX / innerWidth;
        optics.focus.y = 1 - e.clientY / innerHeight;
      }
      return;
    }
    pointer.set(
      (e.clientX * 2) / innerWidth - 1,
      1 - (e.clientY * 2) / innerHeight,
    );
    ray.setFromCamera(pointer, camera);
    if (
      ray
        .intersectObject(cast.bunny)
        .some((h) => h.object.visible && h.object.parent.visible)
    ) {
      pal.open();
      return;
    }
    const who = folks.hit(ray);
    if (who >= 0) return meet(who);
    const tile = aim(e);
    if (ray.intersectObject(benchHit).length) {
      setView(3);
      document.body.classList.add("photo");
    } else if (tile) select(target);
  };
  window.addEventListener("keydown", (e) => {
    if (!document.querySelector("dialog[open]")) keys.add(e.key.toLowerCase());
  });
  window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
  window.addEventListener("blur", () => keys.clear());
  const key = (a, b) => Number(keys.has(a) || keys.has(b));
  const rgb = (a, b, f) => new T.Color(a).lerp(new T.Color(b), f);
  function render(now, c, paused) {
    const { season } = calendar(s);
    const ms = performance.now(),
      dt = Math.min(0.07, (ms - last) / 1000),
      t = ms / 1000;
    last = ms;
    if (preset !== s.pref.quality) {
      preset = s.pref.quality;
      slow = preset === 0;
      bad = 0;
      frames = 0;
      sample = ms;
      resize();
    }
    frames++;
    if (ms - sample > 1500) {
      fps = Math.round((frames * 1000) / (ms - sample));
      sample = ms;
      frames = 0;
      bad = fps < 25 && !document.hidden ? bad + 1 : 0;
      if (bad >= 2 && !slow) {
        slow = true;
        resize();
      }
    }
    let dx = stick.x + key("d", "arrowright") - key("a", "arrowleft"),
      dz = stick.z + key("s", "arrowdown") - key("w", "arrowup");
    const mag = Math.max(1, Math.hypot(dx, dz));
    const dark =
      1 -
      T.MathUtils.smoothstep(Math.min(c.hour - 4.7, 19.34 - c.hour), 0, 1.94);
    const gold = Math.max(
      0,
      1 - Math.min(Math.abs(c.hour - 6.12), Math.abs(c.hour - 18.08)) / 1.84,
    );
    if (paused || view || editor.active) {
      keys.clear();
      dx = dz = 0;
    }
    if (view === 10 || view === 12) {
      girl.scale.setScalar(1);
      pet.scale.setScalar(1);
    }
    if (view === 3) {
      girl.position.set(-4.09, 0.22, -4.15);
      pet.position.set(-3.12, 0, -4.27);
      girl.scale.setScalar(1);
      pet.scale.setScalar(1);
    }
    if (view === 4) {
      girl.position.set(-8.41, 0, 2.92);
      pet.position.set(-7.48, 0, 3.1);
      pet.rotation.y = -0.04;
      girl.scale.setScalar(1);
      pet.scale.setScalar(1);
    }
    const ca = Math.cos(control.angle),
      sa = Math.sin(control.angle);
    move(
      (dx * ca + dz * sa) / mag,
      (dz * ca - dx * sa) / mag,
      dt,
      t,
      dark,
      view === 3 ? t - seatStart : -1,
      c.weather !== 1 && c.hour >= 5 && c.hour < 19,
      view === 4,
      view ? +document.querySelector("#pose").value : 0,
    );
    if (dx || dz) {
      target = tiles
        .map(({ x, z }) => Math.hypot(girl.position.x - x, girl.position.z - z))
        .reduce((best, d, k, a) => (d < a[best] ? k : best), 0);
    }
    if (view !== 3)
      for (const o of [girl, pet]) {
        const { x, z } = o.position;
        o.position.y = ground(x, z);
      }
    pal.update(t, dt, view, dx || dz);
    focus.lerp(girl.position, 1 - Math.exp(-dt * 6));
    focus.y = 0;
    camera.position.copy(focus).add(offset);
    camera.lookAt(
      focus.x,
      innerWidth < innerHeight ? 1.13 : innerHeight < 480 ? 0.3 : 1.4,
      focus.z - 2.62,
    );
    if (view === 1) {
      camera.position.set(0.15, 2.57, 1.15);
      camera.lookAt(0, 2.54, -8.9);
    } else if (view === 2) {
      const pivot = girl.position.clone().lerp(pet.position, 0.36);
      const scale =
        (c.weather === 1 && season !== 3 ? 1.21 : 1) *
        girl.scale.x *
        Math.max(1, 0.91 / camera.aspect);
      camera.position
        .copy(pivot)
        .add(new T.Vector3(0.15, 1.7, 3.57).multiplyScalar(scale));
      camera.lookAt(pivot.x, pivot.y + 1.158 * girl.scale.x, pivot.z);
    }
    if (view === 3) {
      const d = Math.max(1, 0.83 / camera.aspect);
      camera.position.set(-3.52 - 0.64 * d, 1.41 + 0.59 * d, -4.22 + 3.22 * d);
      camera.lookAt(-3.52, 1.31, -4.22);
      camera.near = Math.min(2.67, 3.38 * d - 1.65);
      camera.updateProjectionMatrix();
    }
    if (view === 4) {
      const d = Math.max(1, 0.87 / camera.aspect);
      camera.position.set(-7.85 - 0.14 * d, 1.14 + 0.34 * d, 3.07 + 3.43 * d);
      camera.lookAt(-7.85, 1.13, 3.07);
      camera.near = Math.min(1.88, 3.4 * d - 2.1);
      camera.updateProjectionMatrix();
    }
    const front = Math.max(1, 0.81 / camera.aspect);
    if (view === 10 || view === 12) {
      const d = front * (innerWidth < innerHeight ? 0.85 : 1);
      camera.position.set(
        view === 12 ? -0.49 : 0.09,
        1.49 + 0.422 * d,
        2.79 + 3.44 * d,
      );
      camera.lookAt(
        view === 12 ? -0.49 : 0.056,
        view === 12 ? 1.13 : innerWidth < innerHeight ? 0.81 : 1.044,
        2.9,
      );
    }
    if (view === 8) {
      camera.position.set(8.29, 3.82 * front, 22.21);
      camera.lookAt(1.68, 0.75, 16.54);
    }
    if (view === 9) {
      camera.position.set(12.1, 2.96 * front, 6.65);
      camera.lookAt(14.49, 3.62, -3.92);
    }
    if (view === 11) {
      camera.position.set(-12.2, 2.03 * front, 7.75);
      camera.lookAt(-13, 1.64, -3.65);
    }
    if (view === 13) {
      camera.position.set(-15.31, 2.08 * front, 4.31);
      camera.lookAt(-17.28, 1.12, -2.83);
    }
    if (view === 14) {
      camera.position.set(-6.19, 2.42 * front, 31.75);
      camera.lookAt(-7.24, 1.68, 23.53);
    }
    const groupDist = Math.max(
      3.78,
      4.13 / (camera.aspect * Math.tan((camera.fov * Math.PI) / 360)),
    );
    if (view === 16) {
      camera.position.set(0, 1.85, -1.78 + groupDist);
      camera.lookAt(0, 1.13, -1.78);
    }
    if (view === 17) {
      camera.position.set(-4.5, 3.64, -7.81 + 7.2 * front);
      camera.lookAt(-6.45, 2.98, -8.2);
    }
    if (view === 15) {
      camera.position.set(3.95, 2.91 * front, 31.46);
      camera.lookAt(6.62, 1.37, 24.76);
    }
    const yardDistance =
      7.35 * Math.min(1.69, Math.max(1, 0.77 / camera.aspect));
    if (view === 6 || view === 7) {
      const x = view === 6 ? -4.25 : 4.25;
      camera.position.set(
        x,
        1.18 + yardDistance * 0.36,
        6.41 + yardDistance * 0.933,
      );
      camera.lookAt(x, 1.18, 6.41);
    }
    if (
      view !== 17 &&
      camera.near !== 0.12 &&
      !editor.active &&
      view !== 3 &&
      view !== 4
    ) {
      camera.near = 0.12;
      camera.updateProjectionMatrix();
    }
    editor.frame(t, dark);
    if (!editor.active) {
      const distance =
        view === 16
          ? groupDist
          : view === 17
            ? 7.5 * front
            : view === 10 || view === 12
              ? 3.4 * front
              : view >= 8
                ? 10 * front
                : view >= 6
                  ? yardDistance
                  : view === 1
                    ? 10
                    : view === 2
                      ? 3.57 * girl.scale.x * Math.max(1, 0.91 / camera.aspect)
                      : view === 3
                        ? 3.34 * Math.max(1, 0.83 / camera.aspect)
                        : view === 4
                          ? 3.46 * Math.max(1, 0.87 / camera.aspect)
                          : offset.length() + 1.55;
      focusDepth = control.apply(
        distance,
        girl,
        view && optics.spin ? dt * 0.18 : 0,
      );
    }
    if (view === 2 || view === 5) {
      if (+document.querySelector("#pose").value > 0) {
        girl.rotation.y = Math.atan2(
          camera.position.x - girl.position.x,
          camera.position.z - girl.position.z,
        );
        pet.rotation.y = Math.atan2(
          camera.position.x - pet.position.x,
          camera.position.z - pet.position.z,
        );
      } else girl.rotation.y = view === 2 ? 0 : heading;
    }
    if (view === 17) {
      const target = new T.Vector3(-6.45, 2.98, -8.2);
      camera.near = Math.max(0.12, camera.position.distanceTo(target) - 2.57);
      camera.updateProjectionMatrix();
    }
    camera.layers.set(editor.painting || view === 17 ? 2 : 0);
    if (view === 17) camera.layers.enable(3);
    house.visible =
      editor.active ||
      view === 1 ||
      camera.position.z > -6 ||
      Math.abs(camera.position.x + 6.45) > 6;
    camera.updateMatrixWorld();
    const angle = ((c.hour - 6) * Math.PI) / 12;
    sun.position.set(
      focus.x - 13 * Math.cos(angle),
      5.5 + 12 * Math.max(0, Math.sin(angle)),
      focus.z + 5,
    );
    sun.target.position.copy(focus);
    renderer.shadowMap.enabled = !!s.pref.shadow && !slow;
    const wet = c.weather === 1 && season !== 3,
      mist = c.weather === 2;
    sun.intensity = (wet ? 0.63 : mist ? 1.19 : 2.23) * (1 - 0.805 * dark);
    sun.color
      .copy(rgb(0xffefda, 0xff872e, gold))
      .lerp(nightSun, dark * (1 - gold));
    ambient.intensity = (wet ? 1.72 : 1.74) - 1.267 * dark;
    ambient.color
      .copy(rgb(wet ? 0xcbe6ff : 0xfffdf9, 0xffcaa8, gold))
      .lerp(nightAir, dark);
    ambient.groundColor
      .copy(rgb(0xffddd4, 0xc18496, gold))
      .lerp(nightGround, dark);
    const horizon = rgb(
      wet ? 0x9ba9b8 : mist ? 0xfff0d8 : 0xbbe3f6,
      0xffbb63,
      gold,
    ).lerp(nightHorizon, dark * (1 - gold));
    const upper = rgb(wet ? 0x617389 : 0x5dbdec, 0xf1758e, gold).lerp(
      nightSky,
      dark * (1 - gold),
    );
    const rainbow = wildlife(
      t,
      wet,
      dark,
      slow,
      cast,
      view,
      dx || dz,
      season === 3,
    );
    if (season === 3) {
      upper.lerp(new T.Color("#9bc1de"), 0.48 * (1 - dark));
      horizon.lerp(new T.Color("#ecf8ff"), 0.62 * (1 - dark));
    }
    if (season === 1) upper.lerp(new T.Color("#269bfa"), 0.36 * (1 - dark));
    air(camera, t, upper, horizon, dark, gold, wet || mist, rainbow);
    pools(dark, gold);
    scene.fog.color.copy(horizon);
    scene.fog.near =
      (mist ? 5 : wet ? 10 : 13) + Math.max(0, offset.length() - 11) * 0.81;
    scene.fog.far = scene.fog.near + (mist ? 14 : wet ? 25 : 31);
    halo.opacity = view >= 3 ? 0 : 0.027 + 0.422 * dark + 0.13 * gold;
    lights.color.copy(rgb(0xffcd7d, 0xffcc6e, dark));
    fill.intensity =
      (view >= 2 ? 0.64 * dark : 0) + 0.19 + 0.39 * gold + 0.032 * dark;
    fill.color.copy(rgb(0xffddb9, 0x97bfff, dark * (1 - gold)));
    glitter.material.opacity = dark * (1 - gold);
    glitter.visible = !wet && !mist && dark > 0.1;
    rain.visible = wet;
    flies.visible = dark > 0.08;
    if (flies.visible) {
      flies.material.opacity = dark * 0.95;
      const pos = bugsGeo.attributes.position;
      for (let j = 0; j < bugs.length; j += 3) {
        pos.setXYZ(
          j / 3,
          bugs[j] + Math.sin(j + t * 0.76) * 0.76,
          bugs[j + 1] + 0.43 * Math.cos(t * 1.31 + j),
          bugs[j + 2] + 0.35 * Math.sin(t + j),
        );
      }
      pos.needsUpdate = true;
    }
    petals.visible = season === 0 && !wet && !slow;
    breeze.value = t;

    extras.visible = !!s.pref.detail && !slow;
    quality(!extras.visible, t, season);
    folks.update(t, c.hour, view, editor.active);
    festival(season, t, dark, slow, focus, view);
    if (wet) {
      rain.position.set(focus.x, 0, focus.z);
      const attr = rainGeo.attributes.position;
      for (let j = 1; j < drops.length; j += 6) {
        const y = (drops[j] + 13 - ((t * 9) % 13)) % 13;
        attr.array[j] = y;
        attr.array[j + 3] = y + 0.481;
      }
      attr.needsUpdate = true;
    }
    trails(girl.position.x, girl.position.z, view, slow);
    grasses(camera, t, season, !extras.visible);
    valleyFrame(t, dark, wet, view, slow);
    animateWater(t, wet, dark, renderer, camera, slow);
    jets.rotation.y = 0.017 * Math.sin(t * 3);
    jets.scale.y = 1 + 0.019 * Math.sin(t * 4);

    update(t, now, c.weather, target, slow);
    field.visible = view !== 3 && view !== 16;
    railFront.visible = view !== 3 && view !== 16;
    girl.visible = pet.visible =
      view === 10 || view === 12 || (view !== 1 && view < 6);
    ring.visible = !view && !editor.active;
    dress(s.pref.characters, slow, view, camera, preset);
    draw(portrait && !!view, focusDepth, !slow && preset === 3, gold, mist, t);
  }
  function screen(k) {
    const { x, z } = tiles[k],
      v = new T.Vector3(x, 1, z).project(camera);
    return [((v.x + 1) * innerWidth) / 2, ((1 - v.y) * innerHeight) / 2];
  }
  function setView(i) {
    if (view >= 3 && saved) {
      cast.bunny.scale.setScalar(1);
      camera.near = 0.12;
      camera.updateProjectionMatrix();
      girl.position.copy(saved.g);
      pet.position.copy(saved.p);
      pet.rotation.y = saved.y;
      focus.copy(girl.position);
      resize();
      saved = null;
    }
    if (i === 3 || i === 4 || i === 10 || i === 12) {
      saved = {
        g: girl.position.clone(),
        p: pet.position.clone(),
        y: pet.rotation.y,
      };
      seatStart = performance.now() / 1000;
    }
    if (i !== 5 || view) control.reset();
    optics.focus.x = -1;
    if (!i) {
      portrait = false;
      optics.reset();
    }
    document.querySelector("#angle").value = i || 5;
    document.querySelector("#pose").value = 0;
    document.querySelector("#pose").hidden = [
      1, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
    ].includes(i);
    if (!view) heading = girl.rotation.y;
    view = i;
    girl.rotation.y =
      view === 2 ? 0 : view === 3 ? -0.22 : view === 4 ? 0.26 : heading;
  }
  return {
    get here() {
      return girl.position;
    },
    travel(i) {
      const [, x, z] = places[i];
      control.reset();
      stick.x = stick.z = 0;
      keys.clear();
      girl.position.set(x, ground(x, z), z);
      girl.rotation.y = 0;
      const px = x + (i === 5 ? 0.65 : 1),
        pz = z + 0.49;
      pet.position.set(px, ground(px, pz), pz);
      pet.rotation.y = 0;
      focus.set(x, 0, z);
    },
    pal,
    editor,
    control,
    setView,
    blur(on) {
      portrait = on;
      optics.focus.x = -1;
    },
    capture() {
      return new Promise((resolve) => {
        ring.visible = false;
        const original = renderer.getPixelRatio(),
          boost = Math.min(
            2,
            Math.max(
              original,
              (slow ? 1280 : 2304) / Math.max(innerWidth, innerHeight),
            ),
          );
        try {
          if (boost > original) renderer.setPixelRatio(boost);
          dress(s.pref.characters, slow, view, camera, preset);
          draw(portrait, focusDepth, !slow && preset === 3, gold, mist, t);
          optics.export(canvas, resolve);
        } finally {
          if (boost > original) renderer.setPixelRatio(original);
        }
      });
    },
    render,
    stick,
    celebrate,
    burst(k, kind) {
      gesture(kind);
      burst(k, kind);
    },
    screen,
    get proximity() {
      return view === 1 || view === 3
        ? 1
        : Math.max(
            0,
            1 - Math.hypot(girl.position.x, girl.position.z + 7.6) / 11,
          );
    },
    get target() {
      return target;
    },
    get stats() {
      return { fps, slow, draw: renderer.info.render.calls };
    },
  };
}
