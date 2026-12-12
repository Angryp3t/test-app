/* Evolve Gym — service worker (v10)
 *
 * Les marqueurs ci-dessous sont remplacés à chaque build par vite.sw-plugin.ts.
 * Ne pas les renommer.
 *
 *  - SHELL_ID  : empreinte de l'appli (index + JS + CSS + icônes). Elle change à
 *                chaque build, donc sw.js change, donc le navigateur installe la
 *                nouvelle version.
 *  - IMAGES_ID : empreinte des photos d'exercices (noms + tailles).
 *  - FILES / IMAGES : les fichiers à garder pour le hors-ligne, relatifs au scope.
 */
const SHELL_ID = "583724294d";
const IMAGES_ID = "eca4ca4bf2";
const FILES = ["assets/main-1-4qJ6Fc.css","assets/main-BGIHGRCH.js","favicon.png","icon-192.png","icon-512.png","icon-maskable.png","manifest.webmanifest"];
const IMAGES = ["ex/1-0.jpg","ex/1-1.jpg","ex/10-0.jpg","ex/10-1.jpg","ex/100-0.jpg","ex/100-1.jpg","ex/101-0.jpg","ex/101-1.jpg","ex/102-0.jpg","ex/102-1.jpg","ex/103-0.jpg","ex/103-1.jpg","ex/106-0.jpg","ex/106-1.jpg","ex/108-0.jpg","ex/108-1.jpg","ex/109-0.jpg","ex/109-1.jpg","ex/11-0.jpg","ex/11-1.jpg","ex/110-0.jpg","ex/110-1.jpg","ex/111-0.jpg","ex/111-1.jpg","ex/112-0.jpg","ex/112-1.jpg","ex/113-0.jpg","ex/113-1.jpg","ex/114-0.jpg","ex/114-1.jpg","ex/115-0.jpg","ex/115-1.jpg","ex/116-0.jpg","ex/116-1.jpg","ex/117-0.jpg","ex/117-1.jpg","ex/118-0.jpg","ex/118-1.jpg","ex/119-0.jpg","ex/119-1.jpg","ex/12-0.jpg","ex/12-1.jpg","ex/120-0.jpg","ex/120-1.jpg","ex/121-0.jpg","ex/121-1.jpg","ex/122-0.jpg","ex/122-1.jpg","ex/123-0.jpg","ex/123-1.jpg","ex/124-0.jpg","ex/124-1.jpg","ex/125-0.jpg","ex/125-1.jpg","ex/126-0.jpg","ex/126-1.jpg","ex/127-0.jpg","ex/127-1.jpg","ex/128-0.jpg","ex/128-1.jpg","ex/129-0.jpg","ex/129-1.jpg","ex/13-0.jpg","ex/13-1.jpg","ex/130-0.jpg","ex/130-1.jpg","ex/131-0.jpg","ex/131-1.jpg","ex/132-0.jpg","ex/132-1.jpg","ex/133-0.jpg","ex/133-1.jpg","ex/134-0.jpg","ex/134-1.jpg","ex/135-0.jpg","ex/135-1.jpg","ex/137-0.jpg","ex/137-1.jpg","ex/138-0.jpg","ex/138-1.jpg","ex/139-0.jpg","ex/139-1.jpg","ex/14-0.jpg","ex/14-1.jpg","ex/140-0.jpg","ex/140-1.jpg","ex/141-0.jpg","ex/141-1.jpg","ex/143-0.jpg","ex/143-1.jpg","ex/144-0.jpg","ex/144-1.jpg","ex/145-0.jpg","ex/145-1.jpg","ex/146-0.jpg","ex/146-1.jpg","ex/148-0.jpg","ex/148-1.jpg","ex/149-0.jpg","ex/149-1.jpg","ex/15-0.jpg","ex/15-1.jpg","ex/150-0.jpg","ex/150-1.jpg","ex/151-0.jpg","ex/151-1.jpg","ex/152-0.jpg","ex/152-1.jpg","ex/153-0.jpg","ex/153-1.jpg","ex/154-0.jpg","ex/154-1.jpg","ex/155-0.jpg","ex/155-1.jpg","ex/156-0.jpg","ex/156-1.jpg","ex/157-0.jpg","ex/157-1.jpg","ex/158-0.jpg","ex/158-1.jpg","ex/159-0.jpg","ex/159-1.jpg","ex/16-0.jpg","ex/16-1.jpg","ex/160-0.jpg","ex/160-1.jpg","ex/161-0.jpg","ex/161-1.jpg","ex/162-0.jpg","ex/162-1.jpg","ex/163-0.jpg","ex/163-1.jpg","ex/164-0.jpg","ex/164-1.jpg","ex/165-0.jpg","ex/165-1.jpg","ex/166-0.jpg","ex/166-1.jpg","ex/167-0.jpg","ex/167-1.jpg","ex/168-0.jpg","ex/168-1.jpg","ex/169-0.jpg","ex/169-1.jpg","ex/17-0.jpg","ex/17-1.jpg","ex/170-0.jpg","ex/170-1.jpg","ex/171-0.jpg","ex/171-1.jpg","ex/172-0.jpg","ex/172-1.jpg","ex/173-0.jpg","ex/173-1.jpg","ex/174-0.jpg","ex/174-1.jpg","ex/175-0.jpg","ex/175-1.jpg","ex/176-0.jpg","ex/176-1.jpg","ex/18-0.jpg","ex/18-1.jpg","ex/19-0.jpg","ex/19-1.jpg","ex/2-0.jpg","ex/2-1.jpg","ex/20-0.jpg","ex/20-1.jpg","ex/21-0.jpg","ex/21-1.jpg","ex/22-0.jpg","ex/22-1.jpg","ex/23-0.jpg","ex/23-1.jpg","ex/24-0.jpg","ex/24-1.jpg","ex/25-0.jpg","ex/25-1.jpg","ex/26-0.jpg","ex/26-1.jpg","ex/27-0.jpg","ex/27-1.jpg","ex/28-0.jpg","ex/28-1.jpg","ex/29-0.jpg","ex/29-1.jpg","ex/3-0.jpg","ex/3-1.jpg","ex/30-0.jpg","ex/30-1.jpg","ex/31-0.jpg","ex/31-1.jpg","ex/32-0.jpg","ex/32-1.jpg","ex/33-0.jpg","ex/33-1.jpg","ex/34-0.jpg","ex/34-1.jpg","ex/35-0.jpg","ex/35-1.jpg","ex/36-0.jpg","ex/36-1.jpg","ex/37-0.jpg","ex/37-1.jpg","ex/38-0.jpg","ex/38-1.jpg","ex/39-0.jpg","ex/39-1.jpg","ex/4-0.jpg","ex/4-1.jpg","ex/40-0.jpg","ex/40-1.jpg","ex/41-0.jpg","ex/41-1.jpg","ex/42-0.jpg","ex/42-1.jpg","ex/43-0.jpg","ex/43-1.jpg","ex/44-0.jpg","ex/44-1.jpg","ex/45-0.jpg","ex/45-1.jpg","ex/46-0.jpg","ex/46-1.jpg","ex/47-0.jpg","ex/47-1.jpg","ex/48-0.jpg","ex/48-1.jpg","ex/49-0.jpg","ex/49-1.jpg","ex/5-0.jpg","ex/5-1.jpg","ex/50-0.jpg","ex/50-1.jpg","ex/51-0.jpg","ex/51-1.jpg","ex/52-0.jpg","ex/52-1.jpg","ex/53-0.jpg","ex/53-1.jpg","ex/54-0.jpg","ex/54-1.jpg","ex/55-0.jpg","ex/56-0.jpg","ex/56-1.jpg","ex/57-0.jpg","ex/57-1.jpg","ex/58-0.jpg","ex/58-1.jpg","ex/59-0.jpg","ex/59-1.jpg","ex/6-0.jpg","ex/6-1.jpg","ex/60-0.jpg","ex/60-1.jpg","ex/61-0.jpg","ex/62-0.jpg","ex/62-1.jpg","ex/63-0.jpg","ex/63-1.jpg","ex/64-0.jpg","ex/64-1.jpg","ex/65-0.jpg","ex/65-1.jpg","ex/66-0.jpg","ex/66-1.jpg","ex/67-0.jpg","ex/67-1.jpg","ex/68-0.jpg","ex/68-1.jpg","ex/69-0.jpg","ex/69-1.jpg","ex/7-0.jpg","ex/7-1.jpg","ex/70-0.jpg","ex/70-1.jpg","ex/71-0.jpg","ex/71-1.jpg","ex/72-0.jpg","ex/72-1.jpg","ex/73-0.jpg","ex/73-1.jpg","ex/74-0.jpg","ex/74-1.jpg","ex/75-0.jpg","ex/75-1.jpg","ex/76-0.jpg","ex/76-1.jpg","ex/77-0.jpg","ex/77-1.jpg","ex/78-0.jpg","ex/78-1.jpg","ex/79-0.jpg","ex/79-1.jpg","ex/8-0.jpg","ex/8-1.jpg","ex/80-0.jpg","ex/80-1.jpg","ex/81-0.jpg","ex/81-1.jpg","ex/82-0.jpg","ex/82-1.jpg","ex/83-0.jpg","ex/83-1.jpg","ex/84-0.jpg","ex/84-1.jpg","ex/85-0.jpg","ex/85-1.jpg","ex/86-0.jpg","ex/86-1.jpg","ex/87-0.jpg","ex/87-1.jpg","ex/88-0.jpg","ex/88-1.jpg","ex/89-0.jpg","ex/89-1.jpg","ex/9-0.jpg","ex/9-1.jpg","ex/90-0.jpg","ex/90-1.jpg","ex/91-0.jpg","ex/91-1.jpg","ex/92-0.jpg","ex/92-1.jpg","ex/93-0.jpg","ex/93-1.jpg","ex/94-0.jpg","ex/94-1.jpg","ex/95-0.jpg","ex/95-1.jpg","ex/96-0.jpg","ex/96-1.jpg","ex/97-0.jpg","ex/97-1.jpg","ex/98-0.jpg","ex/98-1.jpg"];

