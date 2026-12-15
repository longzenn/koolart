// Browsers block fetch(file:). Keep a script-loadable copy for double clicking index.html.
import fs from "node:fs";
const contents = {};
for (const path of fs.readdirSync("art").filter((n) => /\.(glb|png)$/.test(n)))
  contents[path] = fs.readFileSync("art/" + path).toString("base64");
fs.writeFileSync(
  "art/local.js",
  "window.localGarden=" + JSON.stringify(contents),
);
