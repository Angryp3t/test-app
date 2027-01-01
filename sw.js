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
const SHELL_ID = "20d4520b71";
const ART_ID = "385ff8aaba";
const IMAGES_ID = "eca4ca4bf2";
const FILES = ["assets/main.css","assets/main.js","assets/styles.js","assets/styles.css","assets/Tillana.woff2","assets/Almendra.woff2","assets/Cormorant.woff2","assets/BodoniModa.woff2","assets/HankenGrotesk.woff2","assets/Bricolage.woff2","assets/Encrier.woff2","assets/NationalPark.woff2","assets/Unbounded.woff2","assets/Abysse.woff2","assets/Fraunces.woff2","assets/Figtree.woff2","assets/SofiaSansExtraCondensed.woff2","favicon.png","icon-192.png","icon-512.png","icon-maskable.png","manifest.webmanifest"];
const ART = ["art/k_assis.webp","art/k_budget.webp","art/k_casque.webp","art/k_coucou.webp","art/k_dort.webp","art/k_ecrit.webp","art/k_fete.webp","art/k_lanterne.webp","art/k_lit.webp","art/k_mange.webp","art/k_pluie.webp","art/k_salut.webp","art/k_sport.webp","art/o_buche.webp","art/o_feu.webp","art/o_lan0.webp","art/o_lan1.webp","art/o_mus0.webp","art/o_mus1.webp","art/o_verre0.webp","art/o_verre1.webp","art/s_aurore.webp","art/s_ciel.webp","art/s_jour.webp","art/s_lac.webp","art/s_matin.webp","art/s_montagne.webp","art/s_nuit.webp","art/s_ocean.webp","art/s_pluie.webp","art/s_soir.webp","art/s_ville.webp","art/t_a_anemone.webp","art/t_a_arb1.webp","art/t_a_arb2.webp","art/t_a_arb3.webp","art/t_a_arb4.webp","art/t_a_corail.webp","art/t_a_disque.webp","art/t_a_h1.webp","art/t_a_h2.webp","art/t_a_h3.webp","art/t_a_h4.webp","art/t_a_h5.webp","art/t_a_lune.webp","art/t_a_med.webp","art/t_a_medal.webp","art/t_a_verre0.webp","art/t_a_verre1.webp","art/t_arc_0.webp","art/t_arc_1.webp","art/t_arc_10.webp","art/t_arc_11.webp","art/t_arc_12.webp","art/t_arc_13.webp","art/t_arc_14.webp","art/t_arc_15.webp","art/t_arc_16.webp","art/t_arc_17.webp","art/t_arc_18.webp","art/t_arc_19.webp","art/t_arc_2.webp","art/t_arc_20.webp","art/t_arc_21.webp","art/t_arc_3.webp","art/t_arc_4.webp","art/t_arc_5.webp","art/t_arc_6.webp","art/t_arc_7.webp","art/t_arc_8.webp","art/t_arc_9.webp","art/t_arc_dos.webp","art/t_c_disque.webp","art/t_c_h1.webp","art/t_c_h2.webp","art/t_c_h3.webp","art/t_c_h4.webp","art/t_c_h5.webp","art/t_c_lotus.webp","art/t_c_lune.webp","art/t_c_medal.webp","art/t_c_p0.webp","art/t_c_p1.webp","art/t_c_p2.webp","art/t_c_p3.webp","art/t_c_p4.webp","art/t_c_sol.webp","art/t_c_verre0.webp","art/t_c_verre1.webp","art/t_d_h1.webp","art/t_d_h2.webp","art/t_d_h3.webp","art/t_d_h4.webp","art/t_d_h5.webp","art/t_e_arb1.webp","art/t_e_arb2.webp","art/t_e_arb3.webp","art/t_e_arb4.webp","art/t_e_bambou.webp","art/t_e_branche.webp","art/t_e_disque.webp","art/t_e_enso.webp","art/t_e_etoile.webp","art/t_e_feuille.webp","art/t_e_fleur.webp","art/t_e_monts.webp","art/t_e_sceau.webp","art/t_e_trait.webp","art/t_e_verre0.webp","art/t_e_verre1.webp","art/t_f_disque.webp","art/t_f_etoile.webp","art/t_f_h1.webp","art/t_f_h2.webp","art/t_f_h3.webp","art/t_f_h4.webp","art/t_f_h5.webp","art/t_f_medal.webp","art/t_g_c_dos.webp","art/t_g_c_force.webp","art/t_g_c_gouter.webp","art/t_g_c_matin.webp","art/t_g_c_midi.webp","art/t_g_c_vide.webp","art/t_g_disque.webp","art/t_g_fe0.webp","art/t_g_fe1.webp","art/t_g_h1.webp","art/t_g_h2.webp","art/t_g_h3.webp","art/t_g_h4.webp","art/t_g_h5.webp","art/t_g_lun.webp","art/t_g_lune.webp","art/t_g_medal.webp","art/t_g_nu.webp","art/t_g_rosace.webp","art/t_g_sc0.webp","art/t_g_sc1.webp","art/t_g_sol0.webp","art/t_g_sol1.webp","art/t_g_verre0.webp","art/t_g_verre1.webp","art/t_ov_a_a.webp","art/t_ov_a_c.webp","art/t_ov_a_d.webp","art/t_ov_c_a.webp","art/t_ov_c_c.webp","art/t_ov_c_d.webp","art/t_ov_e_a.webp","art/t_ov_e_c.webp","art/t_ov_e_d.webp","art/t_ov_g_a.webp","art/t_ov_g_c.webp","art/t_ov_g_d.webp","art/t_ov_t_a.webp","art/t_ov_t_c.webp","art/t_ov_t_d.webp","art/t_ov_v_a.webp","art/t_ov_v_c.webp","art/t_ov_v_d.webp","art/t_ov_x_a.webp","art/t_ov_x_c.webp","art/t_ov_x_d.webp","art/t_p_a0.webp","art/t_p_a1.webp","art/t_p_a2.webp","art/t_p_a3.webp","art/t_p_a4.webp","art/t_p_a5.webp","art/t_p_disque.webp","art/t_p_etoile.webp","art/t_p_h1.webp","art/t_p_h2.webp","art/t_p_h3.webp","art/t_p_h4.webp","art/t_p_h5.webp","art/t_p_lotus.webp","art/t_p_lune.webp","art/t_p_medal.webp","art/t_p_pom0.webp","art/t_p_pom1.webp","art/t_p_pom2.webp","art/t_p_pom3.webp","art/t_p_pom4.webp","art/t_p_pom5.webp","art/t_p_q0.webp","art/t_p_q1.webp","art/t_p_q2.webp","art/t_p_q3.webp","art/t_p_q4.webp","art/t_p_q5.webp","art/t_p_soleil.webp","art/t_p_t_content.webp","art/t_p_t_ouvert.webp","art/t_p_t_triste.webp","art/t_p_verre0.webp","art/t_p_verre1.webp","art/t_r_coupe.webp","art/t_r_coupe0.webp","art/t_r_disque.webp","art/t_r_epee.webp","art/t_r_etoile.webp","art/t_r_ferme.webp","art/t_r_lant.webp","art/t_r_lant0.webp","art/t_r_lune.webp","art/t_r_oeil.webp","art/t_r_pleine.webp","art/t_r_ronde.webp","art/t_r_soleil.webp","art/t_r_tour0.webp","art/t_r_tour1.webp","art/t_r_tour2.webp","art/t_r_tour3.webp","art/t_v_arb1.webp","art/t_v_arb2.webp","art/t_v_arb3.webp","art/t_v_arb4.webp","art/t_v_h1.webp","art/t_v_h2.webp","art/t_v_h3.webp","art/t_v_h4.webp","art/t_v_h5.webp","art/t_v_lune.webp","art/t_v_medal.webp","art/t_v_petales.webp","art/t_v_verre0.webp","art/t_v_verre1.webp","art/t_x_arb1.webp","art/t_x_arb2.webp","art/t_x_arb3.webp","art/t_x_arb4.webp","art/t_x_disque.webp","art/t_x_h1.webp","art/t_x_h2.webp","art/t_x_h3.webp","art/t_x_h4.webp","art/t_x_h5.webp","art/t_x_lune.webp","art/t_x_medal.webp","art/t_x_rose.webp","art/t_x_verre0.webp","art/t_x_verre1.webp","art/v_k_assis.webp","art/v_k_budget.webp","art/v_k_casque.webp","art/v_k_coucou.webp","art/v_k_dort.webp","art/v_k_ecrit.webp","art/v_k_fete.webp","art/v_k_lanterne.webp","art/v_k_lit.webp","art/v_k_mange.webp","art/v_k_pluie.webp","art/v_k_salut.webp","art/v_k_sport.webp","art/v_o_buche.webp","art/v_o_feu.webp","art/v_o_lan0.webp","art/v_o_lan1.webp","art/v_o_mus0.webp","art/v_o_mus1.webp","art/v_o_verre0.webp","art/v_o_verre1.webp","art/v_s_ciel.webp","art/v_s_jour.webp","art/v_s_lac.webp","art/v_s_matin.webp","art/v_s_montagne.webp","art/v_s_nuit.webp","art/v_s_pluie.webp","art/v_s_soir.webp","art/v_s_ville.webp"];
const IMAGES = ["ex/1-0.jpg","ex/1-1.jpg","ex/10-0.jpg","ex/10-1.jpg","ex/100-0.jpg","ex/100-1.jpg","ex/101-0.jpg","ex/101-1.jpg","ex/102-0.jpg","ex/102-1.jpg","ex/103-0.jpg","ex/103-1.jpg","ex/106-0.jpg","ex/106-1.jpg","ex/108-0.jpg","ex/108-1.jpg","ex/109-0.jpg","ex/109-1.jpg","ex/11-0.jpg","ex/11-1.jpg","ex/110-0.jpg","ex/110-1.jpg","ex/111-0.jpg","ex/111-1.jpg","ex/112-0.jpg","ex/112-1.jpg","ex/113-0.jpg","ex/113-1.jpg","ex/114-0.jpg","ex/114-1.jpg","ex/115-0.jpg","ex/115-1.jpg","ex/116-0.jpg","ex/116-1.jpg","ex/117-0.jpg","ex/117-1.jpg","ex/118-0.jpg","ex/118-1.jpg","ex/119-0.jpg","ex/119-1.jpg","ex/12-0.jpg","ex/12-1.jpg","ex/120-0.jpg","ex/120-1.jpg","ex/121-0.jpg","ex/121-1.jpg","ex/122-0.jpg","ex/122-1.jpg","ex/123-0.jpg","ex/123-1.jpg","ex/124-0.jpg","ex/124-1.jpg","ex/125-0.jpg","ex/125-1.jpg","ex/126-0.jpg","ex/126-1.jpg","ex/127-0.jpg","ex/127-1.jpg","ex/128-0.jpg","ex/128-1.jpg","ex/129-0.jpg","ex/129-1.jpg","ex/13-0.jpg","ex/13-1.jpg","ex/130-0.jpg","ex/130-1.jpg","ex/131-0.jpg","ex/131-1.jpg","ex/132-0.jpg","ex/132-1.jpg","ex/133-0.jpg","ex/133-1.jpg","ex/134-0.jpg","ex/134-1.jpg","ex/135-0.jpg","ex/135-1.jpg","ex/137-0.jpg","ex/137-1.jpg","ex/138-0.jpg","ex/138-1.jpg","ex/139-0.jpg","ex/139-1.jpg","ex/14-0.jpg","ex/14-1.jpg","ex/140-0.jpg","ex/140-1.jpg","ex/141-0.jpg","ex/141-1.jpg","ex/143-0.jpg","ex/143-1.jpg","ex/144-0.jpg","ex/144-1.jpg","ex/145-0.jpg","ex/145-1.jpg","ex/146-0.jpg","ex/146-1.jpg","ex/148-0.jpg","ex/148-1.jpg","ex/149-0.jpg","ex/149-1.jpg","ex/15-0.jpg","ex/15-1.jpg","ex/150-0.jpg","ex/150-1.jpg","ex/151-0.jpg","ex/151-1.jpg","ex/152-0.jpg","ex/152-1.jpg","ex/153-0.jpg","ex/153-1.jpg","ex/154-0.jpg","ex/154-1.jpg","ex/155-0.jpg","ex/155-1.jpg","ex/156-0.jpg","ex/156-1.jpg","ex/157-0.jpg","ex/157-1.jpg","ex/158-0.jpg","ex/158-1.jpg","ex/159-0.jpg","ex/159-1.jpg","ex/16-0.jpg","ex/16-1.jpg","ex/160-0.jpg","ex/160-1.jpg","ex/161-0.jpg","ex/161-1.jpg","ex/162-0.jpg","ex/162-1.jpg","ex/163-0.jpg","ex/163-1.jpg","ex/164-0.jpg","ex/164-1.jpg","ex/165-0.jpg","ex/165-1.jpg","ex/166-0.jpg","ex/166-1.jpg","ex/167-0.jpg","ex/167-1.jpg","ex/168-0.jpg","ex/168-1.jpg","ex/169-0.jpg","ex/169-1.jpg","ex/17-0.jpg","ex/17-1.jpg","ex/170-0.jpg","ex/170-1.jpg","ex/171-0.jpg","ex/171-1.jpg","ex/172-0.jpg","ex/172-1.jpg","ex/173-0.jpg","ex/173-1.jpg","ex/174-0.jpg","ex/174-1.jpg","ex/175-0.jpg","ex/175-1.jpg","ex/176-0.jpg","ex/176-1.jpg","ex/18-0.jpg","ex/18-1.jpg","ex/19-0.jpg","ex/19-1.jpg","ex/2-0.jpg","ex/2-1.jpg","ex/20-0.jpg","ex/20-1.jpg","ex/21-0.jpg","ex/21-1.jpg","ex/22-0.jpg","ex/22-1.jpg","ex/23-0.jpg","ex/23-1.jpg","ex/24-0.jpg","ex/24-1.jpg","ex/25-0.jpg","ex/25-1.jpg","ex/26-0.jpg","ex/26-1.jpg","ex/27-0.jpg","ex/27-1.jpg","ex/28-0.jpg","ex/28-1.jpg","ex/29-0.jpg","ex/29-1.jpg","ex/3-0.jpg","ex/3-1.jpg","ex/30-0.jpg","ex/30-1.jpg","ex/31-0.jpg","ex/31-1.jpg","ex/32-0.jpg","ex/32-1.jpg","ex/33-0.jpg","ex/33-1.jpg","ex/34-0.jpg","ex/34-1.jpg","ex/35-0.jpg","ex/35-1.jpg","ex/36-0.jpg","ex/36-1.jpg","ex/37-0.jpg","ex/37-1.jpg","ex/38-0.jpg","ex/38-1.jpg","ex/39-0.jpg","ex/39-1.jpg","ex/4-0.jpg","ex/4-1.jpg","ex/40-0.jpg","ex/40-1.jpg","ex/41-0.jpg","ex/41-1.jpg","ex/42-0.jpg","ex/42-1.jpg","ex/43-0.jpg","ex/43-1.jpg","ex/44-0.jpg","ex/44-1.jpg","ex/45-0.jpg","ex/45-1.jpg","ex/46-0.jpg","ex/46-1.jpg","ex/47-0.jpg","ex/47-1.jpg","ex/48-0.jpg","ex/48-1.jpg","ex/49-0.jpg","ex/49-1.jpg","ex/5-0.jpg","ex/5-1.jpg","ex/50-0.jpg","ex/50-1.jpg","ex/51-0.jpg","ex/51-1.jpg","ex/52-0.jpg","ex/52-1.jpg","ex/53-0.jpg","ex/53-1.jpg","ex/54-0.jpg","ex/54-1.jpg","ex/55-0.jpg","ex/56-0.jpg","ex/56-1.jpg","ex/57-0.jpg","ex/57-1.jpg","ex/58-0.jpg","ex/58-1.jpg","ex/59-0.jpg","ex/59-1.jpg","ex/6-0.jpg","ex/6-1.jpg","ex/60-0.jpg","ex/60-1.jpg","ex/61-0.jpg","ex/62-0.jpg","ex/62-1.jpg","ex/63-0.jpg","ex/63-1.jpg","ex/64-0.jpg","ex/64-1.jpg","ex/65-0.jpg","ex/65-1.jpg","ex/66-0.jpg","ex/66-1.jpg","ex/67-0.jpg","ex/67-1.jpg","ex/68-0.jpg","ex/68-1.jpg","ex/69-0.jpg","ex/69-1.jpg","ex/7-0.jpg","ex/7-1.jpg","ex/70-0.jpg","ex/70-1.jpg","ex/71-0.jpg","ex/71-1.jpg","ex/72-0.jpg","ex/72-1.jpg","ex/73-0.jpg","ex/73-1.jpg","ex/74-0.jpg","ex/74-1.jpg","ex/75-0.jpg","ex/75-1.jpg","ex/76-0.jpg","ex/76-1.jpg","ex/77-0.jpg","ex/77-1.jpg","ex/78-0.jpg","ex/78-1.jpg","ex/79-0.jpg","ex/79-1.jpg","ex/8-0.jpg","ex/8-1.jpg","ex/80-0.jpg","ex/80-1.jpg","ex/81-0.jpg","ex/81-1.jpg","ex/82-0.jpg","ex/82-1.jpg","ex/83-0.jpg","ex/83-1.jpg","ex/84-0.jpg","ex/84-1.jpg","ex/85-0.jpg","ex/85-1.jpg","ex/86-0.jpg","ex/86-1.jpg","ex/87-0.jpg","ex/87-1.jpg","ex/88-0.jpg","ex/88-1.jpg","ex/89-0.jpg","ex/89-1.jpg","ex/9-0.jpg","ex/9-1.jpg","ex/90-0.jpg","ex/90-1.jpg","ex/91-0.jpg","ex/91-1.jpg","ex/92-0.jpg","ex/92-1.jpg","ex/93-0.jpg","ex/93-1.jpg","ex/94-0.jpg","ex/94-1.jpg","ex/95-0.jpg","ex/95-1.jpg","ex/96-0.jpg","ex/96-1.jpg","ex/97-0.jpg","ex/97-1.jpg","ex/98-0.jpg","ex/98-1.jpg"];

