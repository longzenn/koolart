import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { plant } from "./src/plants.js";
import { meadow } from "./src/meadow.js";
import { T, scene } from "./src/shapes.js";
const file = await readFile("art/villagers.glb");
const glb = await new GLTFLoader().parseAsync(
  file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength),
  "",
);
for (let i = 0; i < 5; i++) {
  for (const name of ["Body", "FootL", "FootR", "ArmL", "ArmR"]) {
    const obj = glb.scene.getObjectByName("V" + i + name);
    assert.ok(obj?.isMesh, name);
    for (const key of ["position", "normal", "color"])
      assert.ok(
        obj.geometry.attributes[key]?.array.every(Number.isFinite),
        name + key,
      );
  }
}
for (let i = 0; i < 8; i++)
  for (let stage = 0; stage < 4; stage++)
    for (const detail of [true, false]) {
      const obj = plant({ i, metal: "Bạc", wet: true }, stage, detail);
      const bounds = new T.Box3().setFromObject(obj);
      assert.ok(
        !bounds.isEmpty() && bounds.max.toArray().every(Number.isFinite),
      );
    }
const c = new T.PerspectiveCamera(),
  update = meadow(),
  start = scene.children.length;
update(c, 0, 0, false);
assert.ok(scene.children.length > start);
c.position.set(100, 0, 100);
update(c, 1, 2, true);
assert.equal(scene.children.length, start);
console.log("Đạt 25 phần mô hình, 64 mẫu cây và kiểm tra thu hồi cụm cỏ.");
