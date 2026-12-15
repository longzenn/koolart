export const seeds = [
  ["Cà rốt", 30, 8, 16, "Giòn ngọt, món khoái khẩu của Pate.", 0.2],
  ["Dâu tây", 60, 30, 54, "Quả đỏ mọng, thơm như mứt nhà làm.", 0.12],
  ["Cà chua", 90, 40, 74, "Chín đỏ dưới nắng mai.", 0.32],
  ["Việt quất", 120, 45, 86, "Từng chùm xanh tím bé xinh.", 0.16],
  ["Ngô", 140, 52, 103, "Những hàng hạt vàng óng như nắng.", 0.5],
  ["Bí ngô", 180, 106, 205, "Đủ nấu cả nồi súp ấm bụng.", 3],
  ["Dưa hấu", 320, 180, 374, "Vỏ sọc xanh, ruột ngọt mát lành.", 4],
  ["Đào", 400, 240, 520, "Lớp lông tơ ôm lấy hương mùa hè.", 0.4],
].map(([name, time, cost, value, desc, kg], i) => ({
  name,
  time,
  cost,
  value,
  desc,
  kg,
  rarity: i < 4 ? "Thường" : i < 6 ? "Không phổ biến" : "Hiếm",
}));
export function restock(s, now) {
  if (now >= s.refill) {
    s.refill = now + 300000;
    s.stock = seeds.map((_, i) =>
      i < 4 ? 15 : i < 6 ? 7 : 2 + Math.floor(Math.random() * 3),
    );
  }
}
export function buy(s, i, n) {
  if (!(
    Number.isInteger(n) &&
    n > 0 &&
    n <= s.stock[i] &&
    n * seeds[i].cost <= s.money
  ))
    return false;
  s.money -= n * seeds[i].cost;
  s.stock[i] -= n;
  s.bag[i] += n;
  return true;
}
export function sell(s, i) {
  const list = i === -1 ? s.goods.splice(0) : s.goods.splice(i, 1);
  const sum = list.reduce((v, p) => v + p.price, 0);
  s.money += sum;
  return sum;
}
