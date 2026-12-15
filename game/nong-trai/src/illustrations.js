import { people } from "./homestead.js";
const svg = (body) =>
  '<svg viewBox="0 0 80 80" aria-hidden="true" stroke="#88472a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' +
  body +
  "</svg>";
const oval = (x, y, w, h, c) =>
  `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
const rect = (x, y, w, h, c, r = 5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const path = (c, d) => `<path d="${d}" fill="${c}"/>`;
export function portrait(i) {
  const [, , , , , , c, hair] = people[i];
  return svg(
    oval(40, 40, 38, 38, "#ffe7b5") +
      oval(40, 64, 23, 12, c) +
      oval(40, 36, 29, 27, hair) +
      (i === 0
        ? oval(40, 13, 14, 11, hair)
        : i === 4
          ? oval(13, 31, 9, 13, hair) + oval(67, 31, 9, 13, hair)
          : "") +
      oval(40, 41, 25, 21, "#ffdbb6") +
      path(hair, "M15 37Q18 12 40 15Q61 12 66 38Q51 36 43 25Q34 36 15 37") +
      [28, 52]
        .map(
          (x) =>
            oval(x, 42, 2.4, 3.6, "#572821") +
            oval(x, 49, 4, 2, "#ff9c91") +
            (i === 0 ? oval(x, 42, 10, 9, "none") : ""),
        )
        .join("") +
      path("none", "M36 51Q40 55 44 51") +
      (i === 1
        ? path(hair, "M40 46Q35 43 25 53Q33 56 40 51Q47 56 55 53Q45 43 40 46")
        : i === 3
          ? rect(13, 13, 54, 16, c) +
            rect(18, 24, 43, 6, "#374f79") +
            oval(40, 19, 6, 5, "#ffcd49")
          : i === 2
            ? oval(58, 20, 10, 9, "#fff0ed") + oval(58, 20, 4, 4, "#ffce42")
            : ""),
  );
}
export function dish(i) {
  const c = [
    "#e5833e",
    "#d93551",
    "#6457a5",
    "#f38618",
    "#ffaf95",
    "#ff6453",
    "#e79836",
    "#ff9da1",
    "#ffcb32",
    "#d54922",
    "#9e68cc",
    "#edab36",
  ][i];
  let art = oval(40, 63, 34, 10, "#b6deda") + oval(40, 61, 30, 8, "#fff9df");
  if ([5, 7, 10].includes(i))
    art +=
      path("#e2fbfa", "M19 19H61L55 65H25Z") +
      path(c, "M23 29H57L53 61H27Z") +
      path("none", "M42 41L52 10H69") +
      oval(22, 24, 10, 10, "#ffd766") +
      path("#fff", "M31 35L33 51");
  else if (i === 1)
    art +=
      rect(17, 17, 46, 49, "#ffe8c6", 10) +
      rect(20, 24, 40, 39, c, 8) +
      rect(16, 13, 48, 12, "#e9ac4f") +
      rect(24, 31, 32, 25, "#fff2ce") +
      oval(40, 44, 7, 8, c) +
      path("#629743", "M39 39L32 34L42 36L49 33L45 40Z");
  else if ([3, 9, 4].includes(i))
    art +=
      path("#ffeac6", "M9 35Q15 75 40 65Q65 75 71 35Z") +
      oval(40, 35, 31, 12, "#fff") +
      oval(40, 36, 27, 9, c) +
      (i === 4
        ? oval(27, 30, 13, 13, c) +
          oval(52, 31, 13, 13, "#ffe1ba") +
          oval(40, 19, 14, 13, c)
        : path("none", "M25 36Q32 29 45 36T56 34")) +
      path("#61993e", "M40 32Q22 19 39 23L43 29Q57 14 58 23Z");
  else if (i === 6)
    art +=
      rect(9, 23, 62, 39, c, 19) +
      path(
        "#ffe9a4",
        "M19 27Q35 27 28 42L22 33ZM36 23Q49 23 45 39L39 30ZM52 24Q67 26 60 40Z",
      );
  else
    art +=
      rect(12, 25, 56, 37, c, 10) +
      rect(13, 41, 54, 8, "#ffe7a2") +
      oval(40, 26, 28, 12, "#fff7d7") +
      oval(39, 22, 15, 7, c) +
      (i === 0
        ? path("#63983f", "M49 20Q44 3 53 13Q67 4 59 17L52 21Z")
        : oval(31, 17, 6, 6, c) + oval(47, 15, 6, 6, c));
  return svg(art);
}
