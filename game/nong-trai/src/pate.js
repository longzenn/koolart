import { T, group, ball, line, bake, scene } from "./shapes.js";
import { friendship, outfits } from "./friend.js";
import { icon } from "./icons.js";
import { seeds } from "./shop.js";
const $ = (s) => document.querySelector(s);
export function companion(s, cast, save, notify, setView) {
  const { p, hello, walk, claim, action, wear } = friendship(s, save);
  const { get, girl, pet, bunny, arms, head } = cast;
  const food = group(scene),
    carrot = group(food),
    berry = group(food);
  const point = new T.Vector3();
  for (const item of [carrot, berry]) {
    if (item === carrot) {
      for (let i = 0; i < 8; i++)
        ball(
          item,
          "#ff8426",
          0,
          -0.172 + i * 0.04,
          0,
          0.024 + i * 0.012,
          0.075,
          0.025 + i * 0.012,
        );
    } else {
      ball(item, "#ea3b50", 0, 0, 0, 0.127, 0.154, 0.121);
      for (let i = 0; i < 12; i++)
        ball(
          item,
          "#ffd66b",
          0.109 * Math.sin(i * 2.4),
          0.078 * Math.sin(i),
          0.108 * Math.cos(i * 2.4),
          0.014,
        );
    }
    for (let j = -1; j < 2; j++)
      ball(item, "#79ad33", j * 0.069, 0.19, 0, 0.046, 0.092, 0.04).rotation.z =
        -j * 0.75;
    bake(item);
  }
  const heartShape = new T.Shape();
  heartShape.moveTo(0, 0.05);
  heartShape.bezierCurveTo(-0.1, 0.19, -0.25, 0.04, 0, -0.14);
  heartShape.bezierCurveTo(0.25, 0.04, 0.1, 0.19, 0, 0.05);
  const heart = new T.Mesh(
    new T.ShapeGeometry(heartShape),
    new T.MeshBasicMaterial({
      color: 0xff5579,
      side: T.DoubleSide,
      transparent: true,
    }),
  );
  scene.add(heart);
  const ui = $("#friend"),
    menu = $("#friendMenu"),
    text = $("#pateText");
  let kind = "",
    then = -100,
    tab = "home",
    active = false,
    chosen = -1,
    turnBack = false;
  const refresh = () => $("#paw").classList.toggle("dot", p.mail.length > 0);
  const main = () =>
    '<button data-p="pet">Vuốt ve</button><button data-p="hug">Ôm Pate</button><button data-p="food">Cho ăn</button><button data-p="closet">Tủ đồ</button>';
  function panel(message) {
    refresh();
    const next = outfits.find(([, , n]) => p.love < n);
    $("#bond").textContent = "♥ " + p.love + (next ? " / " + next[2] : "");
    $("#bondBar").style.width =
      Math.min(100, (p.love / (next?.[2] || 32)) * 100) + "%";
    $("#gift").hidden = !p.mail.length;
    $("#gift").textContent = "Mở quà · " + p.mail.length;
    const back = '<button data-p="home">‹ Trở về</button>';
    if (tab === "food") {
      const choices = s.goods
        .map((g, i) => ({ ...g, index: i }))
        .filter((g) => g.i <= 1)
        .sort((a, b) => a.price - b.price);
      message ??= choices.length
        ? "Chọn một món trong giỏ để mời Pate."
        : "Hãy hái cà rốt hoặc dâu tây cho Pate nhé!";
      menu.innerHTML =
        back +
        (s.home?.meals.length
          ? '<button data-p="cooked">Món trong bếp · ' +
            s.home.meals.length +
            "</button>"
          : "") +
        choices
          .map(
            (g) =>
              '<button data-p="choose" data-index="' +
              g.index +
              '">' +
              icon(g.i) +
              "<span>" +
              seeds[g.i].name +
              " · " +
              g.price +
              " xu<small>" +
              (g.tags.join(" · ") || "Thường") +
              "</small></span></button>",
          )
          .join("");
    } else if (tab === "confirm") {
      const g = s.goods[chosen];
      message =
        "Dùng 1 " +
        seeds[g.i].name +
        " " +
        g.tags.join(" · ") +
        " trị giá " +
        g.price +
        " xu?";
      menu.innerHTML =
        '<button data-p="food">Hủy</button><button data-p="eat">Cho Pate ăn</button>';
    } else if (tab === "closet") {
      message ??= "Chạm phụ kiện để mặc hoặc tháo. Kéo trên cảnh để xoay xem.";
      menu.innerHTML =
        back +
        outfits
          .map(
            ([id, title, min]) =>
              '<button data-p="wear" data-id="' +
              id +
              '" ' +
              (p.love < min ? "disabled" : "") +
              ">" +
              title +
              "<small>" +
              (p.love < min
                ? min + " ♥"
                : p.wear[id]
                  ? "Đang mặc"
                  : "Mặc thử") +
              "</small></button>",
          )
          .join("");
    } else {
      menu.innerHTML = main();
      message ??= p.mail.length
        ? p.mail[0].morning
          ? "Bánh Mì ơi, tối qua Pate tìm thấy một hạt giống kỳ lạ dưới gốc anh đào. Mình thử trồng xem sao nhé!"
          : "Có quà trong túi Pate đấy!"
        : next
          ? "Thêm " +
            (next[2] - p.love) +
            " tim để mở " +
            next[1].toLowerCase() +
            "."
          : "Bánh Mì và Pate là đôi bạn thân thiết!";
    }
    text.textContent = message;
  }
  function open() {
    if (active) return;
    active = true;
    tab = "home";
    then = -100;
    turnBack = false;
    setView(10);
    document.body.classList.add("caring");
    panel();
  }
  function close() {
    if (!active) return;
    active = false;
    then = -100;
    bunny.scale.setScalar(1);
    document.body.classList.remove("caring");
    setView(0);
  }
  $("#paw").onclick = open;
  function touch(a) {
    const now = performance.now() / 1000;
    if (a === "pet" && (tab !== "home" || now - then < 0.65)) return;
    const g = s.goods[chosen];
    const result = action(a, chosen);
    if (!result) return;
    kind = a;
    then = now;
    tab = "home";
    if (a === "eat") {
      carrot.visible = g.i === 0;
      berry.visible = !carrot.visible;
    }
    let message =
      a === "pet"
        ? "Pate thích được xoa đầu!"
        : a === "hug"
          ? "Một cái ôm thật ấm!"
          : carrot.visible
            ? "Cà rốt giòn tan, món Pate thích nhất!"
            : "Dâu ngọt lịm, Pate mê lắm!";
    panel(
      message +
        " +" +
        result.points +
        " ♥" +
        result.unlocked.map(([, name]) => " · Mở khóa " + name).join(""),
    );
  }
  ui.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const { p: a, id, index } = b.dataset;
    if (a === "exit") return close();
    if (a === "cooked") {
      close();
      document.querySelector("[data-page=kitchen]").click();
      document.querySelector('[data-home=tab][data-arg="3"]').click();
      return;
    }
    if (a === "gift") {
      turnBack = false;
      tab = "home";
      then = performance.now() / 1000;
      kind = "gift";
      panel(claim());
      return;
    }
    if (["eat", "pet", "hug"].includes(a)) return touch(a);
    if (a === "wear") {
      wear(id);
      turnBack = id === "bag" && p.wear[id];
      panel();
      return;
    }
    if (a === "choose") {
      chosen = +index;
      tab = "confirm";
    } else tab = a;
    turnBack = false;
    panel();
  };
  if (hello())
    setTimeout(
      () => notify("Bánh Mì ơi, Pate tìm thấy hạt giống lạ dưới gốc anh đào!"),
      1100,
    );
  refresh();
  let previous = null;
  function update(t, dt, view, walking) {
    for (const [id] of outfits) get(id).visible = !!p.wear[id];
    get("bow").visible = !p.wear.bow2;
    if (walking && !view && previous) {
      const d = previous.distanceTo(girl.position);
      if (d < 0.8 && walk(d)) {
        notify("Pate vừa tìm được một túi hạt bí mật!");
        refresh();
        cast.celebrate();
      }
    }
    if (!previous) previous = new T.Vector3();
    previous.copy(girl.position);
    const posing = view === 12;
    const age = posing ? 1 : t - then,
      u =
        T.MathUtils.smoothstep(age, 0, 0.54) *
        (1 - T.MathUtils.smoothstep(age, 2, 2.65));
    const happy = posing || (active && age < 2.65 && kind !== "gift");
    const surprise = active && kind === "gift" && age < 2.12;
    get("joy").visible = happy;
    get("shock").visible = surprise;
    get("bunEyes").visible = !happy;
    get("bunEyes").scale.x = surprise ? 1.26 : 1;
    food.visible = active && kind === "eat" && u > 0.02;
    heart.visible = happy && !posing;
    if (!active && !posing) return;
    const cuddle = posing || kind === "hug" ? u : 0,
      pat = !posing && kind === "pet" ? u : 0;
    const outfit = active && tab === "closet";
    girl.position.set(-0.49, 0, 2.73);
    girl.rotation.y = 0.24 * (1 - cuddle);
    pet.position.set(
      0.633 - 1.122 * cuddle,
      0.365 * cuddle,
      2.88 + 0.245 * cuddle,
    );
    pet.rotation.y = active && turnBack ? Math.PI : -0.16 * (1 - cuddle);
    bunny.scale.setScalar((1 - 0.28 * cuddle) * (outfit ? 1.29 : 1));
    bunny.position.set(
      0,
      happy && !cuddle && !pat ? 0.069 * Math.abs(Math.sin(age * 7)) : 0,
      0,
    );
    bunny.rotation.z = outfit
      ? 0.03 * Math.sin(t * 2)
      : -0.16 * Math.cos(t * 2) * (1 - u) + 0.081 * Math.sin(t * 7) * pat;
    head.rotation.z = -0.14 * cuddle - 0.104 * pat;
    head.rotation.x = 0.068 * cuddle + 0.105 * pat - 0.063;
    if (cuddle > 0)
      arms.forEach(({ shoulder, elbow }, j) => {
        const side = j ? 1 : -1;
        shoulder.rotation.z = side * 0.44;
        shoulder.rotation.x = -0.11 - 0.71 * cuddle;
        elbow.rotation.x = -0.54 * cuddle;
        elbow.rotation.z = -side * 0.72 * cuddle;
      });
    if (pat > 0) {
      arms[1].shoulder.rotation.z += pat * 0.67;
      arms[1].elbow.rotation.z -= pat * 0.21;
      arms[1].shoulder.rotation.x =
        -0.28 * pat + 0.153 * pat * Math.sin(age * 12);
      pet.position.x -= 0.322 * pat;
    }
    if (food.visible) {
      food.position.set(
        0.032 + 0.54 * u,
        0.813 - 0.365 * u + 0.04 * Math.cos(age * 17),
        3.29,
      );
      food.rotation.z = -0.63;
      food.scale.setScalar(1 - T.MathUtils.smoothstep(age, 1.32, 2.28));
    }
    if (posing) return;
    if (happy) {
      heart.position.copy(pet.position);
      heart.position.add(
        point.set(0.33 + 0.08 * Math.sin(age * 3), 1.36 + age * 0.26, 0.1),
      );
      heart.material.opacity = u;
      heart.scale.setScalar(0.81 + 0.18 * Math.sin(age * 9));
    }
    const mood = happy
      ? "Vui vẻ"
      : surprise
        ? "Ngạc nhiên"
        : outfit
          ? "Háo hức"
          : Math.sin(t * 0.72) > 0.71
            ? "Buồn ngủ"
            : "Tò mò";
    if ($("#mood").textContent !== mood) $("#mood").textContent = mood;
    if (mood === "Buồn ngủ") {
      get("bunEyes").scale.y = 0.22;
      get("bunEyes").position.y = 0.613 * 0.78;
    }
  }
  return {
    get patting() {
      return active && tab === "home";
    },
    update,
    open,
    close,
    touch,
    get active() {
      return active;
    },
  };
}
