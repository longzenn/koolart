import { places, atlas } from "./trails.js";
import { homeUI } from "./homeUI.js";
import { calendar, seasons } from "./homestead.js";
import { album } from "./album.js";
import { soundtrack } from "./sound.js";
import { world } from "./world.js";
import { seeds } from "./shop.js";
import { game, need, title } from "./game.js";
import { skies } from "./crops.js";
import { icon } from "./icons.js";
const $ = (q) => document.querySelector(q),
  modal = $("dialog"),
  section = $("section"),
  footer = $("footer");
function notify(msg) {
  const el = document.createElement("div");
  el.textContent = msg;
  const root = modal.open ? $("#notes") : $("#toast");
  root.append(el);
  if (root.children.length > 3) root.firstChild.remove();
  setTimeout(() => el.remove(), 3200);
}
const { s, tick, act, persist } = game(notify);
s.pref.quality ??= 1;
s.pref.characters ??= 1;
const mix = soundtrack(s.pref);
let tool = 0,
  page = "",
  idx = 0,
  qty = 1,
  lastDay = s.day;
const labels = {
  map: "Bản đồ",
  kitchen: "Căn bếp",
  village: "Làng nhỏ",
  quest: "Nhiệm vụ",
  book: "Sổ sưu tập",
  settings: "Cài đặt",
  shop: "Cửa hàng hạt giống",
  sell: "Bán nông sản",
  plant: "Xem cây",
  dig: "Xẻng làm vườn",
  water: "Bình tưới",
  pick: "Găng tay thu hoạch",
};
const name = (i) => seeds[i]?.name || labels[i];
const nav = (i) =>
  '<button data-page="' +
  i +
  '" aria-label="' +
  name(i) +
  '" title="' +
  name(i) +
  '">' +
  icon(i) +
  "<span>" +
  name(i) +
  "</span></button>";
$("nav").innerHTML = ["quest", "book", "settings"].map(nav).join("");
$("aside").innerHTML = ["kitchen", "village", "shop", "sell"].map(nav).join("");
$("#atlas").innerHTML = icon("map") + "<span>Bản đồ</span>";
$("#inspect").innerHTML = icon("plant") + "<span>Xem cây</span>";
function slot(i) {
  return (
    '<button data-slot="' +
    i +
    '" title="' +
    name(i) +
    '" aria-label="' +
    name(i) +
    '">' +
    icon(i) +
    (seeds[i] ? "<b></b>" : "") +
    "</button>"
  );
}
$("#seeds").innerHTML = seeds.map((_, i) => slot(i)).join("");
$("#tools").innerHTML = ["water", "dig", "pick"].map(slot).join("");
function choose(i) {
  tool = i;
  for (const b of document.querySelectorAll("[data-slot]")) {
    const selected = b.dataset.slot == i;
    b.classList.toggle("on", selected);
    b.setAttribute("aria-pressed", selected);
    if (selected && seeds[i])
      b.scrollIntoView({ inline: "nearest", block: "nearest" });
  }
  $("#label").textContent = name(i);
}
choose(0);
function hud() {
  $("#money").innerHTML = icon("coin") + s.money;
  $("#points").textContent = s.xp + " / " + need(s) + " XP";
  $("#level").textContent = "Cấp " + s.level;
  $("#xp").style.width = (100 * s.xp) / need(s) + "%";
  document.querySelectorAll("[data-slot] b").forEach((b, i) => {
    b.textContent = s.bag[i];
    b.parentNode.classList.toggle("empty", !s.bag[i]);
  });
  $("[data-page=quest]").classList.toggle(
    "dot",
    s.tasks.some((q) => !q.paid && q.progress === q.goal),
  );
}
function doWork(action, k, n) {
  const result = act(action, k, n);
  if (result) {
    if (result.rare) w.celebrate();
    if (["water", "plant", "pick", "dig"].includes(action)) {
      w.burst(k, action);
      const fly = document.createElement("div"),
        [x, y] = w.screen(k);
      fly.className = "fly";
      fly.style.left = x + "px";
      fly.style.top = y + "px";
      fly.textContent =
        action === "pick"
          ? "+" + (9 + s.goods.at(-1).i * 2) + " XP"
          : action === "plant"
            ? "+3 XP"
            : action === "water"
              ? "Đã tưới"
              : "+1 hạt";
      document.body.append(fly);
      setTimeout(() => fly.remove(), 1700);
    }
  }
  hud();
  return result;
}
function tap(k) {
  if (tool === "dig" && s.plots[k]) return open("dig", k);
  if (typeof tool === "number" && s.plots[k]) return open("plant", k);
  if (typeof tool === "number" && !s.bag[tool]) return open("buy", tool);
  doWork(typeof tool === "number" ? "plant" : tool, k, tool);
}
let w;
try {
  w = world(
    $("#view"),
    s,
    tap,
    () => {
      persist();
      hud();
    },
    notify,
    (i) => open("village", i + 1),
  );
} catch (e) {
  notify("Chưa mở được đồ họa 3D. Hãy bật tăng tốc đồ họa và tải lại.");
  throw e;
}
const home = homeUI(
  s,
  open,
  () => {
    persist();
    hud();
  },
  notify,
  w.editor,
);
persist();
const stick = $("#stick"),
  knob = $("#stick div");
