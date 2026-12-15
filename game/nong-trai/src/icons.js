const art = {
  map: '<path fill="#fff1bb" d="M5 13L23 6L42 13L59 6V51L42 58L23 51L5 58Z"/><path fill="#9bc86c" d="M23 7L42 13V57L23 51Z"/><path fill="none" stroke-dasharray="3 4" stroke-width="3" d="M12 43Q25 16 34 36T51 38"/><path fill="#e85338" d="M40 37Q16 9 40 6Q64 10 40 37Z"/><circle fill="#fff6dc" cx="40" cy="17" r="5"/>',

  kitchen:
    '<path fill="#e76141" d="M10 27H54V45Q54 56 43 56H21Q10 56 10 45Z"/><path fill="#ffbd66" d="M7 27Q32 4 57 27Z"/><rect fill="#735036" x="26" y="10" width="12" height="7" rx="3"/><path fill="#ffdb86" d="M4 32H12V39H4ZM52 32H60V39H52Z"/><path fill="#fff3ca" d="M32 47Q16 36 27 34L32 37Q41 29 42 38Z"/>',
  village:
    '<path fill="#ffdb83" d="M9 29L30 13L55 29V55H9Z"/><path fill="#b54932" d="M3 30L30 6L61 30L56 35L30 15L8 35Z"/><rect x="15" y="34" width="14" height="21" fill="#68b0a1"/><path fill="#fff9e4" d="M33 37H61V56H33Z"/><path fill="#ffdca9" d="M33 37L47 48L61 37Z"/>',

  shop: '<path fill="#f2b95b" d="M9 25h46v31H9z"/><path fill="#944b2c" d="M16 32h12v24H16zm20 1h13v13H36z"/><path fill="#ff7354" d="M4 22l9-14h38l9 14q0 14-14 6-7 7-14 0-7 7-14 0Q4 36 4 22Z"/><path fill="#fff4d4" d="M18 28v-6l5-14h9v20q-7 7-14 0m28 0v-6L41 8h10l9 14q0 14-14 6"/>',
  sell: '<path fill="none" stroke-width="6" d="M12 36Q33-29 52 36"/><circle fill="#fb6147" cx="19" cy="29" r="12"/><circle fill="#96c946" cx="41" cy="26" r="13"/><path fill="#efa53f" d="M5 31h54L51 55H13z"/><path fill="none" d="M10 40h44m-40 8h37M20 34l4 20m19-20-4 20M32 33v22"/>',
  quest:
    '<rect fill="#ba7541" x="11" y="8" width="42" height="50" rx="6"/><path fill="#fff3ca" d="M16 15h32v37H16z"/><rect x="21" y="5" rx="4" width="22" height="12" fill="#ffc342"/><path d="M23 29l5 5 12-12m-17 20h17" fill="none" stroke="#639739" stroke-width="5"/>',
  book: '<path fill="#fcf2cd" d="M10 9h44v48H14q-8 0-8-7z"/><path fill="#679c57" d="M6 51V12q0-6 6-6h41v40H12q-5 0-6 5Z"/><path fill="#ddef89" d="M24 33Q16 18 43 15q0 23-19 18l-5 5Z"/><path d="M14 7v39M24 33l10-10"/>',
  settings:
    '<path fill="#98b5b7" d="M26 4h12l2 8 6 3 8-2 6 11-6 6v6l5 6-6 10-8-2-6 3-2 7H26l-2-8-6-3-7 2-6-10 5-6v-7l-5-6 6-10 8 3 6-3z"/><circle cx="32" cy="32" r="11" fill="#ffefd1"/>',
  plant:
    '<path stroke="#f3d186" stroke-width="11" d="M39 39l16 16"/><circle cx="26" cy="26" r="20" fill="#fff6d9"/><path fill="#85bb47" d="M20 32Q12 17 38 15q-2 21-18 17l-4 6Z"/><path d="M20 32l10-9"/>',
  coin: '<circle cx="32" cy="32" r="28" fill="#ffbe28" stroke="#cb7729"/><circle cx="32" cy="32" r="21" fill="#ffcf39" stroke="#ffe88a"/><path fill="#fff3a1" stroke="#eba32a" d="M32 14l6 11 12 3-9 9 2 12-11-6-11 6 2-12-9-9 12-3z"/>',
};
art.gift =
  '<path fill="#ffb63c" d="M10 24h44v33H10z"/><path fill="#ee7349" d="M6 17h52v13H6z"/><path fill="#ec564e" d="M27 17h10v40H27zM32 17C1 17 18-8 32 17 49-9 62 17 32 17Z"/>';
const leaves =
  '<path fill="#67a547" stroke="#45742d" d="M32 17C18 20 14 13 10 7Q21 4 28 10L28 3Q34 1 37 11 46 4 55 9Q48 18 38 17L44 26Q37 25 32 20 29 28 20 27L24 19 12 21Q17 15 24 15Z"/>';
