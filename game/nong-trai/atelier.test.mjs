import assert from "node:assert/strict";
import fs from "node:fs";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { PerspectiveCamera } from "three";
import { atelier } from "./src/atelier.js";

const { scene } = await new GLTFLoader().parseAsync(
  new Uint8Array(fs.readFileSync("art/friends.glb")).buffer,
  "",
);
const get = (key) => scene.getObjectByName(key);
globalThis.location = { protocol: "http:" };
globalThis.fetch = async (url) => new Response(fs.readFileSync(url));
const update = atelier({ get, girl: get("girl") }, assert.fail);
const camera = new PerspectiveCamera();
camera.position.z = 14;
const hand = get("wrist0").children[0];
const base = hand.geometry;
update(2, true, 2, camera, 0);
for (let i = 0; hand.geometry === base && i < 300; i++) {
  await new Promise((done) => setTimeout(done, 10));
  update(2, true, 2, camera, 0);
}
assert.notEqual(hand.geometry, base);
let count = 0,
  fur = 0;
scene.traverse((o) => {
  if (!o.isMesh) return;
  const g = o.geometry;
  if (g.isInstancedBufferGeometry) {
    fur += g.instanceCount;
    return;
  }
  if (!g.attributes.normal.normalized) return;
  count += g.index.count / 3;
  assert(g.getAttribute("position").count === g.attributes.color.count);
  for (const idx of g.index.array) assert(idx < g.attributes.position.count);
});
assert.equal(count, 1324012);
assert.equal(fur, 55200);
const hair = get("locksRoot").getObjectByProperty(
  "isSkinnedMesh",
  true,
).geometry;
assert.equal(hair.attributes.position.count, hair.attributes.skinWeight.count);
assert.equal(get("cheeks").children[0].geometry.attributes.uv.count, 60810);
update(0, false, 0, camera, 2);
assert.equal(hand.geometry, base);
const coat = get("plush").getObjectByName("Lông nhung");
assert(!coat.visible);
update(1, false, 2, camera, 1);
assert(coat.visible && coat.geometry.instanceCount === 11500);
update(1, true, 0, camera, 0);
assert(!coat.visible);
assert.equal(hand.geometry, base);
console.log(
  "Đã kiểm tra hình học, tóc, khuôn mặt, 55.200 sợi lông và chuyển mức chi tiết.",
);
