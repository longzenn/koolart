import { sow } from "./crops.js";
const key = "vuon-banh-mi-v1";
export function load(now) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (data) return data;
  } catch {}
  const s = {
    start: now,
    day: 0,
    level: 1,
    xp: 0,
    money: 180,
    bag: [6, 3, 2, 2, 1, 0, 0, 0],
    goods: [],
    book: {},
    refill: 0,
    plots: Array(18).fill(null),
    pref: { hour: -1, weather: -1, shadow: 1, detail: 1 },
  };
  for (const [k, i, f] of [
    [0, 2, 1],
    [1, 0, 0.55],
    [2, 1, 1],
    [3, 3, 0.35],
    [5, 0, 1],
    [9, 4, 1],
    [10, 5, 1],
    [11, 2, 0.65],
    [13, 1, 0.5],
    [14, 3, 1],
  ]) {
    const p = sow(s, i, now);
    p.start -= f * (p.end - now);
    p.end -= now - p.start;
    s.plots[k] = p;
  }
  return s;
}
export function save(s) {
  try {
    localStorage.setItem(key, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}