function drag(e) {
  const r = stick.getBoundingClientRect(),
    x = e.clientX - r.x - r.width / 2,
    z = e.clientY - r.y - r.height / 2,
    len = Math.max(r.width * 0.29, Math.hypot(x, z));
  w.stick.x = x / len;
  w.stick.z = z / len;
  knob.style.transform =
    "translate(" +
    (x / len) * r.width * 0.27 +
    "px," +
    (z / len) * r.height * 0.27 +
    "px)";
}
stick.onpointerdown = (e) => {
  stick.setPointerCapture(e.pointerId);
  drag(e);
};
stick.onpointermove = (e) => {
  if (stick.hasPointerCapture(e.pointerId)) drag(e);
};
stick.onlostpointercapture = () => {
  knob.style.transform = "";
  w.stick.x = w.stick.z = 0;
};
const duration = (n) =>
  [
    n >= 60 ? Math.floor(n / 60) + " phút" : "",
    n % 60 ? (n % 60) + " giây" : "",
  ]
    .join(" ")
    .trim() || "0 giây";
const fmt = (n) => n.toLocaleString("vi-VN") + " kg";
const btn = (text, action, k = 0, off = false, cls = "green") =>
  '<button class="' +
  cls +
  '" data-do="' +
  action +
  '" data-i="' +
  k +
  '" ' +
  (off ? "disabled" : "") +
  ">" +
  text +
  "</button>";
const row = (i, a, b, c = "") =>
  '<div class="row">' +
  icon(i) +
  "<div><h3>" +
  a +
  "</h3><small>" +
  b +
  "</small></div>" +
  c +
  "</div>";
const meter = (ratio) =>
  '<div class="meter"><i style="width:' + ratio * 100 + '%"></i></div>';