const BUILT = !SHELL_ID.startsWith("__");
const SHELL = "repclub-shell-" + SHELL_ID;
const IMG = "repclub-img-" + IMAGES_ID;
const DECO = "repclub-art-" + ART_ID; // décors et objets des styles, à part : les changer ne retélécharge pas les photos d'exercices
const boite = (u) => (u.startsWith(abs("art/")) ? DECO : IMG);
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
        const old = (k.startsWith("repclub-shell-") && k !== SHELL) || (k.startsWith("repclub-img-") && k !== IMG) || (k.startsWith("repclub-art-") && k !== DECO) || k === "repclub-v3";
        if (old) await caches.delete(k);
      }
      await self.clients.claim();
      await warmImages();
    })(),
  );
});

/* Télécharge les photos manquantes, sans jamais faire échouer l'installation. */
async function warmImages() {
  if (!BUILT) return;
  for (const [nom, liste] of [[DECO, ART], [IMG, IMAGES]]) {
    const cache = await caches.open(nom);
    const have = new Set((await cache.keys()).map((r) => r.url));
    const todo = liste.map(abs).filter((u) => !have.has(u));
    for (let i = 0; i < todo.length; i += 8) {
      await Promise.all(
        todo.slice(i, i + 8).map(async (u) => {
          try {
            const r = await fetch(new Request(u, { cache: nom === DECO ? "reload" : "default" }));
            if (r.ok) await cache.put(u, r);
          } catch {
            /* hors ligne : on réessaiera au prochain démarrage */
          }
        }),
      );
    }
  }
}

