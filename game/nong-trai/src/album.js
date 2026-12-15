const $ = (s) => document.querySelector(s);
function database() {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open("vuon-banh-mi-anh", 1);
    r.onupgradeneeded = () =>
      r.result.createObjectStore("anh", { keyPath: "id" });
    r.onerror = () => reject(r.error);
    r.onsuccess = () => resolve(r.result);
  });
}
async function store(method, key) {
  const db = await database();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(
        "anh",
        method === "getAll" ? "readonly" : "readwrite",
      );
      const req = tx.objectStore("anh")[method](key);
      tx.oncomplete = () => resolve(req.result);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
export function album(w) {
  const box = $("#album"),
    body = $("#pictures"),
    title = $("#caption"),
    back = $("#albumBack");
  let urls = [];
  function url(blob) {
    const u = URL.createObjectURL(blob);
    urls.push(u);
    return u;
  }
  function clean() {
    urls.forEach((u) => URL.revokeObjectURL(u));
    urls = [];
    body.replaceChildren();
  }
  box.onclose = clean;
  $("#albumClose").onclick = () => box.close();
  async function list() {
    clean();
    title.textContent = "Album của Bánh Mì";
    back.hidden = true;
    body.className = "gallery";
    box.showModal();
    try {
      const shots = (await store("getAll")).reverse();
      if (!shots.length)
        body.innerHTML =
          "<p>Chưa có ảnh. Chọn Chụp ảnh để lưu kỷ niệm đầu tiên.</p>";
      for (const shot of shots) {
        const b = document.createElement("button");
        b.innerHTML =
          '<img loading="lazy" alt="Ảnh khu vườn" src="' +
          url(shot.blob) +
          '"><span>' +
          new Date(shot.id).toLocaleDateString("vi-VN") +
          "</span>";
        b.onclick = () => preview(shot, true);
        body.append(b);
      }
    } catch {
      body.textContent = "Không mở được album trên thiết bị này.";
    }
  }
  function preview(shot, saved) {
    clean();
    back.hidden = false;
    back.onclick = list;
    title.textContent = saved ? "Ảnh đã lưu vào album" : "Hãy tải ảnh về máy";
    const src = url(shot.blob),
      name = "Vuon-Banh-Mi-" + shot.id + ".png";
    body.className = "picture";
    body.innerHTML =
      '<img alt="Ảnh vừa chụp" src="' +
      src +
      '"><div><a class="green" download="' +
      name +
      '" href="' +
      src +
      '">Tải ảnh</a><button class="green" id="share">Chia sẻ</button><button id="remove">Xóa</button></div><small>Trên iPhone, chọn Chia sẻ rồi Lưu hình ảnh hoặc nhấn giữ ảnh.</small>';
    const files = [new File([shot.blob], name, { type: "image/png" })];
    $("#share").hidden = !navigator.canShare?.({ files });
    $("#share").onclick = async () => {
      try {
        await navigator.share({ files });
      } catch (e) {
        if (e.name !== "AbortError") title.textContent = "Hãy dùng nút Tải ảnh";
      }
    };
    $("#remove").hidden = !saved;
    $("#remove").onclick = async (e) => {
      if (e.target.textContent === "Xóa") {
        e.target.textContent = "Xác nhận xóa";
        return;
      }
      try {
        await store("delete", shot.id);
        list();
      } catch {
        title.textContent = "Không thể xóa ảnh";
      }
    };
    if (!box.open) box.showModal();
  }
  $("#openAlbum").onclick = list;
  $("#shutter").onclick = async (e) => {
    const b = e.currentTarget;
    b.disabled = true;
    try {
      const shot = { id: Date.now(), blob: await w.capture() };
      if (!shot.blob) throw Error();
      let saved = false;
      try {
        await store("put", shot);
        saved = true;
      } catch {}
      preview(shot, saved);
    } catch {
      title.textContent = "Chưa chụp được ảnh";
      clean();
      body.textContent = "Hãy thử lại sau khi tắt làm mờ nền.";
      if (!box.open) box.showModal();
    } finally {
      b.disabled = false;
    }
  };
}