function setting(key, label, options, offset = 0) {
  return (
    '<div class="row">' +
    label +
    '<select aria-label="' +
    label +
    '" data-key="' +
    key +
    '">' +
    options
      .map(
        (v, i) =>
          '<option value="' +
          (i - offset) +
          '" ' +
          ((key === "hour"
            ? [-1, 8, 12, 18, 22].indexOf(s.pref.hour) - 1
            : s.pref[key]) ===
          i - offset
            ? "selected"
            : "") +
          ">" +
          v +
          "</option>",
      )
      .join("") +
    "</select></div>"
  );
}
function open(id, k = 0, keep = false, retain = keep) {
  page = id;
  idx = k;
  if (!keep) qty = 1;
  if (!modal.open) modal.showModal();
  const y = retain ? section.scrollTop : 0;
  let h = labels[id],
    html = "",
    foot = "";
  const p = s.plots[k],
    seed = seeds[k];
  switch (id) {
    case "map":
      h = "Bản đồ làng";
      html = atlas(w.here);
      break;
    case "kitchen":
    case "village":
      if (!keep) home.init(id, k);
      h = id === "kitchen" ? "Căn bếp của Bánh Mì" : "Ngôi làng nhỏ";
      [html, foot] = home.render();
      break;
    case "shop":
      h = "Tiệm hạt giống của bà Mabel";
      html =
        '<p>Chào Bánh Mì, bàn tay xanh của làng mình...</p><small id="refill"></small>' +
        seeds
          .map((v, i) =>
            row(
              i,
              v.name + " · " + v.cost + " xu",
              v.rarity +
                " · " +
                duration(v.time) +
                " · Còn " +
                s.stock[i] +
                "<br>" +
                v.desc,
              btn("Mua", "buy", i, !s.stock[i]),
            ),
          )
          .join("");
      foot = "Bạn có " + s.money + " xu" + btn("Quay lại vườn", "back");
      break;
    case "buy":
      h = "Mua hạt " + seed.name;
      html =
        row(
          k,
          seed.name,
          seed.rarity +
            " · " +
            duration(seed.time) +
            " · Còn " +
            s.stock[k] +
            "<br>" +
            seed.desc,
        ) +
        '<article class="spread">' +
        btn("−", "minus", k, qty <= 1, "small") +
        qty +
        " hạt · " +
        qty * seed.cost +
        " xu" +
        btn(
          "+",
          "plus",
          k,
          qty >= s.stock[k] || s.money < (qty + 1) * seed.cost,
          "small",
        ) +
        "</article><p>Bạn có " +
        s.money +
        " xu.</p>";
      foot =
        btn("Về tiệm", "shop") +
        btn(
          !s.stock[k]
            ? "Hết hàng"
            : qty * seed.cost > s.money
              ? "Thiếu xu"
              : "Xác nhận",
          "confirm",
          k,
          qty > s.stock[k] || qty * seed.cost > s.money,
        );
      break;
    case "sell":
      html =
        s.goods
          .map((v, i) =>
            row(
              v.i,
              title(v),
              fmt(v.kg) + " · " + v.price + " xu",
              btn("Bán", "one", i),
            ),
          )
          .join("") ||
        "<p>Giỏ còn trống. Chọn găng tay rồi chạm vào cây chín nhé!</p>";
      foot =
        "Có " +
        s.goods.length +
        " món" +
        btn(
          "Bán tất cả · " + s.goods.reduce((a, b) => a + b.price, 0) + " xu",
          "all",
          -1,
          !s.goods.length,
        );
      break;
    case "book": {
      const items = Object.entries(s.book);
      html =
        "<p>Đã tìm thấy " +
        items.length +
        " / 192 loại nông sản, kể cả dạng thường.</p>" +
        meter(items.length / 192) +
        seeds
          .map((v, i) => {
            const pairs = items.filter(([key]) => key.startsWith(v.name));
            return row(
              i,
              v.name + " · " + pairs.length + "/24",
              pairs
                .map(
                  ([key, n]) =>
                    (key.slice(v.name.length + 3) || "Thường") + " × " + n,
                )
                .join("<br>") || "Chưa khám phá",
            );
          })
          .join("");
      break;
    }
    case "quest":
      h = "Nhiệm vụ của Bánh Mì";
      html =
        "<p>Ngày " +
        s.day +
        " · Làm mới lúc 0 giờ trong vườn</p>" +
        s.tasks
          .map(
            (q, i) =>
              "<article>" +
              icon(
                {
                  plant: 0,
                  berry: 1,
                  water: "water",
                  sell: "sell",
                  wet: "water",
                  night: 3,
                  buy: "shop",
                  new: "book",
                  pick: "pick",
                }[q.id],
              ).replace("<svg ", '<svg class="taskIcon" ') +
              '<div class="spread">' +
              q.label +
              "<b>" +
              q.progress +
              "/" +
              q.goal +
              "</b></div>" +
              meter(q.progress / q.goal) +
              '<div class="spread"><small>' +
              q.coins +
              " xu · " +
              q.xp +
              " XP" +
              (q.hard ? "<br>+ 1 hạt Đào" : "") +
              "</small>" +
              btn(
                q.paid ? "Đã nhận" : "Nhận thưởng",
                "claim",
                i,
                q.paid || q.progress < q.goal,
              ) +
              "</div></article>",
          )
          .join("");
      html +=
        "<article>" +
        icon("gift") +
        "<h3>" +
        (s.tasks.every((q) => q.paid)
          ? "Đã nhận thưởng cả ngày"
          : "Nhận đủ ba phần thưởng") +
        "</h3>150 xu · 30 XP · 2 hạt Dưa hấu</article>";
      break;
    case "plant":
      if (!p) {
        html =
          "<p>Ô đất trống. Chọn hạt ở thanh công cụ rồi chạm vào đất để gieo.</p>";
        foot = btn("Quay lại vườn", "back") + btn("Mua hạt", "shop");
        break;
      }
      h = seeds[p.i].name;
      html =
        '<div id="preview">' +
        icon(p.i) +
        "<h3>" +
        (p.tags.join(" · ") || "Thường") +
        "</h3><p>" +
        fmt(p.kg) +
        " · " +
        p.price +
        ' xu</p><p id="remaining"></p><small>' +
        (p.water
          ? "Đã tưới trong chu kỳ này"
          : "Có thể tưới một lần để cây lớn nhanh hơn.") +
        "</small></div>";
      foot =
        btn("Tưới nước", "water", k, p.water || p.end <= Date.now()) +
        btn("Thu hoạch", "pick", k, p.end > Date.now());
      break;
    case "dig":
      h = "Đào lại hạt giống?";
      html =
        "<p>Bánh Mì sẽ nhận lại 1 hạt " +
        seeds[p.i].name +
        ". Nếu trồng lại, cây sẽ lớn từ đầu.</p>";
      foot = btn("Giữ cây", "back") + btn("Đào lấy hạt", "dig", k);
      break;
    case "settings":
      html =
        setting(
          "hour",
          "Thời gian trong ngày",
          ["Tự động", "Buổi sáng", "Buổi trưa", "Hoàng hôn", "Ban đêm"],
          1,
        ) +
        setting("season", "Mùa trong vườn", ["Tự động", ...seasons], 1) +
        setting("weather", "Thời tiết", ["Tự động", ...skies], 1) +
        setting("music", "Nhạc nền", ["Tắt", "Bật"]) +
        setting("nature", "Âm thanh thiên nhiên", ["Tắt", "Bật"]) +
        setting("quality", "Chất lượng", [
          "Tiết kiệm",
          "Cân bằng",
          "Cao",
          "Điện ảnh",
        ]) +
        setting("characters", "Chi tiết nhân vật", [
          "Tiết kiệm",
          "Tự động",
          "Đầy đủ",
        ]) +
        setting("shadow", "Chi tiết bóng đổ", ["Thấp", "Tự động"]) +
        setting("detail", "Chi tiết cây", ["Thấp", "Cao"]) +
        '<article><h3>Ngắm cảnh</h3><div class="spread">' +
        btn("Quảng trường", "photo", 1) +
        btn("Bánh Mì và Pate", "photo", 2) +
        '</div><div class="spread">' +
        btn("Ngồi ghế cùng Pate", "photo", 3) +
        btn("Dưới tán cây", "photo", 4) +
        "</div></article>" +
        "<article>" +
        btn("Chạy kiểm tra đồ họa", "bench") +
        '<p id="stats"></p></article><article><h3>Điều khiển</h3><p>Kéo để xoay góc nhìn, chụm hai ngón hoặc lăn chuột để thu phóng. Nhấn 0 để đặt lại. Chọn máy ảnh để lưu hình vào album. Chạm ghế bên trái đài phun để ngồi cùng Pate. Dùng cần tròn, WASD hoặc phím mũi tên để đi. Vuốt ngang dãy hạt để chọn thêm. Chạm ô trống để trồng, chọn bình để tưới, găng tay để hái, xẻng để lấy lại hạt.</p><p>Chạm cây khi đang cầm hạt để xem chi tiết. Chạm biểu tượng mái hiên để mua, giỏ để bán.</p><small>Một ngày dài 24 phút. Chọn buổi cố định vẫn cho ngày và nhiệm vụ tiếp tục chạy. Vườn tự lưu trên thiết bị này.</small></article>';
      foot = btn("Quay lại vườn", "back");
      break;
  }
  modal.dataset.page = id;
  $("h1").innerHTML = icon(id === "buy" ? k : id) + h;
  if (id === "shop") foot = icon("coin") + foot;
  section.innerHTML = html;
  footer.innerHTML = foot;
  section.scrollTop = y;
  refresh();
}
function refresh() {
  if (page === "village") home.refresh();
  const now = Date.now();
  if ($("#refill"))
    $("#refill").textContent =
      "Bổ sung hàng sau " +
      duration(Math.max(0, Math.ceil((s.refill - now) / 1000)));
  if ($("#remaining")) {
    const p = s.plots[idx],
      ri = Math.max(0, Math.ceil((p.end - now) / 1000));
    $("#remaining").textContent = ri
      ? "Còn " + duration(ri)
      : "Đã chín, hái thôi!";
    $("#preview h3").textContent = p.tags.join(" · ") || "Thường";
    $("#preview p").textContent = fmt(p.kg) + " · " + p.price + " xu";
    $("[data-do=pick]").disabled = !!ri;
    $("[data-do=water]").disabled = !ri || !!p.water;
  }
}
modal.onclose = () => {
  if (modal.open) return;
  page = "";
  section.innerHTML = "";
  footer.innerHTML = "";
  $("#notes").replaceChildren();
};
$("#close").onclick = () => modal.close();
modal.onclick = (e) => {
  if (
    e.target === modal &&
    !(
      e.clientX >= modal.offsetLeft &&
      e.clientX <= modal.offsetLeft + modal.offsetWidth &&
      e.clientY >= modal.offsetTop &&
      e.clientY <= modal.offsetTop + modal.offsetHeight
    )
  )
    modal.close();
};
section.onchange = (e) => {
  const key = e.target.dataset.key;
  if (!key) return;
  tick();
  s.pref[key] =
    key === "hour" ? [-1, 8, 12, 18, 22][+e.target.value + 1] : +e.target.value;
  tick();
  persist();
  hud();
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const { page: id, slot, do: a, i } = b.dataset,
    k = +i;
  if (b.dataset.trip != null) {
    const i = Number(b.dataset.trip);
    modal.close();
    w.travel(i);
    setTimeout(() => notify("Đã đến " + places[i][0] + "!"), 90);
    return;
  }
  if (b.dataset.home) return home.handle(b.dataset.home, +b.dataset.arg);
  if (id) return open(id, id === "plant" ? w.target : 0);
  if (slot != null) {
    choose(isNaN(+slot) ? slot : +slot);
    return;
  }
  switch (a) {
    case "back":
      modal.close();
      break;
    case "shop":
    case "buy":
      open(a, k);
      break;
    case "minus":
    case "plus":
      qty += a === "plus" ? 1 : -1;
      open("buy", k, true);
      break;
    case "confirm":
      if (doWork("buy", k, qty)) {
        choose(k);
        open("shop");
      }
      break;
    case "one":
    case "all":
      doWork("sell", k);
      open("sell", 0, true);
      break;
    case "claim":
      doWork(a, k);
      open("quest", 0, true);
      break;
    case "water":
    case "pick":
    case "dig":
      modal.close();
      doWork(a, k);
      break;
    case "photo":
      modal.close();
      w.setView(k);
      document.body.classList.add("photo");
      break;
    case "bench": {
      const output = $("#stats"),
        t = performance.now();
      let count = 0;
      output.textContent = "Đang đo trong 3 giây...";
      b.disabled = true;
      function frame(time) {
        if (++count && time - t < 3000) requestAnimationFrame(frame);
        else {
          output.textContent =
            Math.round((count * 1000) / (time - t)) +
            " khung hình/giây · " +
            (w.stats.slow
              ? "Đã giảm bóng, chi tiết cây và độ phân giải."
              : "Đang dùng chất lượng đã chọn.");
          b.disabled = false;
        }
      }
      requestAnimationFrame(frame);
      break;
    }
  }
});
let last = 0,
  clock,
  stored = 0;
