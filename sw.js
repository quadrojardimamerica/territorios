/* Territórios da Congregação — aplicativo instalável e sem internet.
   Guarda o aplicativo, os cartões e as quadras neste aparelho para
   abrir no campo mesmo sem sinal. Os dados (designações, S-13)
   continuam guardados pelo próprio aplicativo e sincronizam com o
   servidor quando a internet volta — este arquivo nunca guarda nem
   intercepta as chamadas ao servidor de sincronização. */
var CACHE = "territorios-app-v68";
/* O manifesto (manifest.webmanifest) NÃO entra no precache: a cor da
   barra de navegação do aplicativo instalado vem do theme_color do
   manifesto gravado na instalação. Se o manifesto velho ficasse no
   cache, uma reinstalação pegaria a cor antiga (foi o que aconteceu
   com a barrinha verde). Manifesto e ícones do aplicativo são sempre
   buscados na rede primeiro (ver fetch abaixo). */
var CORE = [
  "./",
  "./index.html",
  "./assets/pwa/icone-192.png",
  "./assets/pwa/icone-512.png",
  "./assets/icones/icone-painel.png",
  "./assets/icones/icone-territorios.png",
  "./assets/icones/icone-publicadores.png",
  "./assets/icones/icone-campo.png",
  "./assets/icones/icone-grupos.png",
  "./assets/icones/icone-relatorios.png",
  "./assets/icones/icone-ajustes.png",
  "./assets/icones/icone-programacao.png",
  "./assets/icones/icone-pedidos.png",
  "./assets/icones/boneco-jamenson.png",
  "./assets/icones/boneco-adalberto.png",
  "./assets/icones/icone-sol.png",
  "./assets/icones/icone-lua.png"
];
for (var q = 1; q <= 11; q++) {
  CORE.push("./assets/quadras/territorio-01/quadra-" + (q < 10 ? "0" + q : q) + ".jpg");
}
/* Quadras do território 05 (29/12/2026), mostarda, editadas
   por Camargo no Recortar Quadras. */
for (var q5 = 1; q5 <= 12; q5++) {
  CORE.push("./assets/quadras/territorio-05/quadra-" + (q5 < 10 ? "0" + q5 : q5) + ".jpg");
}

/* Quadras do território 06 (29/12/2026), roxas, editadas por
   Camargo no Recortar Quadras — entram no precache para abrir
   no campo sem internet. */
for (var q6 = 1; q6 <= 4; q6++) {
  CORE.push("./assets/quadras/territorio-06/quadra-0" + q6 + ".jpg");
}
/* Quadras do território 07 (29/12/2026), rosas, prontas no
   Recortar Quadras — entram no precache para abrir no campo
   sem internet. */
for (var q7 = 1; q7 <= 3; q7++) {
  CORE.push("./assets/quadras/territorio-07/quadra-0" + q7 + ".jpg");
}
/* Quadras do território 08 (29/12/2026), ciano, terminadas por
   Camargo no Recortar Quadras — entram no precache para abrir
   no campo sem internet. */
for (var q8 = 1; q8 <= 4; q8++) {
  CORE.push("./assets/quadras/territorio-08/quadra-0" + q8 + ".jpg");
}
/* Quadras do território 09 (29/12/2026), marrom, finalizadas
   por Camargo no Recortar Quadras — entram no precache para
   abrir no campo sem internet. */
for (var q9 = 1; q9 <= 4; q9++) {
  CORE.push("./assets/quadras/territorio-09/quadra-0" + q9 + ".jpg");
}
/* Quadras do território 10 (29/12/2026), ardósia, finalizadas
   por Camargo no Recortar Quadras — entram no precache para
   abrir no campo sem internet. */
for (var q10 = 1; q10 <= 5; q10++) {
  CORE.push("./assets/quadras/territorio-10/quadra-0" + q10 + ".jpg");
}
/* Quadras do território 11 (29/12/2026), índigo, finalizadas
   por Camargo no Recortar Quadras — entram no precache para
   abrir no campo sem internet. */
