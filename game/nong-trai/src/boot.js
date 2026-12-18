import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { assets } from "./materials.js";
import { T } from "./shapes.js";
async function start() {
  if (location.protocol === "file:")
    await new Promise((ok, fail) => {
      const el = document.createElement("script");
      el.src = "art/local.js";
      el.onload = ok;
      el.onerror = fail;
      document.head.append(el);
    });
  const loader = new GLTFLoader(),
    maps = new T.TextureLoader();
  await Promise.all(
    [
      "friends.glb",
      "villagers.glb",
      "valley.glb",
      "surface.png",
      "meadow.png",
      "fibres.png",
    ].map(async (file) => {
      const [name, type] = file.split("."),
        copy = window.localGarden?.[file];
      const url = copy
        ? "data:" +
          (type === "png" ? "image/png" : "model/gltf-binary") +
          ";base64," +
          copy
        : "art/" + file;
      if (type === "glb") assets[name] = (await loader.loadAsync(url)).scene;
      else {
        const m = await maps.loadAsync(url);
        m.wrapS = m.wrapT = T.RepeatWrapping;
        if (name === "meadow") {
          m.colorSpace = T.SRGBColorSpace;
          m.repeat.set(16, 16);
        }
        assets[name] = m;
      }
    }),
  );
  delete window.localGarden;
  await import("./main.js");
  document.querySelector("#opening").remove();
}
start().catch((error) => {
  console.error(error);
  document.querySelector("#opening").textContent =
    "Chưa mở được vườn. Kiểm tra thư mục art và tải lại trang.";
});
