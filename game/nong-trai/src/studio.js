// The guide and PNG share the same centred crop.
export function studio(camera) {
  const $ = (id) => document.getElementById(id);
  const panel = $("optics"),
    frame = $("crop");
  let ratio = 0;
  function fit() {
    const w = innerWidth,
      h = innerHeight;
    ratio = Number($("ratio").value);
    frame.style.width = (ratio ? Math.min(w, h * ratio) : w) + "px";
    frame.style.height = (ratio ? Math.min(h, w / ratio) : h) + "px";
    frame.classList.toggle("grid", $("thirds").checked);
    frame.hidden = !ratio && !$("thirds").checked;
  }
  function update() {
    camera.zoom = Number($("focal").value) / 35;
    camera.updateProjectionMatrix();
    fit();
  }
  $("lens").onclick = () => (panel.hidden = !panel.hidden);
  panel.oninput = update;
  panel.onchange = update;
  window.addEventListener("resize", fit);
  const focus = { x: -1, y: 0 };
  return {
    focus,
    get tone() {
      return +$("tone").value;
    },
    get exposure() {
      return 2 ** Number($("light").value);
    },
    get spin() {
      return $("spin").checked;
    },
    reset() {
      panel.hidden = true;
      panel.reset();
      focus.x = -1;
      update();
    },
    export(canvas, resolve) {
      if (!ratio) return canvas.toBlob(resolve, "image/png");
      const out = document.createElement("canvas"),
        { width: w, height: h } = canvas;
      out.width = Math.round(Math.min(w, h * ratio));
      out.height = Math.round(Math.min(h, w / ratio));
      out
        .getContext("2d")
        .drawImage(
          canvas,
          -Math.floor((w - out.width) / 2),
          -Math.floor((h - out.height) / 2),
        );
      out.toBlob(resolve, "image/png");
    },
  };
}