for (var q11 = 1; q11 <= 6; q11++) {
  CORE.push("./assets/quadras/territorio-11/quadra-0" + q11 + ".jpg");
}
/* Quadras do território 12 (29/12/2026), lima, finalizadas por
   Camargo no Recortar Quadras — entram no precache para abrir
   no campo sem internet. */
for (var q12 = 1; q12 <= 3; q12++) {
  CORE.push("./assets/quadras/territorio-12/quadra-0" + q12 + ".jpg");
}
/* Quadras do território 13 (29/12/2026), magenta, finalizadas
   por Camargo no Recortar Quadras — entram no precache para
   abrir no campo sem internet. */
for (var q13 = 1; q13 <= 3; q13++) {
  CORE.push("./assets/quadras/territorio-13/quadra-0" + q13 + ".jpg");
}

/* Quadras dos territórios 14 e 15 (29/12/2026), turquesa e
   vinho, editadas por Camargo no Recortar Quadras — entram no
   precache para abrir no campo sem internet. As imagens dos
   territórios 01 a 13 também foram trocadas nesta versão
   (coluninha Endereço corrigida), nos mesmos caminhos. */
for (var q14 = 1; q14 <= 4; q14++) {
  CORE.push("./assets/quadras/territorio-14/quadra-0" + q14 + ".jpg");
}
for (var q15 = 1; q15 <= 3; q15++) {
  CORE.push("./assets/quadras/territorio-15/quadra-0" + q15 + ".jpg");
}
/* Quadras dos territórios 16, 17 e 18 (29/12/2026), azul-marinho,
   esmeralda e violeta, editadas por Camargo no Recortar Quadras —
   entram no precache para abrir no campo sem internet. */
for (var q16 = 1; q16 <= 3; q16++) {
  CORE.push("./assets/quadras/territorio-16/quadra-0" + q16 + ".jpg");
}
for (var q17 = 1; q17 <= 5; q17++) {
  CORE.push("./assets/quadras/territorio-17/quadra-0" + q17 + ".jpg");
}
for (var q18 = 1; q18 <= 4; q18++) {
  CORE.push("./assets/quadras/territorio-18/quadra-0" + q18 + ".jpg");
}
/* Quadras do território 19 (29/12/2026), azul-céu, editadas por
   Camargo no Recortar Quadras — entram no precache para abrir no
   campo sem internet. */
for (var q19 = 1; q19 <= 5; q19++) {
  CORE.push("./assets/quadras/territorio-19/quadra-0" + q19 + ".jpg");
}
/* Quadras do território 20 (29/12/2026), âmbar, editadas por
   Camargo no Recortar Quadras — entram no precache para abrir no
   campo sem internet. Com este, os 20 territórios ficam prontos. */
