const prefix = "banhmi-" + self.registration.scope + "-";
const version = prefix + "6.0.1";
const files = [
  "./",
  "./index.html",
  "./game.js",
  "./art/friends.glb",
  "./art/villagers.glb",
  "./art/atelier.bin",
  "./art/valley.glb",
  "./art/surface.png",
  "./art/meadow.png",
  "./art/fibres.png",
  "./style.css",
  "./avatar.svg",
  "./icon.png",
  "./icon192.png",
  "./manifest.webmanifest",
];
for (const family of ["be-vietnam-pro", "lora"])
  for (const subset of ["latin", "vietnamese"])
    files.push("./fonts/" + family + "-" + subset + "-700-normal.woff2");
self.addEventListener("install", (event) =>
  event.waitUntil(
    caches
      .open(version)
      .then((c) => c.addAll(files))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((k) => k.startsWith(prefix) && k !== version)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (event) => {
  if (event.request.method === "GET")
    event.respondWith(
      caches
        .open(version)
        .then(
          async (c) =>
            (await c.match(event.request, { ignoreSearch: true })) ||
            fetch(event.request),
        ),
    );
});