const BUILT = !SHELL_ID.startsWith("__");
const SHELL = "repclub-shell-" + SHELL_ID;
const IMG = "repclub-img-" + IMAGES_ID;
const ROOT = self.registration.scope;
const abs = (p) => new URL(p, ROOT).href;

/* Une réponse « redirigée » ne peut pas être servie pour une navigation : on la recopie. */
async function clean(res) {
  if (!res.redirected) return res;
  return new Response(await res.blob(), { status: 200, statusText: "OK", headers: res.headers });
}

/* ---------- Installation : l'appli complète, d'un seul bloc ---------- */
self.addEventListener("install", (e) => {
  e.waitUntil(
    (async () => {
      if (BUILT) {
        const cache = await caches.open(SHELL);
        const root = await fetch(new Request(ROOT, { cache: "reload" }));
        if (!root.ok) throw new Error("index introuvable");
        await cache.put(ROOT, await clean(root));
        // addAll est atomique : si un fichier manque, l'installation échoue et l'ancienne version reste en place.
        await cache.addAll(FILES.map((f) => new Request(abs(f), { cache: "reload" })));
      }
      await self.skipWaiting();
    })(),
  );
});

/* ---------- Activation : on supprime les anciennes versions, puis on charge les photos ---------- */
self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) {
        const old = (k.startsWith("repclub-shell-") && k !== SHELL) || (k.startsWith("repclub-img-") && k !== IMG) || k === "repclub-v3";
        if (old) await caches.delete(k);
      }
      await self.clients.claim();
      await warmImages();
    })(),
  );
});