for (var q20 = 1; q20 <= 5; q20++) {
  CORE.push("./assets/quadras/territorio-20/quadra-0" + q20 + ".jpg");
}
/* Quadras do território 02 (28/12/2026), azuis, iguais às do 01. */
for (var q2 = 1; q2 <= 9; q2++) {
  CORE.push("./assets/quadras/territorio-02/quadra-0" + q2 + ".jpg");
}
/* Quadras do território 03 (28/12/2026), laranjas, iguais às do 01. */
for (var q3 = 1; q3 <= 10; q3++) {
  CORE.push("./assets/quadras/territorio-03/quadra-" + (q3 < 10 ? "0" + q3 : q3) + ".jpg");
}
/* Quadras do território 04 (29/12/2026), vermelhas, iguais às do 01. */
for (var q4 = 1; q4 <= 10; q4++) {
  CORE.push("./assets/quadras/territorio-04/quadra-" + (q4 < 10 ? "0" + q4 : q4) + ".jpg");
}
for (var i = 1; i <= 20; i++) {
  CORE.push("./assets/cartao-" + (i < 10 ? "0" + i : i) + ".jpg");
}
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      /* arquivo por arquivo: se um faltar, os outros entram mesmo
         assim — um precache quebrado congelaria as atualizações */
      return Promise.all(CORE.map(function (u) {
        return c.add(u).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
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
/* Lembretes automáticos: o servidor manda o aviso (push) e ele
   aparece na tela do celular mesmo com o aplicativo fechado.
   Tocando no aviso, abre o território (ou o Painel, no resumo).
   Avisos urgentes (devolução aguardando o aval, pedido aguardando
   decisão, devolução não aprovada para o dirigente refazer e os
   reavisos de 30 em 30 minutos — v47, pedido de Camargo em
   21/12/2026) vibram forte e ficam na tela até o toque
   (requireInteraction, onde o aparelho aceita). O som final é o
   da categoria de notificação do aplicativo no Android: o passo
   guiado "Ativar som dos avisos" em Ajustes confere isso no
   celular. O número no ícone (badge) vem no aviso e também é
   recalculado pelo aplicativo ao abrir/sincronizar. */
function aplicarBadgeSW(n) {
  try {
    if (typeof n !== "number" || isNaN(n)) return;
    if (n > 0 && navigator.setAppBadge) {
      navigator.setAppBadge(n).catch(function () {});
    } else if (n <= 0 && navigator.clearAppBadge) {
      navigator.clearAppBadge().catch(function () {});
    }
  } catch (e) { /* aparelho sem Badging API: segue sem número */ }
}
self.addEventListener("push", function (e) {
  var dados = {};
  try { dados = e.data ? e.data.json() : {}; } catch (err) { dados = {}; }
  var titulo = dados.title || "Territórios da Congregação";
  var urgente = dados.urgente === true;
  var opcoes = {
    body: dados.body || "",
    icon: "./assets/pwa/icone-192.png",
    badge: "./assets/pwa/icone-192.png",
    tag: dados.tag || "lembrete-territorios",
    renotify: true,
    silent: false,
    vibrate: urgente ? [300, 150, 300, 150, 500] : [200],
    requireInteraction: urgente,
    data: { url: dados.url || "./" }
  };
  aplicarBadgeSW(dados.badge);
  e.waitUntil(self.registration.showNotification(titulo, opcoes));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var destino = new URL(
    (e.notification.data && e.notification.data.url) || "./",
    self.registration.scope).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true })
      .then(function (janelas) {
        for (var i = 0; i < janelas.length; i++) {
          var j = janelas[i];
          if (j.url.indexOf(self.registration.scope) === 0) {
            if ("navigate" in j) j.navigate(destino).catch(function () {});
            return j.focus();
          }
        }
        return self.clients.openWindow(destino);
      })
  );
});
/* Se o navegador trocar o endereço de entrega, refaz a assinatura
   com a mesma chave; o aplicativo renova o registro no servidor
   na próxima abertura (syncPushSubscription). */
self.addEventListener("pushsubscriptionchange", function (e) {
  var chave = e.oldSubscription && e.oldSubscription.options
    ? e.oldSubscription.options.applicationServerKey : null;
  e.waitUntil(
    self.registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: chave
    }).catch(function () { return null; })
  );
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  /* sincronização e login: sempre rede, nunca cache */
  if (url.origin !== self.location.origin) return;
  /* manifesto e ícones do aplicativo: rede primeiro, sem cache HTTP,
     para a instalação/reinstalação sempre pegar a versão nova
     (a cor da barrinha inferior vem do manifesto). O cache só entra
     como reserva se estiver sem internet. */
  if (req.destination === "manifest" ||
      url.pathname.slice(-12) === ".webmanifest" ||
      url.pathname.indexOf("/assets/pwa/") !== -1) {
    e.respondWith(
      fetch(req.url, { cache: "no-store" }).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req);
      })
    );
    return;
  }
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put("./index.html", copy); });
        }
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