/* ---------- Messages de la page ---------- */
self.addEventListener("message", (e) => {
  const t = e.data && e.data.type;
  if (t === "WARM") e.waitUntil(warmImages());
  if (t === "STATUS" && e.ports[0]) {
    e.waitUntil(
      (async () => {
        const n = BUILT ? (await (await caches.open(IMG)).keys()).length + (await (await caches.open(DECO)).keys()).length : 0;
        e.ports[0].postMessage({ built: BUILT, shell: SHELL_ID, images: n, total: IMAGES.length + ART.length });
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

  if (url.href.startsWith(abs("ex/")) || url.href.startsWith(abs("art/"))) {
    // Photos : le cache d'abord, le réseau en secours (et on garde ce qu'on a récupéré).
    return e.respondWith(
      (async () => {
        const cache = await caches.open(boite(url.href));
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      })(),
    );
  }

  if (url.href.startsWith(abs("assets/"))) {
    // Noms fixes (main.js, main.css…) : le cache d'abord. Il est refait en entier à chaque nouvelle empreinte SHELL_ID.
    return e.respondWith(
      (async () => {
        const cache = await caches.open(SHELL);
        const hit = await cache.match(req, { ignoreSearch: true });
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
let timerId = null, warnId = null;
const sayEnd = (l) => (/^repos/i.test(l) ? "BAM 💥 ton temps de repos est fini !" : /chauff/i.test(l) ? "BAM 💥 échauffement terminé, on attaque !" : "BAM 💥 " + (l || "Minuteur") + " : terminé !");
const closeTimers = () => self.registration.getNotifications({ tag: "timer" }).then((ns) => ns.forEach((n) => n.close()));
// une seule notification à la fois : la nouvelle remplace la précédente
const note = (body, vibrate) => closeTimers().then(() => self.registration.showNotification("Evolve Gym", { body, vibrate, tag: "timer", renotify: true, icon: abs("icon-192.png") }));
self.addEventListener("message", (e) => {
  const d = e.data || {};
  if (d.type === "cancel") { clearTimeout(timerId); clearTimeout(warnId); e.waitUntil(closeTimers()); return; }
  if (d.type !== "timer") return;
  clearTimeout(timerId); clearTimeout(warnId);
  e.waitUntil(closeTimers());
  const ms = d.at - Date.now();
  if (ms <= 0) return;
  const vib = d.vibrate === false ? [] : [400, 150, 400, 150, 400];
  const kind = (d.label || "").split(" · ")[0] || "Minuteur";
  // waitUntil garde le service worker éveillé jusqu'à la fin du minuteur (le navigateur peut quand même l'interrompre).
  e.waitUntil(new Promise((done) => {
    if (d.warn && ms > 61000) warnId = setTimeout(() => {
      // en retard (service worker mis en pause) : on n'affiche plus « 1 minute »
      if (Date.now() < d.at - 40000) note("⏳ " + kind + " : 1 minute restante", d.vibrate === false ? [] : [150, 80, 150]);
    }, ms - 60000);
    timerId = setTimeout(() => {
      if (Date.now() < d.at + 90000) note(sayEnd(d.label), vib).then(done, done); else done();
    }, ms);
    setTimeout(done, ms + 5000);
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then((cs) => (cs.length ? cs[0].focus() : self.clients.openWindow(ROOT))));
});
