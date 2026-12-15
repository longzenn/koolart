import { seeds } from "./shop.js";
export const outfits = [
  ["bow2", "Nơ bạc hà", 5],
  ["cap", "Mũ dâu", 12],
  ["bag", "Ba lô", 21],
  ["coat", "Áo hoa", 32],
];
export function friendship(s, save, random = Math.random) {
  const p = (s.pate ??= {
    love: 0,
    wear: {},
    distance: 0,
    walks: 0,
    mail: [],
    morning: "",
    next: 42,
  });
  const reward = (morning = false) => {
    const seed = morning
      ? 1 + Math.floor(random() * 7)
      : Math.floor(random() * 8);
    const item = {
      seed,
      bonus: random() < 0.28 ? 5 + Math.floor(random() * 11) : 0,
      morning,
    };
    p.mail.push(item);
    return item;
  };
  function hello(date = new Date()) {
    const today = date.toDateString();
    if (date.getHours() >= 5 && date.getHours() < 12 && p.morning !== today) {
      p.morning = today;
      reward(true);
      save();
      return true;
    }
    return false;
  }
  function walk(distance) {
    if (!(distance > 0) || p.mail.length >= 8) return false;
    p.distance += distance;
    if (p.distance < p.next) return false;
    p.distance -= p.next;
    p.next = 55 + Math.floor(random() * 32);
    p.walks++;
    reward();
    save();
    return true;
  }
  function claim() {
    const surprise = p.mail.shift();
    if (!surprise) return;
    s.bag[surprise.seed]++;
    s.money += surprise.bonus;
    save();
    return (
      "Pate tặng Bánh Mì 1 hạt " +
      seeds[surprise.seed].name +
      (surprise.bonus ? " và " + surprise.bonus + " xu" : "") +
      "!"
    );
  }
  function action(kind, index) {
    const before = p.love;
    let points = kind === "pet" ? 1 : kind === "hug" ? 2 : 0;
    if (kind === "eat") {
      const food = s.goods[index];
      if (!food || ![0, 1].includes(food.i)) return;
      points = food.i === 0 ? 5 : 4;
      s.goods.splice(index, 1);
    }
    if (!points) return;
    p.love += points;
    const unlocked = outfits.filter(([, , n]) => before < n && p.love >= n);
    save();
    return { points, unlocked };
  }
  function wear(key) {
    if (!outfits.some(([id, , n]) => id === key && p.love >= n)) return;
    p.wear[key] = !p.wear[key];
    save();
  }
  return { p, hello, walk, claim, action, wear };
}
