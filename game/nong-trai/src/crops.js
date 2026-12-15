import { seeds } from "./shop.js";
export const skies = ["Nắng", "Mưa", "Sương", "Quang đãng"];
export function clock(s, now) {
  const m = 420 + Math.max(0, now - s.start) / 1000,
    slot = Math.floor(m / 180);
  const hour = s.pref.hour < 0 ? (m / 60) % 24 : s.pref.hour;
  const weather =
    s.pref.weather < 0
      ? [0, 3, 1, 2, 0, 1, 3, 2, 1, 0, 2][(slot + 9) % 11]
      : s.pref.weather;
  return {
    hour,
    weather,
    night: hour < 5 || hour >= 19,
    day: 1 + Math.floor(m / 1440),
  };
}
export function sow(s, i, now) {
  const { kg, time } = seeds[i],
    r = Math.random(),
    w = clock(s, now).weather;
  const p = {
    i,
    start: now,
    end: now + time * 1000,
    checked: now,
    kg: +(kg * (0.8 + Math.random() * 0.5)).toFixed(2),
    metal: r < 0.035 ? "Vàng" : r < (w === 2 ? 0.25 : 0.14) ? "Bạc" : "",
    shine: Math.random() < (w === 3 ? 0.12 : 0.045),
  };
  grow(s, p, now);
  return p;
}
// Sample each elapsed game minute up to maturity, also after an offline session.
export function grow(s, p, now) {
  const end = Math.min(now, p.end);
  function observe(t) {
    const c = clock(s, t);
    if (c.night) p.moon = true;
    if (c.weather === 1) p.wet = true;
  }
  if (p.checked < p.end && p.checked <= end) {
    for (let t = p.checked; t < end; t += 1000) observe(t);
    observe(end);
    p.checked = end;
  }
  const seed = seeds[p.i];
  p.tags = [
    p.metal,
    p.wet && "Ướt",
    p.moon && "Ánh Trăng",
    p.shine && "Lấp Lánh",
  ].filter(Boolean);
  p.price = Math.round(
    ((seed.value * p.kg) / seed.kg) *
      (p.metal === "Vàng" ? 3 : p.metal ? 1.7 : 1) *
      (p.wet ? 1.2 : 1) *
      (p.moon ? 1.45 : 1) *
      (p.shine ? 2 : 1),
  );
  return p;
}
export function water(s, p, now) {
  if (p.water || now >= p.end) return false;
  p.end = now + 0.75 * (p.end - now);
  p.water = p.wet = true;
  grow(s, p, now);
  return true;
}
