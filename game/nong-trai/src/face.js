import { T } from "./shapes.js";
// Hand-painted expression states share one texture, redrawn only on a change.
export function expressions(mesh) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d"),
    map = new T.CanvasTexture(canvas);

  map.colorSpace = T.SRGBColorSpace;
  const mat = (mesh.material = new T.MeshLambertMaterial({ map }));
  mat.emissiveMap = map;
  mat.emissive.setRGB(0.23, 0.2, 0.21);
  mesh.receiveShadow = false;
  function oval(x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  function stroke(d, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke(new Path2D(d));
  }
  function paint(d, c) {
    ctx.fillStyle = c;
    ctx.fill(new Path2D(d));
  }
  const brown = "#482027";
  let previous = "";
  return function draw(blink, yawn, joy, wink) {
    const state = wink
      ? "wink"
      : joy
        ? "laugh"
        : yawn > 0.34
          ? "yawn"
          : blink > 0.66
            ? "shut"
            : blink > 0.26
              ? "half"
              : "open";
    const size = mesh.userData.faceSize || 512;
    if (size !== canvas.width) {
      canvas.width = canvas.height = size;
      ctx.scale(size / 512, size / 512);
      map.dispose();
      previous = "";
    }
    if (previous === state) return;
    previous = state;
    map.needsUpdate = true;
    const skin = ctx.createRadialGradient(256, 284, 69, 256, 248, 237);
    skin.addColorStop(0, "#ffe4c6");
    skin.addColorStop(0.62, "#ffdbb9");
    skin.addColorStop(1, "#f7b49c");
    ctx.fillStyle = skin;
    ctx.fillRect(0, 0, 512, 512);
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(256, 266);
      ctx.scale(side, 1);
      ctx.save();
      ctx.translate(144, 48);
      ctx.scale(1, 0.58);
      const blush = ctx.createRadialGradient(0, 0, 0, 0, 0, 69);
      blush.addColorStop(0, "#ff8998");
      blush.addColorStop(0.52, "#ff99a192");
      blush.addColorStop(1, "#ffa7a100");
      oval(0, 0, 70, 70, blush);
      ctx.restore();
      for (let k = 0; k < 3; k++)
        stroke("M" + (133 + k * 12) + " 44 l-4 10", "#ee7778", 3);
      oval(167, 39, 5, 3, "#ffe1cf");
      stroke("M66 -64 Q94 -83 118 -66", "#9a5035", 7);
      if (
        state === "shut" ||
        state === "yawn" ||
        state === "laugh" ||
        (wink && side === -1)
      ) {
        stroke("M57 8 Q89 -30 123 5 L134 1", brown, 9);
      } else {
        ctx.save();
        ctx.translate(91, 0);
        ctx.scale(1, state === "half" ? 0.51 : 1);
        oval(0, 2, 39, 44, "#fffbf3");
        const iris = ctx.createLinearGradient(0, -46, 0, 42);
        iris.addColorStop(0, "#2c161e");
        iris.addColorStop(0.48, "#542229");
        iris.addColorStop(0.88, "#bc6434");
        iris.addColorStop(1, "#eda74b");
        oval(-3, 1, 34, 43, brown);
        oval(-3, 0, 31, 40, iris);
        oval(-4, -5, 21, 29, "#34151d");
        paint(
          "M-40 0C-40 -45 4 -66 37 -35 Q45 -31 52 -42 Q51 -28 41 -23 Q49 -20 54 -25 Q50 -13 38 -13 L39 0 C23 -46 -21 -44 -40 0",
          brown,
        );
        oval(-14 * side, -16, 11, 12, "white");
        oval(11 * side, 13, 5.8, 6, "#fff8d9");
        oval(-7 * side, 29, 7.5, 3.5, "#ffbd72");
        ctx.restore();
      }
      ctx.restore();
    }
    oval(256, 308, 6, 3.5, "#eeab91");
    if (state === "yawn") oval(256, 345, 13, 18, "#943f43");
    else if (joy || wink) {
      paint("M218 330 Q256 339 294 330 C287 383 226 383 218 330", "#702531");
      paint("M231 353Q256 338 281 353Q256 383 231 353", "#ff8994");
    } else stroke("M227 334 C241 355 270 355 285 334", "#883737", 7.5);
  };
}