const gloss = (d, w = 4) =>
  '<path fill="none" stroke="#fff9e8" stroke-opacity=".76" stroke-width="' +
  w +
  '" d="' +
  d +
  '"/>';
const seed = (x, y) =>
  '<ellipse fill="#ffebad" stroke="none" cx="' +
  x +
  '" cy="' +
  y +
  '" rx="1.55" ry="2.4"/>';
const berries = (x, y) =>
  '<g transform="translate(' +
  x +
  " " +
  y +
  ')"><circle r="14" fill="#596ac5" stroke="#413481"/><path fill="#35285b" stroke="none" d="M-6 -4L-2 -4 0 -8 2 -4 7 -4 3 -1 5 3 0 1 -5 3 -3 -1Z"/>' +
  gloss("M-10 -5l3-4", 2.6) +
  "</g>";
Object.assign(art, [
  '<path fill="#fa8937" d="M6 56 C13 36 17 15 30 15 C43 13 52 27 44 36 C36 46 17 54 9 60 Q4 61 6 56Z"/><path fill="#6db248" stroke="#3c752a" d="M31 15 Q27 6 35 3L39 14 C48 -3 60 4 48 17 64 14 64 28 45 26 Q44 18 31 15Z"/><path fill="none" stroke="#bc5729" d="M21 22l6 5m1 20-4-4m21-12-5-4M11 44l4 3"/>' +
    gloss("M17 39Q22 30 24 30"),
  '<path fill="#f33f5a" d="M32 60C21 58 3 33 10 20Q15 10 31 14 48 9 54 20C62 34 42 60 32 60Z"/>' +
    [
      [17, 31],
      [27, 30],
      [38, 29],
      [48, 28],
      [22, 39],
      [33, 37],
      [43, 38],
      [30, 47],
      [38, 45],
    ]
      .map((a) => seed(...a))
      .join("") +
    leaves +
    gloss("M15 28Q15 24 17 23", 3),
  '<path fill="#f44f32" d="M31 15C-2 9 -2 56 30 58 63 59 69 10 31 15Z"/>' +
    leaves +
    gloss("M14 37Q12 30 17 27", 5) +
    '<circle cx="17" cy="42" fill="#ffe5ae" stroke="none" r="2"/>',
  '<path fill="#709e3b" stroke="#47813a" d="M30 31Q7 25 8 7 27 6 32 22 36 2 55 4 55 23 30 31Z"/>' +
    berries(43, 28) +
    berries(19, 31) +
    berries(34, 45),
  '<g transform="rotate(34 32 32)"><path fill="#ffc841" d="M16 34 C14 -6 47 -6 47 31L40 51H21Z"/><path fill="none" stroke="#de8928" stroke-width="1.9" d="M23 9Q21 31 27 39M31 5V40M39 8L37 36M20 14Q32 17 44 14M18 22Q31 25 45 22M18 30Q32 33 44 30"/><path fill="#8bc147" stroke="#47762b" d="M31 60Q5 53 11 21 38 36 31 60Z"/><path fill="#60aa43" stroke="#47762b" d="M28 58Q28 39 53 20 58 56 28 58Z"/>' +
    gloss("M16 32L22 42", 3) +
    "</g>",
  '<path fill="#63943d" d="M26 20Q33 15 29 7L39 5Q42 12 35 21Z"/><path fill="#ff9631" d="M32 16C3 7 -7 54 22 54Q31 60 42 54C72 56 64 6 32 16Z"/><path fill="#ffab31" d="M31 16C9 13 10 53 25 56 51 63 58 16 31 16Z"/><path fill="#ffa02e" d="M31 15C20 16 19 57 31 57 44 57 45 15 31 15Z"/>' +
    gloss("M12 27L10 34M31 22L29 30", 3),
  '<g transform="rotate(32 32 32)"><ellipse fill="#7cc44e" stroke="#3e7135" cx="32" cy="33" rx="24" ry="27"/><path stroke="#308254" stroke-width="4" fill="none" d="M28 7Q10 15 16 34 12 50 29 59M34 7Q29 13 34 27L31 40Q36 48 32 59M38 9Q51 16 48 34 53 45 37 59"/>' +
    gloss("M16 19l-3 10", 5) +
    "</g>",
  '<path fill="#ff947b" d="M32 18 C14 9 3 25 9 40 Q12 52 31 60C65 50 61 9 32 18Z"/><path d="M31 18Q46 29 33 52" fill="none" stroke="#d7655c"/><path fill="#76ae48" stroke="#4c7d34" d="M33 17Q17 21 10 6 25 3 33 17 43 2 55 6 49 21 33 17Z"/>' +
    gloss("M16 32Q16 27 21 24", 5),
]);
art.water =
  '<path fill="none" stroke="#326e81" stroke-width="6" d="M24 28C24 0 53 1 48 27 65 14 64 43 48 44"/><path fill="#5cb6c5" d="M23 25Q35 21 50 25L53 48Q42 59 21 52L19 45 4 23 11 19 22 32Z"/><path fill="#ffba55" d="M2 24Q3 14 14 14L15 19 6 27ZM19 23Q35 19 51 23V28H19Z"/><path fill="#fff7e2" stroke="none" d="M39 29Q42 33 46 33L44 39Q48 48 39 44 30 48 34 39 28 33 36 34Z"/><circle cx="39" cy="38" r="3" fill="#ffba46" stroke="none"/>' +
  gloss("M26 32L26 46");
