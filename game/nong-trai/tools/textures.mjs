// Tileable linear height, roughness and albedo fields for the shaders.
import { crc32, deflateSync } from "node:zlib";
import fs from "node:fs";
const u32 = (n) => {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
};
function chunk(tag, data) {
  const b = Buffer.concat([Buffer.from(tag), data]);
  return Buffer.concat([u32(data.length), b, u32(crc32(b))]);
}
let seed = 3227;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
const grid = Float32Array.from({ length: 65536 }, rand);
const mix = (a, b, t) => a + (b - a) * t * t * (3 - 2 * t);
function noise(x, y, n) {
  x *= n;
  y *= n;
  const u = Math.floor(x),
    v = Math.floor(y);
  const sample = (i, j) =>
    grid[((i & (n - 1)) * 137 + (j & (n - 1)) * 911) & 65535];
  return mix(
    mix(sample(u, v), sample(u + 1, v), x - u),
    mix(sample(u, v + 1), sample(u + 1, v + 1), x - u),
    y - v,
  );
}
const { sin, cos, PI } = Math;
function texture(name, n, f) {
  const buf = Buffer.alloc((3 * n + 1) * n);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const rgb = f(i / n, j / n);
      for (let k = 0; k < 3; k++)
        buf[(3 * n + 1) * j + i * 3 + k + 1] = Math.min(
          255,
          Math.max(0, rgb[k]),
        );
    }
  fs.writeFileSync(
    "art/" + name + ".png",
    Buffer.concat([
      Buffer.from("89504e470d0a1a0a", "hex"),
      chunk(
        "IHDR",
        Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])]),
      ),
      chunk("IDAT", deflateSync(buf)),
      chunk("IEND", Buffer.alloc(0)),
    ]),
  );
}
texture("fibres", 512, (x, y) => {
  let u = 2 * PI * 32 * x,
    v = 2 * PI * 32 * y;
  let weave =
    sin(u) * cos(v) * 41 + 20 * (cos(2 * u) + cos(2 * v)) + 15 * rand();
  let braid =
    sin(v * 1.5 + 1.95 * Math.abs(sin(u * 0.5))) * 46 +
    28 * cos(4 * v) +
    19 * rand();
  return [128 + weave, 128 + braid, 128 + 129 * rand() + 45 * noise(x, y, 128)];
});
texture("meadow", 1024, (x, y) => {
  const broad =
    noise(x, y, 4) * 0.62 + noise(x, y, 8) * 0.37 + noise(x, y, 16) * 0.32;
  const detail = noise(x, y, 128) * 0.7 + noise(x, y, 256) * 0.5 + rand() * 0.4;
  const moss = noise(x, y, 32) + 0.6 * noise(x, y, 64);
  const b = broad + 0.22 * detail + 0.21 * moss;
  return [140 + b * 88, 193 + b * 62, 79 + b * 31 + detail * 23];
});
texture("surface", 1024, (x, y) => {
  let n = noise(x, y, 8),
    f = noise(x, y, 32),
    d = noise(x, y, 128);
  let u = y + 0.015 * n + 0.008 * f;
  const grain =
    Math.sin(2 * PI * 48 * u + 4 * n + f) + 0.45 * sin(2 * PI * 159 * u);
  return [
    128 + grain * 37 + 37 * n + 26 * rand(),
    128 + n * 69 + 67 * f + 52 * d + 66 * rand(),
    128 + 63 * f + 70 * d + 105 * noise(x, y, 256) + 46 * rand(),
  ];
});
