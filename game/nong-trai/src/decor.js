import { T, group, scene, bake } from "./shapes.js";
import { catalog, furniture } from "./furniture.js";
const $ = (s) => document.querySelector(s);
const themes = [
  ["Hàng rào", "Gỗ mật ong", "Trắng kem", "Xanh bạc hà"],
  ["Đường đi", "Đá cuội", "Gạch đào", "Đá hoa cà"],
  ["Mái nhà", "Ngói đỏ", "Xanh hồ", "Tím mận"],
  ["Tường nhà", "Vàng kem", "Hồng phấn", "Xanh sữa"],
  ["Cửa và chớp", "Xanh lá", "Xanh biển", "Đỏ dâu"],
  ["Ban công và bồn hoa", "Gỗ", "Trắng ngà", "Xanh ngọc"],
];
const swatches = [
  ["#e5a66c", "#fff4dc", "#6eb598"],
  ["#ffdbac", "#e79975", "#c6afcf"],
  ["#c95839", "#367e88", "#84538c"],
  ["#ffdfa4", "#ffbcae", "#ade0ca"],
  ["#438c83", "#5081b9", "#c74755"],
  ["#d29455", "#ffeeca", "#3c9784"],
];
export function paintShop(land, paving, rail, house) {
  const rows = [],
    pos = new T.Matrix4(),
    rgb = new T.Color();
  for (const root of [land, paving, rail, house])
    for (const mesh of root.children) {
      if (!mesh.instanceColor) continue;
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, pos);
        mesh.getColorAt(i, rgb);
        const [x, y, z] = pos.elements.slice(12, 15),
          c = rgb.getHexString();
        let key = -1;
        if (root === paving && Math.abs(x) < 1.42 && z > -5.24) key = 1;
        if (
          root === rail ||
          ((Math.abs(z + 2.93) < 0.21 || Math.abs(Math.abs(x) - 6.59) < 0.19) &&
            y < 1.2 &&
            Math.abs(z) < 3.21 &&
            Math.abs(x) < 6.8)
        )
          key = 0;
        if (root === house && x < -3 && x > -10 && z < -7.5 && z > -14) {
          if (
            y > 3.55 &&
            [
              "913e31",
              "c95839",
              "ba4a36",
              "db6843",
              "ce5835",
              "c7633a",
              "da673e",
            ].includes(c)
          )
            key = 2;
          if (c === "ffdfa4" || c === "fff1c9") key = 3;
          if (c === "438c83" || c === "4a9482") key = 4;
          if (c === "d29455" || c === "cb8251") key = 5;
        }
        if (key >= 0) rows.push({ mesh, i, key, base: rgb.clone() });
      }
    }
  return (styles) => {
    for (const { mesh, i, key, base } of rows) {
      const n = styles[key] || 0;
      mesh.setColorAt(i, n ? rgb.set(swatches[key][n]).lerp(base, 0.14) : base);
      mesh.instanceColor.needsUpdate = true;
    }
  };
}
// Render each shop miniature once using the same models as the garden.
function thumbnails(renderer) {
  const stage = new T.Scene(),
    cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 30);
  const lamp = new T.DirectionalLight(0xffefcc, 2.25);
  lamp.position.set(3, 8, 6);
  stage.add(lamp, new T.HemisphereLight(0xfffefa, 0xffded9, 1.95));
  // Draw one atlas and perform a single GPU readback.
  const side = 112,
    cols = 7,
    w = cols * side,
    h = side * Math.ceil(catalog.length / cols);
  const target = new T.WebGLRenderTarget(w, h, {
    colorSpace: T.SRGBColorSpace,
  });
  const old = renderer.getClearColor(new T.Color()),
    alpha = renderer.getClearAlpha();
  renderer.setClearColor(0, 0);
  renderer.setRenderTarget(target);
  const cv = document.createElement("canvas");
  cv.width = cv.height = side;
  const ctx = cv.getContext("2d"),
    pixels = new Uint8Array(w * h * 4);
  renderer.clear();
  const auto = renderer.autoClear;
  renderer.autoClear = false;
  for (let id = 0; id < catalog.length; id++) {
    const item = furniture(id);
    stage.add(item);
    if (id === 10) item.getObjectByName("motion").rotation.z = 0.6;
    const bounds = new T.Box3().setFromObject(item),
      center = bounds.getCenter(new T.Vector3());
    item.position.sub(center);
    cam.position.set(3, id >= 18 ? 10 : 3.7, 8);
    cam.lookAt(0, 0, 0);
    cam.zoom = 1.61 / Math.max(...bounds.getSize(new T.Vector3()).toArray());
    cam.updateProjectionMatrix();
    target.viewport.set(
      (id % cols) * side,
      Math.floor(id / cols) * side,
      side,
      side,
    );
    renderer.setRenderTarget(target);
    renderer.render(stage, cam);
    stage.remove(item);
  }
  renderer.readRenderTargetPixels(target, 0, 0, w, h, pixels);
  renderer.autoClear = auto;
  renderer.setRenderTarget(null);
  renderer.setClearColor(old, alpha);
  target.dispose();
  return catalog.map((_, id) => {
    const img = ctx.createImageData(side, side);
    for (let i = 0; i < side; i++) {
      const offset =
        ((Math.floor(id / cols) * side + side - 1 - i) * w +
          (id % cols) * side) *
        4;
      img.data.set(pixels.subarray(offset, offset + side * 4), i * side * 4);
    }
    ctx.putImageData(img, 0, 0);
    return cv.toDataURL();
  });
}
export function decorate(s, renderer, camera, shade, paint, save) {
  const data = (s.decor ??= { placed: [], bag: {}, styles: {}, owned: {} });
  const root = group(scene),
    objects = [],
    floor = new T.Plane(new T.Vector3(0, 1, 0), 0);
  const ray = new T.Raycaster(),
    pt = new T.Vector3();
  const ring = new T.Mesh(
    new T.RingGeometry(0.91, 1, 48),
    new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0.91,
      side: T.DoubleSide,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.visible = false;
  scene.add(ring);
  const shadow = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({
      map: shade,
      color: 0x41232a,
      transparent: true,
      depthWrite: false,
      opacity: 0.71,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  const flame = new T.SpriteMaterial({
    map: shade,
    color: 0xffbb50,
    blending: T.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
  const backdrop = group(scene);
  for (let i = 0; i < 20; i++) {
    const x = -6.45 + (i - 9.5) * 1.17;
    for (const [y, z, r, c] of [
      [1.8, -16, 2.3, i % 2 ? "#53945e" : "#89b852"],
      [0.32, -9.7, 0.88, "#73a041"],
    ]) {
      const m = new T.Mesh(
        new T.SphereGeometry(r, 9, 6),
        new T.MeshLambertMaterial({ color: c }),
      );
      m.position.set(x, y + Math.sin(i * 4) * r * 0.33, z);
      backdrop.add(m);
    }
  }
  bake(backdrop);
  backdrop.children[0].layers.set(2);
  const pane = $("#workshop"),
    strip = $("#strip"),
    hint = $("#advice");
  let active = false,
    selected = null,
    index = -1,
    model,
    thumbs,
    mode = 0,
    style = null,
    dragging = false,
    hitItem = false;
  const center = new T.Vector3(2.85, 0, 5.82);
  let zoom = 1,
    lastStyle = 2;
  const cost = () =>
    index >= 0 || data.bag[selected.id] ? 0 : catalog[selected.id][1];
  function show(item) {
    const { id, x, z, a } = item,
      g = furniture(id);
    root.add(g);
    g.position.set(x, 0, z);
    g.rotation.y = a;
    const m = shadow.clone();
    m.raycast = () => {};
    m.position.y = 0.084;
    m.scale.setScalar(2.6 * catalog[id][2]);
    g.add(m);
    for (const [x, y, z, r] of g.userData.bulbs) {
      const bulb = new T.Sprite(flame);
      bulb.raycast = () => {};
      bulb.position.set(x, y, z + 0.15);
      bulb.scale.setScalar(r * 7);
      g.add(bulb);
      const pool = new T.Mesh(shadow.geometry, flamePool);
      pool.raycast = () => {};
      pool.rotation.x = -1.571;
      pool.scale.setScalar(r * 12);
      pool.position.set(x, 0.089, z);
      g.add(pool);
    }
    g.spin = g.getObjectByName("motion");
    return g;
  }
  const flamePool = new T.MeshBasicMaterial({
    map: shade,
    color: 0xffa539,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  });
  for (const item of data.placed) objects.push(show(item));
  paint(data.styles);
  function valid() {
    const { x, z, id } = selected,
      r = catalog[id][2];
    return (
      Math.abs(x) + r <= 10.9 &&
      z + r <= 11.5 &&
      z - r >= 2.84 &&
      Math.abs(x) - r >= 1.16 &&
      [
        [6.7, 4.65, 0.24],
        [8.7, 2, 0.65],
        [8, 8, 1.05],
        [-8, 8, 1.05],
      ].every(([u, v, d]) => Math.hypot(Math.abs(x) - u, z - v) >= r + d) &&
      data.placed.every(
        (o, j) =>
          index === j ||
          Math.hypot(o.x - x, o.z - z) >= (r + catalog[o.id][2]) * 0.943,
      )
    );
  }
  function status() {
    $("#cash").textContent = s.money + " xu";
    const confirm = $("#place");
    let price = 0,
      good = true;
    if (selected) {
      price = cost();
      good = valid();
      ring.visible = true;
      ring.scale.setScalar(catalog[selected.id][2]);
      ring.position.set(selected.x, 0.121, selected.z);
      ring.material.color.set(good ? 0x88f394 : 0xff5544);
      model.position.set(selected.x, 0, selected.z);
      model.rotation.y = selected.a;
      hint.textContent = good
        ? catalog[selected.id][0] + " · Chạm cỏ hoặc kéo để đặt"
        : "Hãy chọn bãi cỏ trống hai bên lối đi";
      if (data.placed.length >= 40 && index < 0) {
        good = false;
        hint.textContent = "Vườn đã có 40 món. Hãy cất bớt vào kho.";
      }
    } else if (style) {
      const [key, n] = style;
      price = n && !data.owned[key + "-" + n] ? 25 : 0;
      hint.textContent = themes[key][0] + " · " + themes[key][n + 1];
    } else
      hint.textContent =
        mode === 1
          ? "Chọn màu để xem thử"
          : "Chọn món bên dưới hoặc chạm đồ đã đặt";
    const pending = !!(selected || style);
    $("#actions").hidden = !pending;
    $("#turn").hidden = !selected;
    $("#store").hidden = index < 0;
    confirm.textContent = price
      ? "Mua · " + price + " xu"
      : style
        ? "Áp dụng"
        : "Đặt ở đây";
    if (price > s.money)
      hint.textContent = "Còn thiếu " + (price - s.money) + " xu";
    confirm.disabled = !good || price > s.money;
    return price;
  }
  function clear() {
    if (model) root.remove(model);
    if (index >= 0) objects[index].visible = true;
    if (style) paint(data.styles);
    style = selected = model = null;
    index = -1;
    ring.visible = false;
    strip.querySelector(".picked")?.classList.remove("picked");
  }
  function select(item, j = -1) {
    clear();
    index = j;
    selected = { ...item };
    model = show(item);
    if (j >= 0) objects[j].visible = false;
    strip
      .querySelector('[data-item="' + item.id + '"]')
      ?.classList.add("picked");
    status();
  }
  function list() {
    thumbs ??= thumbnails(renderer);
    pane
      .querySelectorAll("[data-tab]")
      .forEach((b) => b.classList.toggle("picked", +b.dataset.tab === mode));
    $("#sides").hidden = mode === 1;
    const scroll = strip.scrollLeft;
    strip.innerHTML =
      mode === 1
        ? themes
            .map(
              ([title, ...values], k) =>
                '<div class="tint"><b>' +
                title +
                "</b><div>" +
                values
                  .map(
                    (v, n) =>
                      '<button title="' +
                      v +
                      '" aria-label="' +
                      title +
                      " · " +
                      v +
                      '" data-tint="' +
                      k +
                      "-" +
                      n +
                      '" style="background:' +
                      swatches[k][n] +
                      '">' +
                      ((data.styles[k] || 0) === n ? "✓" : "") +
                      "</button>",
                  )
                  .join("") +
                "</div></div>",
            )
            .join("")
        : catalog
            .map(([name, price], id) => {
              const count = data.bag[id] || 0;
              if (mode === 2 && !count) return "";
              return (
                '<button data-item="' +
                id +
                '"><img src="' +
                thumbs[id] +
                '"><b>' +
                name +
                "</b><span>" +
                (count ? "Kho · " + count : price + " xu") +
                "</span></button>"
              );
            })
            .join("") || "<p>Kho trống. Chạm đồ đã đặt rồi chọn Cất kho.</p>";
    strip.scrollLeft = scroll;
    status();
  }
  function end() {
    camera.near = 0.12;
    camera.updateProjectionMatrix();
    clear();
    active = false;
    document.body.classList.remove("editing");
  }
  $("#west").onclick = () => center.set(-3.95, 0, 6);
  $("#east").onclick = () => center.set(3.95, 0, 6);
  pane.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.tab != null) {
      clear();
      mode = +d.tab;
      strip.scrollLeft = 0;
      list();
      return;
    }
    if (d.item != null) {
      const id = +d.item;
      let best = Infinity,
        spot = { x: 3, z: 5 };
      clear();
      for (let x = -10; x <= 10; x += 0.5)
        for (let z = 3; z <= 11; z += 0.5) {
          const dist = Math.hypot(x - (center.x || 3), z - center.z);
          if (dist >= best) continue;
          selected = { x, z, id };
          if (valid()) {
            best = dist;
            spot = { x, z };
          }
        }
      select({ id, ...spot, a: 0 });
      if (
        best > 2.6 ||
        Math.abs(spot.x - center.x) * zoom > camera.aspect * 3.8 ||
        zoom > 1.25
      ) {
        center.x = spot.x;
        center.z = spot.z;
      }
      return;
    }
    if (d.tint) {
      clear();
      style = d.tint.split("-").map(Number);
      lastStyle = style[0];
      paint({ ...data.styles, [style[0]]: style[1] });
      b.classList.add("picked");
      status();
      return;
    }
    switch (b.id) {
      case "finish":
        end();
        return;
      case "cancelPiece":
        clear();
        status();
        return;
      case "turn":
        selected.a = (selected.a + Math.PI / 4) % (2 * Math.PI);
        status();
        return;
      case "store": {
        const id = selected.id;
        data.bag[id] = (data.bag[id] || 0) + 1;
        root.remove(objects.splice(index, 1)[0]);
        data.placed.splice(index, 1);
        index = -1;
        break;
      }
      case "place": {
        const price = status();
        if (b.disabled) return;
        s.money -= price;
        if (style) {
          const [k, n] = style;
          data.styles[k] = n;
          data.owned[k + "-" + n] = true;
        } else if (index >= 0) {
          root.remove(objects[index]);
          objects[index] = show(selected);
          data.placed[index] = selected;
        } else {
          if (!price) data.bag[selected.id]--;
          objects.push(show(selected));
          data.placed.push(selected);
        }
        break;
      }
      default:
        return;
    }
    clear();
    save();
    list();
  };
  strip.onwheel = (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      strip.scrollLeft += e.deltaY;
    }
  };
  function point(e) {
    ray.setFromCamera(
      {
        x: (2 * e.clientX) / innerWidth - 1,
        y: 1 - (2 * e.clientY) / innerHeight,
      },
      camera,
    );
    return ray.ray.intersectPlane(floor, pt);
  }
  function position(e) {
    if (!point(e)) return;
    selected.x = Math.round(pt.x * 10) / 10;
    selected.z = Math.round(pt.z * 10) / 10;
    status();
  }
  return {
    get painting() {
      return active && mode === 1 && lastStyle > 1;
    },
    get active() {
      return active;
    },
    end,
    begin(filter = 0) {
      active = true;
      mode = 0;
      document.body.classList.add("editing");
      list();
      strip.scrollLeft = 0;
      if (filter)
        for (const el of strip.querySelectorAll("[data-item]"))
          el.hidden =
            filter === 1 ? +el.dataset.item >= 5 : +el.dataset.item < 5;
    },
    down(e) {
      dragging = false;
      hitItem = false;
      if (mode === 1) return;
      point(e);
      if (model && ray.intersectObject(model).length) {
        hitItem = dragging = true;
        return;
      }
      const hit = ray.intersectObjects(objects.filter((o) => o.visible))[0];
      if (hit) {
        let obj = hit.object;
        while (obj.parent !== root) obj = obj.parent;
        const i = objects.indexOf(obj);
        select(data.placed[i], i);
        hitItem = dragging = true;
      } else dragging = !!selected;
    },
    move(e, dx, dy) {
      if (mode === 1) return;
      if (dragging && selected) {
        position(e);
        return;
      }
      const f = 10 / (zoom * innerHeight);
      center.x = T.MathUtils.clamp(center.x - dx * f, -10, 10);
      center.z = T.MathUtils.clamp(center.z - dy * f * 1.35, 3, 11);
    },

    tap(e) {
      if (selected && !hitItem) position(e);
    },
    zoom(f) {
      zoom = T.MathUtils.clamp(zoom * f, 0.62, 2.2);
    },
    frame(t, dark) {
      flame.opacity = 0.06 + 0.89 * dark;
      flamePool.opacity = 0.58 * dark;
      for (const obj of root.children)
        if (obj.spin) {
          if (obj.spin.position.z) obj.spin.rotation.z = t * 0.56;
          else obj.spin.rotation.x = 0.19 * Math.sin(1.9 * t);
        }
      if (!active) return;
      if (camera.near !== 0.12) {
        camera.near = 0.12;
        camera.updateProjectionMatrix();
      }
      if (mode === 1) {
        const k = style?.[0] ?? lastStyle;
        if (k > 1) {
          const dist = 11.72 * Math.max(1, 0.7 / camera.aspect);
          camera.position.set(-6.45, 4.55, -8.45 + dist);
          camera.lookAt(-6.45, 2.32, -8.45);
        } else {
          camera.position.set(0, 6, 7);
          camera.lookAt(0, 0, -1);
        }
      } else {
        const d = (camera.aspect < 0.8 ? 1.32 : 1) / zoom;
        camera.position.set(center.x, 8.2 * d, center.z + 5.8 * d);
        camera.lookAt(center.x, 0, center.z + 1.27 * d);
      }
    },
  };
}
