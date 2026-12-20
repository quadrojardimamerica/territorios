/* Territórios da Congregação — aplicativo instalável e sem internet.
   Guarda o aplicativo, os cartões e as quadras neste aparelho para
   abrir no campo mesmo sem sinal. Os dados (designações, S-13)
   continuam guardados pelo próprio aplicativo e sincronizam com o
   servidor quando a internet volta — este arquivo nunca guarda nem
   intercepta as chamadas ao servidor de sincronização. */
var CACHE = "territorios-app-v11";
var CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/pwa/icone-192.png",
  "./assets/pwa/icone-512.png",
  "./assets/icones/icone-painel.png",
  "./assets/icones/icone-territorios.png",
  "./assets/icones/icone-publicadores.png",
  "./assets/icones/icone-campo.png",
  "./assets/icones/icone-grupos.png",
  "./assets/icones/icone-relatorios.png",
  "./assets/icones/icone-ajustes.png",
  "./assets/icones/icone-sol.png",
  "./assets/icones/icone-lua.png",
  "./assets/quadras/territorio-01/mapa-total.jpg"
];
for (var q = 1; q <= 11; q++) {
  CORE.push("./assets/quadras/territorio-01/quadra-" + (q < 10 ? "0" + q : q) + ".jpg");
}
for (var i = 1; i <= 20; i++) {
  CORE.push("./assets/cartao-" + (i < 10 ? "0" + i : i) + ".jpg");
}
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  /* sincronização e login: sempre rede, nunca cache */
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put("./index.html", copy); });
        return res;
      }).catch(function () {
        return caches.match("./index.html");
      })
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
