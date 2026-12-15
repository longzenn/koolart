// Stable coordinates for walking, the illustrated map and the photo presets.
export const places = [
  ["Vườn nhà", 0, 2.3],
  ["Quảng trường", 0, -4.6],
  ["Cầu hoa", -13, 4.9],
  ["Rừng nấm", -17, -1.4],
  ["Cối xay gió", 13.1, 0.5],
  ["Hồ sen", 0, 17],
  ["Vườn táo", -7, 25.6],
  ["Bãi dã ngoại", 5.2, 26],
];
export const apples = [
  [-10, 22.7],
  [-7.5, 22.8],
  [-4.6, 22.9],
  [-11, 26],
  [-3.5, 26.6],
  [-14, 24.4],
];
const trunks = [
  [-11.52, -4.5],
  [-3.27, -9.29],
  [3.84, -10.35],
  [10, -6],
  [-8, 1],
  [8.7, 2],
  [-8, 8],
  [9, 8],
  ...apples,
];
export function blocked(x, z) {
  if (x < -19 || x > 19 || z < -12 || z > 29) return true;
  if (
    Math.hypot(x, z + 7.6) < 2.06 ||
    (x > 3.8 && x < 9 && z < -5.3 && z > -8.5) ||
    (x < -3.1 && x > -10 && z < -7.2)
  )
    return true;
  if (
    Math.hypot(x - 14.49, z + 3.92) < 1.73 ||
    (x > 4.9 && x < 8.3 && z > 21.7 && z < 24.3)
  )
    return true;
  if (Math.abs(z - 13) < 0.87 && Math.abs(x) > 0.85 && Math.abs(x) < 14)
    return true;
  if (Math.abs(x) > 0.85 && (x / 8.74) ** 2 + ((z - 17) / 4.23) ** 2 < 1)
    return true;
  if (
    Math.abs(z - 4.9) > 0.83 &&
    ((x + 13) / 1.72) ** 2 + ((z + 1) / 11.36) ** 2 < 1
  )
    return true;
  return trunks.some(([a, b]) => (x - a) ** 2 + (z - b) ** 2 < 0.29);
}
export function ground(x, z) {
  if (Math.abs(x) < 1.4 && z > 12.34 && z < 21.65)
    return 0.22 + 0.62 * Math.cos((z - 17) * 0.34);
  if (Math.abs(z - 4.9) < 1.25 && Math.abs(x + 13) < 2.56)
    return 0.13 + 0.31 * Math.cos((x + 13) * 0.59);
  if (Math.abs(Math.abs(x) - 3.79) < 2.64 && Math.abs(z) < 2.63) return 0.268;
  return 0;
}
export function atlas({ x, z }) {
  const left = (x) => ((x + 21) / 42) * 100,
    top = (z) => ((z + 14) / 45) * 100;
  const nodes = places
    .map(
      ([name, a, b], i) =>
        `<button data-trip="${i}" class="${Math.hypot(x - a, z - b) < 1.71 ? "near" : ""}" style="left:${Math.max(15, Math.min(82, left(a)))}%;top:${top(b) + (i === 7 ? 2 : 0)}%">${name}</button>`,
    )
    .join("");
  return `<div class="atlas"><svg viewBox="0 0 420 450" aria-hidden="true" preserveAspectRatio="none">
 <defs><g id="acorn"><path d="M0 9v15" stroke="#955c37" stroke-width="5"/><circle r="16" fill="#63a752" stroke="#518842" stroke-width="2"/><circle cx="-4" cy="-5" r="10" fill="#a4ce59"/></g></defs>
 <path d="M0 0H420V450H0Z" fill="#c9df87"/><path d="M0 18Q111 53 79 150T0 290M360 0Q325 92 420 233V0M0 336Q36 290 221 425L280 450H0" fill="#a7ce77"/>
 <path d="M210 68V410M36 117V189H125L210 173L310 194L354 107M81 395L206 411L327 393" stroke="#fae3a7" stroke-width="14" fill="none" stroke-linejoin="round"/>
 <g fill="#75cdd2" stroke="#e2f7cb" stroke-width="5"><ellipse cx="80" cy="130" rx="14" ry="111"/><ellipse cx="210" cy="310" rx="82" ry="40"/><circle cx="210" cy="64" r="18"/></g>
 <g stroke="#aa6a36" stroke-width="19"><path d="M55 189H105M210 264V356"/></g>
 <g stroke="#f5bf79" stroke-width="14" stroke-dasharray="4 1"><path d="M55 189H105M210 264V356"/></g>
 <path fill="#a86d44" stroke="#e6a760" stroke-width="4" d="M148 116h48v50h-48zM224 116h48v50h-48z"/>
 ${[
   [26, 29],
   [55, 43],
   [34, 61],
   [103, 67],
   [324, 33],
   [376, 54],
   [392, 21],
   [118, 219],
   [42, 256],
   [19, 278],
   [309, 252],
   [356, 225],
   [388, 248],
   [321, 300],
   [386, 332],
   [97, 361],
   [130, 365],
   [162, 366],
   [47, 382],
   [358, 389],
   [306, 354],
   [89, 422],
 ]
   .map(([a, b]) => '<use href="#acorn" x="' + a + '" y="' + b + '"/>')
   .join("")}
 <g stroke="#9e613d" stroke-width="3" fill="#fff3c8"><path d="M121 46v37h38V46zM261 351v27h44v-27z"/><path fill="#df7855" d="M111 50l29-24 29 24zM253 359l29-28 29 28z"/></g>
 </svg>${nodes}<i style="left:${left(x)}%;top:${top(z)}%"></i></div><p class="where">Chấm hồng là Bánh Mì. Chạm tên địa điểm để đến ngay cùng Pate.</p>`;
}