art.dig =
  '<g transform="rotate(41 32 32)"><path fill="#ed9160" d="M26 36L22 10Q23 1 32 2 43 2 42 12L37 36Z"/><circle cx="32" cy="10" r="3" fill="#fff4c9"/><rect x="26" y="24" width="12" height="9" fill="#ecbd62" rx="2"/><path fill="#97c4c7" stroke="#477386" d="M17 37Q32 24 47 37 48 52 32 61 16 52 17 37Z"/><path fill="#5f96a5" stroke="none" d="M32 33L33 58 39 37Z"/>' +
  gloss("M23 39q0 6 4 9", 3) +
  "</g>";
art.pick =
  '<g transform="rotate(12 32 32)"><path fill="#f8b255" d="M18 49L5 33C2 22 11 22 17 30L15 15C14 7 23 6 24 14L26 24 27 8C27 1 36 1 36 8L36 24 39 12Q44 3 48 13L46 28Q54 11 57 21L51 41 46 52Z"/><path d="M24 40Q24 33 30 31" fill="none" stroke="#bd5b2f"/><rect x="14" y="45" width="35" height="13" rx="5" fill="#7bb46a"/><path stroke="#fff4c9" d="M21 51h20" stroke-dasharray="2 4"/>' +
  gloss("M19 16L20 23M31 10V19", 2.4) +
  "</g>";
art.sun =
  '<circle fill="#ffbe42" stroke="#df8828" cx="32" cy="32" r="18"/><path stroke="#ee9026" stroke-width="5" d="M32 4V9M32 55V60M4 32H9M55 32H60M12 12L16 16M48 48L52 52M12 52L16 48M48 16L52 12"/>';
art.moon =
  '<path fill="#ffca58" stroke="#ab762b" d="M37 5C-2 5 1 59 36 56Q55 54 58 38C31 48 20 20 37 5Z"/>';
const cloud =
  '<path fill="#d0e4ed" stroke="#567e99" d="M14 42C-1 42 4 20 17 21Q30 0 45 22C63 19 65 41 50 42Z"/>';
art.rain =
  cloud +
  '<path stroke="#5599c7" stroke-width="5" d="M20 49l-4 8m17-8-4 8m17-8-4 8"/>';
art.fog =
  cloud + '<path stroke="#7392a4" stroke-width="4" d="M9 50h36m-21 7h31"/>';
art.snow =
  '<g stroke="#4b8baa" stroke-width="5"><path d="M32 6V58M9 19L55 45M9 45L55 19M24 10L32 17L40 10M24 54L32 47L40 54M10 29L18 24L19 14M54 29L46 24L45 14M10 35L18 40L19 50M54 35L46 40L45 50" fill="none"/></g>';
art.clear = art.sun + cloud;
let counter = 0;
export function icon(id) {
  const gradient = "paint" + counter++;
  let defs = "",
    n = 0;
  const artWork = art[id].replace(/fill="(#[0-9a-f]{6})"/gi, (_, color) => {
    const ref = gradient + "p" + n++;
    const tint = (v) =>
      "#" +
      color
        .slice(1)
        .match(/../g)
        .map((hex) => {
          const c = parseInt(hex, 16);
          return Math.round(v > 0 ? c + (255 - c) * v : c * (1 + v))
            .toString(16)
            .padStart(2, "0");
        })
        .join("");
    defs +=
      '<linearGradient id="' +
      ref +
      '" x2="30%" y2="100%"><stop stop-color="' +
      tint(0.32) +
      '"/><stop offset=".45" stop-color="' +
      color +
      '"/><stop offset="1" stop-color="' +
      tint(-0.15) +
      '"/></linearGradient>';
    return 'fill="url(#' + ref + ')"';
  });
  return (
    '<svg aria-hidden="true" viewBox="0 0 64 64" stroke="#884928" stroke-width="2.12" stroke-linejoin="round" stroke-linecap="round"><defs>' +
    defs +
    "</defs>" +
    artWork +
    "</svg>"
  );
}