/* Télécharge les photos manquantes, sans jamais faire échouer l'installation. */
async function warmImages() {
  if (!BUILT || !IMAGES.length) return;
  const cache = await caches.open(IMG);
  const have = new Set((await cache.keys()).map((r) => r.url));
  const todo = IMAGES.map(abs).filter((u) => !have.has(u));
  for (let i = 0; i < todo.length; i += 8) {
    await Promise.all(
      todo.slice(i, i + 8).map(async (u) => {
        try {
          const r = await fetch(u);
          if (r.ok) await cache.put(u, r);
        } catch {
          /* hors ligne : on réessaiera au prochain démarrage */
        }
      }),
    );
  }
}

/* ---------- Messages de la page ---------- */
self.addEventListener("message", (e) => {
  const t = e.data && e.data.type;
  if (t === "WARM") e.waitUntil(warmImages());
  if (t === "STATUS" && e.ports[0]) {
    e.waitUntil(
      (async () => {
        const n = BUILT ? (await (await caches.open(IMG)).keys()).length : 0;
        e.ports[0].postMessage({ built: BUILT, shell: SHELL_ID, images: n, total: IMAGES.length });
      })(),
    );
  }
});

/* ---------- Requêtes ---------- */
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // Open Food Facts etc. : on ne touche pas

  if (req.mode === "navigate") return e.respondWith(page(e, req));

  if (url.href.startsWith(abs("ex/"))) {
    // Photos : le cache d'abord, le réseau en secours (et on garde ce qu'on a récupéré).
    return e.respondWith(
      (async () => {
        const cache = await caches.open(IMG);
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      })(),
    );
  }

  if (url.href.startsWith(abs("assets/"))) {
    // Fichiers dont le nom contient une empreinte : jamais périmés, le cache d'abord.
    return e.respondWith(
      (async () => {
        const cache = await caches.open(SHELL);
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      })(),
    );
  }

  // Le reste (manifest, icônes) : on sert le cache et on rafraîchit en arrière-plan.
  e.respondWith(
    (async () => {
      const cache = await caches.open(SHELL);
      const hit = await cache.match(req);
      const net = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; });
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net;
    })(),
  );
});