let audioTime = -500;
function loop(ms) {
  const now = Date.now();
  if (!last || ms - last > 300) {
    last = ms;
    const prev = s.refill;
    clock = tick(now);
    if (lastDay !== s.day) {
      lastDay = s.day;
      home.daily();
      if (["kitchen", "village"].includes(page)) open(page, 0, true);
      hud();
      notify("Ngày mới rồi, Bánh Mì ơi!");
      if (page === "quest") open(page);
      persist();
    }
    if (prev !== s.refill && ["shop", "buy"].includes(page))
      open(page, idx, true);
    const h = Math.floor(clock.hour);
    $("#clock").innerHTML =
      "<span>" +
      icon(
        calendar(s).season === 3
          ? "snow"
          : clock.night && ![1, 2].includes(clock.weather)
            ? "moon"
            : ["sun", "rain", "fog", "clear"][clock.weather],
      ) +
      "</span>" +
      seasons[calendar(s).season] +
      " · " +
      (calendar(s).season === 3
        ? "Tuyết"
        : clock.night && !clock.weather
          ? "Trời trong"
          : skies[clock.weather]) +
      " · Ngày " +
      s.day +
      " · " +
      (h % 12 || 12) +
      " giờ " +
      (h < 5
        ? "đêm"
        : h < 11
          ? "sáng"
          : h < 13
            ? "trưa"
            : h < 18
              ? "chiều"
              : h < 21
                ? "tối"
                : "đêm");
    if (modal.open) refresh();
    if (ms - stored > 10000) {
      persist();
      stored = ms;
    }
  }
  if (ms - audioTime > 350) {
    mix(
      calendar(s).season === 3 ? { ...clock, weather: 3 } : clock,
      w.proximity,
    );
    audioTime = ms;
  }
  w.render(now, clock, modal.open);
  requestAnimationFrame(loop);
}
hud();
requestAnimationFrame(loop);
window.addEventListener("pagehide", persist);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) persist();
  else last = 0;
});
if (
  "serviceWorker" in navigator &&
  (location.protocol === "https:" || location.hostname === "localhost")
)
  navigator.serviceWorker
    .register("./sw.js")
    .catch(() => notify("Chưa thể lưu bản chơi ngoại tuyến."));
