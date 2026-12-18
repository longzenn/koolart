import assert from "node:assert/strict";
import { game } from "./src/game.js";
globalThis.localStorage = {
  getItem() {
    return this.v;
  },
  setItem(k, v) {
    this.v = v;
  },
};
let t = 1000000,
  g = game(() => {}, t);
const run = (a, i, n = 1) => g.act(a, i, n, t);
g.s.tasks = ["buy", "water", "pick"].map((id) => ({
  id,
  goal: 1,
  progress: 0,
  xp: 10,
  coins: 50,
}));
run("buy", 0);
assert.equal(g.s.money, 172);
run("plant", 7, 0);
t += 2000;
run("water", 7);
run("water", 7);
assert.equal(g.s.plots[7].end - t, 21000);
g = game(() => {}, (t += 22000));
run("pick", 7);
assert(g.s.goods[0].tags.includes("Ướt"));
assert.equal(Object.keys(g.s.book).length, 1);
const v = g.s.goods[0].price;
run("sell", -1);
assert.equal(g.s.money, 172 + v);
for (let i = 0; i < 3; i++) {
  run("claim", i);
  run("claim", i);
}
assert.equal(g.s.level, 2);
assert.equal(g.s.money, 472 + v);
g.tick((t += 1440000));
assert.equal(g.s.day, 2);
assert(g.s.tasks.every((q) => !q.progress));
console.log("OK");
// A watermelon crosses into night and rain while the browser is closed.
localStorage.v = null;
t = 5000000;
g = game(() => {}, t);
g.s.bag[6] = 1;
t += 670000;
run("plant", 8, 6);
g = game(() => {}, (t += 330000));
assert(g.s.plots[8].moon && g.s.plots[8].wet);
const tags = g.s.plots[8].tags.join();
run("pick", 8);
assert.equal(g.s.goods[0].tags.join(), tags);
const balance = g.s.money;
run("buy", 7, 999);
assert.equal(g.s.money, balance);
const count = g.s.bag[0];
run("plant", 8, 0);
run("dig", 8);
assert.equal(g.s.bag[0], count);
assert(!g.s.plots[8]);
console.log("Đã kiểm tra biến thể khi đóng vườn, giới hạn mua và hoàn hạt.");