/* Page d'accueil :
 *  - build normal : l'appli en cache, instantanée et cohérente. La nouvelle version arrive par
 *    l'installation d'un nouveau sw.js (voir main.tsx : bandeau « Mise à jour prête »).
 *  - sans plugin de build (listes vides) : réseau d'abord, pour ne jamais rester bloqué sur une vieille version.
 */
async function page(e, req) {
  const cache = await caches.open(SHELL);
  if (BUILT) {
    const hit = await cache.match(ROOT, { ignoreSearch: true });
    if (hit) return hit;
  }
  const net = fetch(req).then(async (res) => { const ok = await clean(res); if (res.ok) cache.put(ROOT, ok.clone()); return ok; });
  const timeout = new Promise((_, ko) => setTimeout(() => ko(new Error("lent")), 3000));
  try {
    return await Promise.race([net, timeout]);
  } catch {
    e.waitUntil(net.catch(() => {}));
    return (await cache.match(ROOT, { ignoreSearch: true })) || net;
  }
}


/* ---------- Minuteurs : notification de fin (+ vibration) ---------- */
let timerId = null;
self.addEventListener("message", (e) => {
  const d = e.data || {};
  if (d.type === "cancel") { clearTimeout(timerId); return; }
  if (d.type !== "timer") return;
  clearTimeout(timerId);
  const ms = d.at - Date.now();
  if (ms <= 0) return;
  timerId = setTimeout(() => {
    self.registration.showNotification("Evolve Gym", { body: (d.label || "Minuteur") + " : terminé", tag: "timer", renotify: true, vibrate: d.vibrate === false ? [] : [300, 150, 300, 150, 300], icon: abs("icon-192.png") });
  }, ms);
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then((cs) => (cs.length ? cs[0].focus() : self.clients.openWindow(ROOT))));
});