$("#seeds").addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaY) > Math.abs(e.deltaX))
    $("#seeds").scrollLeft += e.deltaY;
});
album(w);
$("#decorate").onclick = () => w.editor.begin();
$("#camera").onclick = () => {
  w.setView(5);
  document.body.classList.add("photo");
};
$("#angle").onchange = (e) => w.setView(+e.target.value);
$("#depth").onclick = (e) => {
  const b = e.currentTarget;
  const on = b.classList.toggle("picked");
  w.blur(on);
  b.setAttribute("aria-pressed", on);
};
$("#in").onclick = () => w.control.change(1.2);
$("#out").onclick = () => w.control.change(1 / 1.2);
$("#home").onclick = $("#reset").onclick = () => w.control.reset();
window.addEventListener("keydown", (e) => {
  if ($("dialog[open]") || w.editor.active) return;
  if (e.key === "0") w.control.reset();
  if (e.key === "+" || e.key === "=") w.control.change(1.15);
  if (e.key === "-") w.control.change(1 / 1.15);
});
function exitView() {
  if (w.pal.active) {
    w.pal.close();
    return;
  }
  if (w.editor.active) {
    w.editor.end();
    return;
  }
  $("#depth").classList.remove("picked");
  $("#depth").setAttribute("aria-pressed", false);
  w.setView(0);
  document.body.classList.remove("photo");
}
$("#return").onclick = exitView;
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("dialog[open]")) exitView();
});
