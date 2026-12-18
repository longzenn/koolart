import assert from "node:assert/strict";
import {
  homestead,
  calendar,
  dishes,
  people,
  requests,
  events,
  schedule,
} from "./src/homestead.js";
const s = {
  day: 1,
  pref: {},
  money: 1000,
  pate: { love: 4 },
  bag: Array(8).fill(0),
  goods: [],
};
const f = homestead(s);
assert.deepEqual(calendar(s).fest, [0, 4]);
assert.equal(f.h.mail[0], 0);
assert(f.lucky());
assert(!f.lucky());
const previous = JSON.stringify(s);
assert(!f.cook([0, 1]));
assert(!f.cook([0, 8, 9]));
assert.equal(previous, JSON.stringify(s));
for (let i = 0; i < 8; i++) {
  for (let j = 0; j < 12; j++) s.goods.push({ i, price: 17, tags: [] });
}
s.goods.unshift({ i: 0, price: 980, tags: ["Vàng"] });
for (let k = 0; k < 6; k++) for (let j = 0; j < 7; j++) assert(f.buy(k));
for (const [name, items] of dishes) assert(f.cook([...items].reverse()), name);
assert.equal(s.goods[0].price, 980);
assert.equal(f.h.known.length, 12);
assert(f.use(1, "show"));
assert(f.h.meals[1].shown);
assert(f.use(0, "feed"));
assert.equal(s.pate.love, 11);
assert(f.use(0, "give", 4));
assert.equal(f.h.bonds[4], 3);
assert(f.use(0, "sell"));
assert.equal(f.h.meals.length, 9);
for (let day = 1; day <= 12; day++) {
  s.day = day;
  f.daily();
  assert.equal(calendar(s).season, Math.floor((day - 1) / 3));
  if (day <= 5) {
    assert(f.deliver(day - 1));
    assert(!f.deliver(day - 1));
  }
  for (const k of calendar(s).fest) {
    if (f.h.won[k]) continue;
    const id = events[k][1];
    assert(f.cook(dishes[id][1]));
    assert(f.use(f.h.meals.length - 1, "offer", k));
    assert(!f.use(0, "offer", k));
  }
}
assert.equal(s.bag[7], 6);
const restored = homestead(JSON.parse(JSON.stringify(s)));
assert.deepEqual(restored.h, s.home);
s.day = 13;
f.daily();
assert(f.lucky());
for (let i = 0; i < people.length; i++) {
  assert.equal(schedule(i, 9), 0);
  assert.equal(schedule(i, 16), 1);
  assert.equal(schedule(i, 22), 2);
}
console.log(
  "Đã kiểm tra 12 món, 5 cư dân, thư, tủ bếp, quà, 4 mùa và 6 lễ hội.",
);
// Exercise an old save without any 5.0 fields.
const { load, save } = await import("./src/storage.js");
let record;
globalThis.localStorage = {
  getItem() {
    return record;
  },
  setItem(key, v) {
    record = v;
  },
};
const old = load(Date.now());
old.day = 8;
old.pate = { love: 27, wear: { bag: true } };
old.money = 503;
old.decor = { styles: [1, 0, 2] };
old.tasks = [{ goal: 10, progress: 3 }];
save(old);
const current = load(Date.now()),
  next = homestead(current);
next.cook([12, 13]);
next.use(0, "show");
save(current);
const back = load(Date.now());
for (const k of [
  "level",
  "money",
  "bag",
  "pate",
  "plots",
  "tasks",
  "decor",
  "book",
])
  assert.deepEqual(old[k], back[k]);
assert.equal(back.home.meals[0].shown, true);
assert.equal(calendar(back).season, 2);
console.log(
  "Vườn cũ, nhiệm vụ, trang trí, Pate và kệ bếp được giữ sau khi tải lại.",
);
// Baked decorations require matching position, normal and UV attributes.
globalThis.innerHeight = 720;
const { festivals } = await import("./src/festivals.js");
const { scene } = await import("./src/shapes.js");
const change = festivals({ material: {} }, { children: [] });
for (const season of [0, 1, 2, 3, 0]) {
  change(season, 21, 0, false, { x: 0, z: 0 }, 1);
  scene.traverseVisible((o) => {
    if (o.isMesh) assert(o.geometry.attributes.position.count > 0);
  });
}
console.log("Đã dựng thử các mô hình trang trí cả bốn mùa.");
