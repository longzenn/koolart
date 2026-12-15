import { seeds } from "./shop.js";
import { outfits } from "./friend.js";
export const supplies = [
  "Trứng",
  "Bột mì",
  "Đường",
  "Sữa",
  "Lúa mì",
  "Mật ong",
];
export const costs = [6, 5, 4, 8, 7, 10];
export const ingredients = [...seeds.map((v) => v.name), ...supplies];
export const dishes = [
  ["Bánh cà rốt", [0, 8, 9]],
  ["Mứt dâu", [1, 10]],
  ["Bánh việt quất", [3, 11, 9]],
  ["Súp bí ngô", [5, 11]],
  ["Kem đào", [7, 11]],
  ["Nước ép mùa hè", [6, 1]],
  ["Bánh mì mật ong", [12, 13]],
  ["Sữa dâu", [1, 11], "Một quả đỏ có hạt li ti và một ly trắng muốt."],
  ["Bánh ngô", [4, 8, 9], "Bắp vàng, trứng gà và một loại bột trắng."],
  ["Súp cà chua", [2, 11], "Quả đỏ trong vườn rau, thêm một chút sữa."],
  ["Sinh tố tím", [3, 1, 11], "Hai loại quả mọng trộn cùng sữa."],
  [
    "Bánh trăng mật",
    [8, 9, 13],
    "Trứng tròn như trăng, bột trắng và chút ngọt từ ong.",
  ],
];
export const people = [
  [
    "Bà Mabel",
    "Chủ tiệm hạt giống",
    "Bà giữ một hạt đậu trong túi áo từ hồi còn bé. Đêm trăng tròn, nó khe khẽ ngân nga.",
    "Bà trồng hạt đậu ấy cạnh giếng. Sáng ra, mỗi chiếc lá đọng một giọt nước có mùi dâu!",
    "Cây đậu đã ra hai hạt. Một hạt cho cháu, một hạt bà dành cho mùa xuân tới.",
    3,
    "#9c67ae",
    "#eee0d3",
    6,
  ],
  [
    "Ông Oliver",
    "Thợ mộc",
    "Ông ít nói, nhưng nghe tiếng gõ là biết khúc gỗ nào hợp làm ghế.",
    "Chiếc ghế đầu tiên ông đóng bị lệch một chân. Mèo nhà ông lại thích nó bập bênh.",
    "Giờ ông đóng riêng cho nó một chiếc ghế đu. Nó vẫn thích chiếc ghế cũ hơn!",
    0,
    "#438c88",
    "#a26547",
    5,
  ],
  [
    "Cô Lily",
    "Chủ tiệm hoa",
    "Hồi nhỏ cô hay gửi những lá thư chỉ có cánh hoa ép khô.",
    "Một lần, cô nhận lại một phong thư đầy hạt hướng dương. Trên bìa có dấu chân thỏ.",
    "Cô vẫn để dành bó hướng dương đầu mùa cho người bạn tai dài bí ẩn ấy.",
    7,
    "#e97486",
    "#8e4631",
    7,
  ],
  [
    "Chú Theo",
    "Người đưa thư",
    "Chú nhớ mọi ngõ nhỏ nhờ mùi bánh thoảng qua từng khung cửa.",
    "Một hôm có lá thư ghi người nhận là bạn thỏ thích cà rốt. Đố cháu chú ghé nhà ai?",
    "Pate ký nhận bằng cả bốn dấu chân. Chú cất tờ giấy đó trong túi áo đến giờ.",
    6,
    "#4274b4",
    "#4d3029",
    5,
  ],
  [
    "Bé Momo",
    "Bạn hàng xóm",
    "Tớ đang vẽ bản đồ kho báu. Cậu đừng nói cho Pate biết nhé!",
    "Từ đài phun nước đi về phía cầu gỗ, tìm ba chú vịt. Đó là manh mối đầu tiên.",
    "Kho báu là một buổi dã ngoại ở hồ sen. Có cậu và Pate thì vui hơn cả rương vàng!",
    1,
    "#e89636",
    "#503035",
    8,
  ],
];
export const requests = [
  [
    2,
    1,
    5,
    "Ngày mai là sinh nhật bà Mabel. Bánh Mì giúp cô hái 5 quả dâu tây để làm bánh nhé!",
  ],
  [
    1,
    5,
    1,
    "Ông muốn khắc một chiếc đèn. Cháu tìm giúp ông một quả bí ngô tròn xinh nhé!",
  ],
  [4, 0, 3, "Ba bạn thỏ sắp đến chơi. Tụi mình chuẩn bị ba củ cà rốt nhé!"],
  [
    3,
    6,
    1,
    "Trưa nay chú đi phát thư ở đồi hoa. Cho chú xin một quả dưa hấu chia với các bạn nhé!",
  ],
  [
    0,
    3,
    2,
    "Bà muốn nhuộm hai dải ruy băng tím. Cháu mang cho bà hai quả việt quất được không?",
  ],
];
export const seasons = ["Xuân", "Hạ", "Thu", "Đông"];
export const events = [
  [
    "Lễ hội hoa",
    0,
    "Mời cả làng cùng thưởng thức bánh cà rốt dưới tán anh đào.",
  ],
  ["Lễ hội trái cây", 5, "Mang một ly nước ép mùa hè đến tiệc ngoài trời."],
  ["Lễ hội bí ngô", 3, "Góp một bát súp nóng cho bữa tối ở quảng trường."],
  ["Giáng sinh", 6, "Đặt bánh mì mật ong dưới cây thông cho ông già Noel."],
  ["Tết", 1, "Góp một lọ mứt dâu vào khay bánh ngày Tết."],
  ["Trung thu", 11, "Rước đèn ông sao và chia bánh trăng mật với Momo."],
];
export function calendar(s) {
  const day = s.day - 1,
    season = s.pref.season < 0 ? Math.floor(day / 3) % 4 : s.pref.season;
  return {
    season,
    year: Math.floor(day / 12) + 1,
    fest: [season, ...(season === 0 ? [4] : season === 2 ? [5] : [])],
  };
}
export function homestead(s) {
  s.pref.season ??= -1;
  const h = (s.home ??= {
    stock: [2, 2, 2, 2, 2, 2],
    known: [],
    meals: [],
    bonds: [0, 0, 0, 0, 0],
    mail: [],
    last: 0,
    won: {},
    restock: 0,
  });
  function daily() {
    if (h.last >= s.day) return;
    const id = h.last ? (h.pointer ?? 1) : 0;
    if (!h.mail.includes(id)) {
      h.mail.push(id);
      h.unread = true;
    }
    h.pointer = (id + 1) % requests.length;
    h.last = s.day;
    h.left = Array(6).fill(8);
    if (h.year !== calendar(s).year) {
      h.year = calendar(s).year;
      h.won = {};
    }
  }
  daily();
  const crops = (i) =>
    s.goods.filter((g) => g.i === i).sort((a, b) => a.price - b.price);
  const count = (i) => (i < 8 ? crops(i).length : h.stock[i - 8]);
  function buy(j) {
    if (!h.left[j] || s.money < costs[j]) return false;
    s.money -= costs[j];
    h.left[j]--;
    h.stock[j]++;
    return true;
  }
  const code = (a) => [...a].sort((x, y) => x - y).join(",");
  const match = (list) =>
    dishes.findIndex(([, items]) => code(items) === code(list));
  function cook(list) {
    const id = match(list);
    if (id < 0 || list.some((i) => !count(i))) return false;
    let value = 0;
    for (const i of list) {
      if (i >= 8) {
        h.stock[i - 8]--;
        value += costs[i - 8];
      } else {
        const g = crops(i)[0];
        value += g.price;
        s.goods.splice(s.goods.indexOf(g), 1);
      }
    }
    h.meals.push({ id, price: Math.ceil(value * 1.25) + 8, shown: false });
    if (!h.known.includes(id)) h.known.push(id);
    return true;
  }
  function use(index, way, to) {
    const m = h.meals[index];
    if (!m) return;
    if (way === "show") {
      m.shown = !m.shown;
      return m.shown ? "Đã đặt món lên kệ bếp." : "Đã cất món vào giỏ.";
    }
    let msg;
    if (way === "sell") {
      s.money += m.price;
      msg = "Đã bán " + dishes[m.id][0] + " · +" + m.price + " xu";
    } else if (way === "feed") {
      const n = m.id === 0 ? 7 : 5,
        before = s.pate.love;
      s.pate.love += n;
      msg =
        "Pate ăn ngon lành! +" +
        n +
        " tim" +
        outfits
          .filter((a) => before < a[2] && s.pate.love >= a[2])
          .map((a) => " · Mở " + a[1])
          .join("");
    } else if (way === "give" && people[to]) {
      const fav = people[to][5] === m.id,
        n = fav ? 3 : 1;
      h.bonds[to] += n;
      msg =
        people[to][0] +
        (fav ? " thích món này nhất!" : " cảm ơn Bánh Mì!") +
        " +" +
        n +
        " tim";
    } else if (
      way === "offer" &&
      calendar(s).fest.includes(to) &&
      !h.won[to] &&
      events[to][1] === m.id
    ) {
      h.won[to] = true;
      s.money += m.price + 50;
      s.bag[7]++;
      msg = "Cảm ơn Bánh Mì! +" + (m.price + 50) + " xu và 1 hạt Đào";
    } else return;
    h.meals.splice(index, 1);
    return msg;
  }
  function deliver(id) {
    if (!h.mail.includes(id)) return;
    const [who, i, n] = requests[id],
      items = crops(i).slice(0, n);
    if (items.length < n) return;
    s.goods = s.goods.filter((v) => !items.includes(v));
    const money = items.reduce((a, g) => a + g.price, 35);
    s.money += money;
    h.bonds[who] += 2;
    h.mail.splice(h.mail.indexOf(id), 1);
    return people[who][0] + " đã nhận được quà! +" + money + " xu · +2 tim";
  }
  function lucky() {
    if (h.won.lucky || calendar(s).season !== 0) return;
    h.won.lucky = true;
    s.money += 68;
    s.bag[1] += 2;
    return "Mừng tuổi Bánh Mì 68 xu và 2 hạt Dâu tây!";
  }
  return { h, daily, crops, count, buy, match, cook, use, deliver, lucky };
}
export function schedule(i, hour) {
  const start = people[i][8];
  return hour < start || hour >= 18 + i * 0.38
    ? 2
    : hour < 12 + i * 0.46
      ? 0
      : 1;
}
