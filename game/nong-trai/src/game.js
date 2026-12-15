import { load, save } from "./storage.js";
import { buy, sell, seeds, restock } from "./shop.js";
import { advance, daily } from "./quests.js";
import { sow, grow, water, clock } from "./crops.js";
export const need = (s) => 40 + (s.level - 1) * 15;
export const title = (p) => [seeds[p.i].name, ...p.tags].join(" · ");
export function game(notify, now = Date.now()) {
  const s = load(now);
  let warned = false;
  function persist() {
    if (!save(s) && !warned) {
      warned = true;
      notify("Trình duyệt chưa cho phép lưu vườn trên máy này.");
    }
  }
  function tick(t = Date.now()) {
    const c = clock(s, t);
    daily(s, c.day);
    restock(s, t);
    for (const p of s.plots) if (p) grow(s, p, t);
    return c;
  }
  tick(now);
  persist();
  const step = (id, n = 1) => advance(s, id, n, notify);
  function xp(n) {
    s.xp += n;
    while (s.xp >= need(s)) {
      s.xp -= need(s);
      s.level++;
      s.bag[6]++;
      notify("Bánh Mì lên cấp " + s.level + "! Tặng 1 hạt Dưa hấu.");
    }
  }
  function act(kind, k, n = 1, t = Date.now()) {
    const c = tick(t),
      p = s.plots[k];
    let msg = "",
      rare = false;
    switch (kind) {
      case "buy":
        if (!buy(s, k, n))
          return notify("Kiểm tra số xu và số hạt còn lại nhé!");
        step("buy", n);
        msg = "Đã mua " + n + " hạt " + seeds[k].name;
        break;
      case "sell": {
        const sum = sell(s, k);
        if (!sum) return;
        step("sell", sum);
        msg = "Đã bán · +" + sum + " xu";
        break;
      }
      case "plant":
        if (p) return notify("Ô đã có cây. Chọn bình tưới hoặc găng tay nhé!");
        if (!s.bag[n]) return notify("Hết hạt rồi, ghé tiệm bà Mabel nhé!");
        s.bag[n]--;
        s.plots[k] = sow(s, n, t);
        xp(3);
        step("plant");
        if (c.night) step("night");
        msg = "Đã trồng " + seeds[n].name + " · +3 XP";
        break;
      case "water":
        if (!p) return notify("Hãy trồng cây trước nhé!");
        if (!water(s, p, t))
          return notify(
            p.end <= t ? "Cây đã chín rồi!" : "Đã tưới trong chu kỳ này",
          );
        step("water");
        msg = "Đã tưới · giảm 25% thời gian còn lại";
        break;
      case "dig":
        if (!p) return notify("Đất đã tơi xốp, sẵn sàng gieo hạt!");
        s.bag[p.i]++;
        s.plots[k] = null;
        msg = "Đã lấy lại hạt " + seeds[p.i].name;
        break;
      case "pick": {
        if (!p || p.end > t)
          return notify(
            p ? "Chờ cây chín thêm một chút nhé!" : "Ô đất còn trống.",
          );
        const key = title(p),
          fresh = !s.book[key];
        s.book[key] = (s.book[key] || 0) + 1;
        s.goods.push({ i: p.i, tags: p.tags, price: p.price, kg: p.kg });
        s.plots[k] = null;
        rare = p.tags.length > 0;
        step("pick");
        if (p.wet) step("wet");
        if (p.i === 1) step("berry");
        if (fresh && rare) step("new");
        xp(9 + p.i * 2);
        msg =
          (fresh ? "Khám phá mới! " : "Đã hái ") +
          key +
          " · " +
          p.price +
          " xu";
        break;
      }
      case "claim": {
        const q = s.tasks[k];
        if (!q || q.paid || q.progress < q.goal) return;
        q.paid = true;
        s.money += q.coins;
        xp(q.xp);
        if (q.hard) s.bag[7]++;
        msg =
          "Nhận " +
          q.coins +
          " xu và " +
          q.xp +
          " XP" +
          (q.hard ? " · 1 hạt Đào" : "");
        if (s.tasks.every((v) => v.paid)) {
          s.money += 150;
          xp(30);
          s.bag[6] += 2;
          notify("Bánh Mì và Pate đã hoàn thành mọi nhiệm vụ hôm nay!");
        }
        break;
      }
    }
    persist();
    notify(msg);
    return { rare, msg };
  }
  return { s, tick, persist, act };
}
