import {
  homestead,
  ingredients,
  supplies,
  costs,
  dishes,
  people,
  schedule,
  requests,
  events,
  calendar,
  seasons,
} from "./homestead.js";
import { clock } from "./crops.js";
import { icon } from "./icons.js";
import { dish, portrait } from "./illustrations.js";
const b = (text, cmd, arg = "", off = false, green = false) =>
  `<button class="${green ? "green" : "honey"}" data-home="${cmd}" data-arg="${arg}" ${off ? "disabled" : ""}>${text}</button>`;
const wrap = (content) => '<div class="hearth">' + content + "</div>";
const line = (art, title, sub, tail = "") =>
  `<article class="recipe">${art}<div><h3>${title}</h3><small>${sub}</small></div>${tail}</article>`;
const list = (a, fn) => a.map(fn).join("");
const title = (i) => dishes[i][0];
const work = [
  "Bán hạt ở chợ",
  "Làm việc ở xưởng",
  "Chăm tiệm hoa",
  "Đi phát thư",
  "Sang chơi cùng Bánh Mì",
];
export function homeUI(s, open, save, notify, editor) {
  const { h, daily, crops, count, buy, match, cook, use, deliver, lucky } =
    homestead(s);
  let tab = 0,
    person = -1,
    meal = -1,
    mix = [],
    check = -1,
    from = 0,
    selected = -1,
    page;
  const dot = () =>
    document
      .querySelector("[data-page=village]")
      .classList.toggle("dot", !!h.unread);
  function init(id, k) {
    page = id;
    tab = 0;
    meal = -1;
    person = -1;
    mix = [];
    check = -1;
    selected = -1;
    if (id === "village" && k > 0) person = k - 1;
  }
  function goods(i) {
    const v = crops(i)[0];
    return (
      ingredients[i] +
      (v
        ? " · " + (v.tags.join(" · ") || "Thường") + " · " + v.price + " xu"
        : "")
    );
  }
  function cooking() {
    if (check >= 0) {
      const [name, items] = dishes[check];
      return (
        line(
          dish(check),
          h.known.includes(check) || check < 7 ? name : "Món bí mật",
          "Mỗi nguyên liệu dùng một phần.",
        ) +
        "<article>" +
        list(items, (i) => "<p>" + goods(i) + "</p>") +
        'Ưu tiên nông sản có giá thấp nhất.</article><div class="buttons">' +
        b("Quay lại", "cancel") +
        b("Nấu ngay", "cook", "", false, true) +
        "</div>"
      );
    }
    if (tab === 1) {
      const secret = dishes.slice(7);
      return (
        "<h3>Sổ công thức bí mật · " +
        secret.filter((_, j) => h.known.includes(j + 7)).length +
        '/5</h3><p>Chọn 2 hoặc 3 nguyên liệu. Nếu chưa đúng, bé vẫn giữ nguyên đồ.</p><div class="mix">' +
        list(ingredients, (n, i) =>
          b(
            n + " × " + count(i),
            "mix",
            i,
            !count(i) && !mix.includes(i),
            mix.includes(i),
          ),
        ) +
        "</div><article>" +
        (mix.map((i) => ingredients[i]).join(" + ") || "Nồi còn trống...") +
        '<div class="buttons">' +
        b("Bỏ chọn", "empty") +
        b("Thử kết hợp", "test", "", mix.length < 2, true) +
        "</div></article>" +
        list(secret, ([name, , hint], j) =>
          h.known.includes(j + 7)
            ? recipe(j + 7)
            : line(icon("book"), "Bí mật số " + (j + 1), hint),
        )
      );
    }
    if (tab === 2)
      return (
        "<h3>Quầy tạp hóa · " +
        s.money +
        " xu</h3><p>Mỗi ngày có thêm hàng mới. Nông sản được hái từ vườn.</p>" +
        list(supplies, (name, i) =>
          line(
            icon("shop"),
            name + " × " + h.stock[i],
            "Còn " + h.left[i] + " phần",
            b(
              "Mua · " + costs[i] + " xu",
              "buy",
              i,
              !h.left[i] || s.money < costs[i],
              true,
            ),
          ),
        )
      );
    if (tab === 3) {
      if (meal >= 0 && h.meals[meal]) {
        const m = h.meals[meal];
        return (
          line(dish(m.id), title(m.id), m.price + " xu") +
          '<div class="buttons">' +
          b("Về kệ", "shelf") +
          b(m.shown ? "Cất vào giỏ" : "Trưng bày", "show") +
          b("Bán · " + m.price + " xu", "sell") +
          b("Cho Pate ăn", "feed") +
          "</div><h3>Tặng một người bạn</h3>" +
          list(people, ([n, , , , , fav], i) =>
            line(
              portrait(i),
              n,
              fav === m.id ? "Món yêu thích · +3 tim" : "+1 tim",
              b("Tặng", "give", i, false, true),
            ),
          )
        );
      }
      const shown = h.meals.filter((m) => m.shown);
      return (
        '<div class="shelf">' +
        (list(shown, (m) => dish(m.id)) || "Kệ gỗ của Bánh Mì") +
        "</div><p>Chọn một món để bán, tặng, trưng bày hoặc cho Pate ăn.</p>" +
        (list(h.meals, (m, i) =>
          line(
            dish(m.id),
            title(m.id),
            (m.shown ? "Trên kệ" : "Trong giỏ") + " · " + m.price + " xu",
            b("Chọn", "meal", i, false, true),
          ),
        ) || b("Vào bếp", "tab", 0))
      );
    }
    return (
      '<div class="pantry">' +
      dish(0) +
      "<div><h3>Hôm nay mình nấu gì?</h3>Đã nấu " +
      h.known.length +
      "/12 món · " +
      h.meals.length +
      " phần còn lại</div>" +
      dish(1) +
      "</div>" +
      list(dishes.slice(0, 7), (_, i) => recipe(i))
    );
  }
  function recipe(i) {
    const [name, items] = dishes[i],
      ok = items.every((j) => count(j));
    return line(
      dish(i),
      name,
      list(
        items,
        (j) =>
          '<span class="' +
          (count(j) ? "have" : "lack") +
          '">' +
          ingredients[j] +
          " × " +
          count(j) +
          "</span> ",
      ),
      b("Nấu", "prepare", i, !ok, true),
    );
  }
  function status(i) {
    return [work[i], "Đi dạo quanh làng", "Đã về nhà"][
      schedule(i, clock(s, Date.now()).hour)
    ];
  }
  function village() {
    if (tab === 1) {
      if (selected >= 0) {
        const [, i, n] = requests[selected];
        return (
          "<h3>Gửi qua chú Theo</h3><article>" +
          list(
            crops(i).slice(0, n),
            (g) =>
              "<p>" +
              ingredients[i] +
              " · " +
              (g.tags.join(" · ") || "Thường") +
              " · " +
              g.price +
              " xu</p>",
          ) +
          "</article>" +
          b("Hủy", "mailback") +
          b("Gửi nông sản", "deliver", selected, false, true)
        );
      }
      return (
        "<p>Thư không hết hạn. Mỗi đơn trả giá trị nông sản, thêm 35 xu và 2 tim.</p>" +
        (list(h.mail, (id) => {
          const [who, i, n, msg] = requests[id];
          return (
            "<article>" +
            line(portrait(who), people[who][0], "Thư nhờ giúp") +
            "<p>" +
            msg +
            "</p>" +
            b(
              ingredients[i] + " · " + count(i) + "/" + n + " · Chuẩn bị",
              "send",
              id,
              count(i) < n,
              true,
            ) +
            "</article>"
          );
        }) ||
          "<article>Hộp thư đã trống. Ngày mai chú Theo sẽ lại ghé!</article>")
      );
    }
    if (tab === 2) {
      const { season, fest, year } = calendar(s);
      return (
        '<div class="pantry season' +
        season +
        '"><div><h3>Mùa ' +
        seasons[season] +
        " · Năm " +
        year +
        '</h3>Mỗi mùa dài 3 ngày trong vườn.</div></div><div class="buttons">' +
        list(["Tự động", ...seasons], (n, i) =>
          b(n, "season", i - 1, false, s.pref.season === i - 1),
        ) +
        "</div><p>Chọn mùa để tham gia hội hoặc để vườn tự đổi mùa. Mỗi hội nhận thưởng một lần trong năm.</p>" +
        (season === 0
          ? b(
              h.won.lucky ? "Đã nhận lì xì" : "Mở bao lì xì",
              "lucky",
              "",
              h.won.lucky,
              true,
            )
          : "") +
        list(fest, (k) => {
          const [event, id, desc] = events[k],
            j = h.meals.findIndex((m) => m.id === id && !m.shown);
          return (
            "<article>" +
            line(dish(id), event, desc) +
            "<p>Giá món ăn + 50 xu và 1 hạt Đào.</p>" +
            (h.won[k]
              ? "Đã góp món · Hẹn năm sau!"
              : j < 0
                ? b("Vào bếp", "kitchen") +
                  "<small> Cần " +
                  title(id) +
                  " trong giỏ.</small>"
                : b(
                    "Góp " + title(id) + " · " + h.meals[j].price + " xu",
                    "offer",
                    k,
                    false,
                    true,
                  )) +
            "</article>"
          );
        })
      );
    }
    if (person >= 0) {
      const [n, role, a, c, d, fav] = people[person],
        love = h.bonds[person];
      return (
        line(
          portrait(person),
          n + " · ♥ " + love,
          role + " · " + status(person),
        ) +
        "<article><h3>Chuyện của " +
        n +
        "</h3><p>" +
        a +
        "</p>" +
        (love >= 2 ? "<p>" + c + "</p>" : "") +
        (love >= 5
          ? "<p>" + d + "</p>"
          : "<small>Chuyện tiếp theo mở ở " +
            (love < 2 ? 2 : 5) +
            " tim.</small>") +
        "</article><p>Thích nhất món " +
        title(fav) +
        '.</p><div class="buttons">' +
        b("Danh sách", "person", -1) +
        [
          b("Tiệm hạt", "shop"),
          b("Xưởng gỗ", "workshop"),
          b("Quầy hoa", "flowers"),
          b("Xem thư", "tab", 1),
          b("Cùng vào bếp", "kitchen"),
        ][person] +
        "</div><h3>Tặng món trong giỏ</h3>" +
        (list(h.meals, (m, i) =>
          !m.shown
            ? line(
                dish(m.id),
                title(m.id),
                m.price + " xu",
                b("Tặng", "present", i, false, true),
              )
            : "",
        ) || b("Vào bếp", "kitchen"))
      );
    }
    return (
      "<p>Chạm một người bạn để đọc chuyện và tặng món ăn.</p>" +
      list(people, ([n, role], i) =>
        line(
          portrait(i),
          n + " · ♥ " + h.bonds[i],
          role + ' · <span data-status="' + i + '">' + status(i) + "</span>",
          b("Ghé thăm", "person", i, false, true),
        ),
      )
    );
  }
  function render() {
    const kitchen = page === "kitchen";
    const tabs = kitchen
      ? ["Nấu ăn", "Bí mật", "Tạp hóa", "Kệ bếp"]
      : ["Bạn bè", "Thư (" + h.mail.length + ")", "Lễ hội"];
    return [
      wrap(kitchen ? cooking() : village()),
      list(tabs, (n, i) => b(n, "tab", i, false, i === tab)),
    ];
  }
  function handle(cmd, j) {
    let msg = "",
      keep = false;
    if (cmd === "tab") {
      tab = j;
      person = meal = check = selected = -1;
      mix = [];
      if (page === "village" && tab === 1) h.unread = false;
    }
    if (cmd === "buy") {
      if (buy(j)) msg = "Đã mua " + supplies[j];
      keep = true;
    }
    if (cmd === "mix") {
      if (mix.includes(j)) mix = mix.filter((i) => i !== j);
      else if (mix.length < 3) mix.push(j);
      else return notify("Đã đủ 3 nguyên liệu, chọn lại để bỏ bớt.");
      keep = true;
    }
    if (cmd === "empty") mix = [];
    if (cmd === "test" || cmd === "prepare") {
      check = cmd === "test" ? match(mix) : j;
      from = tab;
      if (check < 0)
        return notify("Chưa đúng công thức. Thử lại nhé, đồ vẫn còn nguyên!");
    }
    if (cmd === "cancel") {
      check = -1;
      tab = from;
    }
    if (cmd === "cook" && check >= 0) {
      const first = !h.known.includes(check);
      if (cook(dishes[check][1]))
        msg = (first ? "Khám phá mới! " : "Đã nấu ") + title(check);
      check = -1;
      mix = [];
      tab = 3;
      meal = h.meals.length - 1;
    }
    if (cmd === "meal") meal = j;
    if (cmd === "shelf") meal = -1;
    if (["sell", "feed", "give", "show"].includes(cmd)) {
      msg = use(meal, cmd, j);
      meal = -1;
    }
    if (cmd === "person") person = j;
    if (cmd === "present") msg = use(j, "give", person);
    if (cmd === "send") selected = j;
    if (cmd === "mailback") selected = -1;
    if (cmd === "deliver") {
      msg = deliver(j);
      selected = -1;
    }
    if (cmd === "lucky") msg = lucky();
    if (cmd === "offer")
      msg = use(
        h.meals.findIndex((m) => m.id === events[j][1] && !m.shown),
        "offer",
        j,
      );
    if (cmd === "season") s.pref.season = j;
    if (cmd === "workshop" || cmd === "flowers") {
      document.querySelector("dialog").close();
      editor.begin(cmd === "flowers" ? 1 : 2);
      return;
    }
    if (cmd === "shop" || cmd === "kitchen") return open(cmd);
    save();
    dot();
    open(page, 0, true, keep);
    if (msg) notify(msg);
  }
  dot();
  return {
    init,
    render,
    handle,
    daily() {
      daily();
      dot();
    },
    refresh() {
      document.querySelectorAll("[data-status]").forEach((el) => {
        const v = status(+el.dataset.status);
        if (v !== el.textContent) el.textContent = v;
      });
    },
  };
}
