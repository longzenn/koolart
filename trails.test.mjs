import assert from "node:assert/strict";
import { places, blocked, ground } from "./src/trails.js";
// Flood fill the walkable map on a quarter-unit grid, without fast travel.
function reachable(wall) {
  const cells = new Set(),
    queue = [[0, 2]];
  for (let i = 0; i < queue.length; i++) {
    const [x, z] = queue[i];
    for (const [u, v] of [
      [x + 0.25, z],
      [x - 0.25, z],
      [x, z + 0.25],
      [x, z - 0.25],
    ]) {
      const key = u + "|" + v;
      if (cells.has(key) || wall(u, v)) continue;
      cells.add(key);
      queue.push([u, v]);
    }
  }
  return cells;
}
const cells = reachable(blocked);
for (const [name, x, z] of places) {
  assert(!blocked(x, z), name);
  assert(cells.has(Math.round(x * 4) / 4 + "|" + Math.round(z * 4) / 4), name);
  assert(!blocked(x + (z === 17 ? 0.65 : 1), z + 0.49), "Pate · " + name);
}
for (let z = 2; z < 28; z += 0.25) assert(!blocked(0, z));
for (let x = -17; x <= 0; x += 0.25) assert(!blocked(x, 4.9));
assert(blocked(-13, 1) && blocked(4, 17));
assert(ground(0, 17) > 0.8 && ground(-13, 4.9) > 0.4 && ground(0, 25) === 0);
console.log(
  "Đã kiểm tra đường đi bộ tới cả tám điểm và hai cầu.",
  cells.size,
  "ô mẫu",
);
