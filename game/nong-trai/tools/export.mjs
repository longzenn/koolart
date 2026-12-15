import { actors } from "./characters.js";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import * as T from "three";
import fs from "node:fs";
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend();
  }
};
async function write(root, name) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry = mergeVertices(o.geometry, 0.00001);
    o.material = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.94,
    });
  });
  const bytes = await new GLTFExporter().parseAsync(root, {
    binary: true,
    onlyVisible: false,
  });
  fs.writeFileSync("art/" + name + ".glb", Buffer.from(bytes));
  console.log(name, bytes.byteLength);
}
await write(actors(), "friends");
import { valley } from "./valley.js";
await write(valley(), "valley");
