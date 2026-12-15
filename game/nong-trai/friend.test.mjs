import assert from "node:assert/strict";
import { friendship, outfits } from "./src/friend.js";
const s = {
  goods: [{ i: 2 }, { i: 1 }, { i: 0 }],
  money: 180,
  bag: Array(8).fill(0),
};
let stored;
const f = friendship(
  s,
  () => (stored = structuredClone(s)),
  () => 0.1,
);
assert.equal(f.hello(new Date(2026, 11, 15, 4)), false);
assert(f.hello(new Date(2026, 11, 15, 7)));
assert(!f.hello(new Date(2026, 11, 15, 11)));
assert(f.claim());
assert(!f.claim());
assert.equal(s.bag[1], 1);
assert(!f.walk(41));
assert(f.walk(1));
assert(f.claim());
assert.equal(s.bag[0], 1);
assert.equal(f.action("pet").points, 1);
assert.equal(f.action("hug").points, 2);
assert(!f.action("eat", 0));
assert(!f.action("eat", 3));
assert.equal(f.action("eat", 1).points, 4);
assert.equal(f.action("eat", 1).points, 5);
assert.deepEqual(s.goods, [{ i: 2 }]);
f.wear("coat");
assert(!s.pate.wear.coat);
for (let i = 0; i < 10; i++) f.action("hug");
for (const [k] of outfits) {
  f.wear(k);
  assert(s.pate.wear[k]);
}
const reloaded = friendship(stored, () => {});
assert(reloaded.hello(new Date(2035, 5, 12, 9)));
assert.equal(reloaded.p.love, 32);
assert.deepEqual(reloaded.p.wear, s.pate.wear);
console.log("Đạt kiểm tra tình cảm, quà, món ăn, phụ kiện và ngày trở lại.");
