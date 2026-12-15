"use strict";
/* EagleTek Launcher — aucun fichier de jeu n'est inclus.
   Les clients sont importés par l'utilisateur (IndexedDB) ou chargés depuis son URL. */

const CATALOG = [
  {id:"classic", version:"Classic", name:"Minecraft Classic (officiel, gratuit)", era:"legacy", status:"stable", runtime:"web",
   desc:"La version 2009 hébergée par Mojang. Se lance directement, sans import.", url:"https://classic.minecraft.net/", external:true},
  {id:"indev", version:"Indev", name:"Eaglercraft Indev", era:"legacy", status:"community", runtime:"js",
   desc:"Le tout début : une maison, des briques, la nostalgie pure. Port communautaire."},
  {id:"a126", version:"Alpha 1.2.6", name:"Eaglercraft Alpha", era:"legacy", status:"community", runtime:"js",
   desc:"L'Alpha historique, avant les lits et les villages. Port communautaire."},
  {id:"b13", version:"Beta 1.3", name:"Eaglercraft Beta 1.3", era:"legacy", status:"community", runtime:"js",
   desc:"L'arrivée des lits. Port communautaire léger, parfait sur petite machine."},
  {id:"b173", version:"Beta 1.7.3", name:"Eaglercraft Beta 1.7.3", era:"legacy", status:"community", runtime:"js",
   desc:"La Beta préférée des anciens, juste avant l'Adventure Update."},
  {id:"v152", version:"1.5.2", name:"Eaglercraft (original)", era:"release", status:"stable", runtime:"js",
   desc:"Le premier Eaglercraft de lax1dude. Multi via wss://, très léger, idéal Chromebook."},
  {id:"v164", version:"1.6.4", name:"Eaglercraft 1.6.4", era:"release", status:"community", runtime:"js",
   desc:"Chevaux et tapis. Port communautaire non officiel."},
  {id:"v188", version:"1.8.8", name:"EaglercraftX — JavaScript", era:"release", status:"stable", runtime:"js",
   desc:"La référence : solo, multi, resource packs. Compatibilité maximale, Safari inclus.", recommended:true},
  {id:"v188w", version:"1.8.8", name:"EaglercraftX — WASM-GC", era:"release", status:"stable", runtime:"wasm",
   desc:"Le même 1.8.8 compilé en WebAssembly : nettement plus de FPS sur Chrome/Edge récents."},
  {id:"v194", version:"1.9.4", name:"Eaglercraft 1.9.4", era:"release", status:"community", runtime:"js",
   desc:"Combat update et End revu. Port communautaire."},
  {id:"v1122", version:"1.12.2", name:"Eaglercraft 1.12.2 — JavaScript", era:"release", status:"stable", runtime:"js",
   desc:"World of Color : béton, terracotta, perroquets. Le plus récent des ports stables."},
  {id:"v1122w", version:"1.12.2", name:"Eaglercraft 1.12.2 — WASM-GC", era:"release", status:"stable", runtime:"wasm",
   desc:"1.12.2 en WebAssembly : la version à choisir si ton navigateur le supporte."},
  {id:"v1132", version:"1.13.2", name:"Eaglercraft 1.13.2", era:"release", status:"experimental", runtime:"wasm",
   desc:"Update Aquatic porté par la communauté. Expérimental, performances variables."},
  {id:"v114", version:"1.14", name:"Eaglercraft 1.14", era:"release", status:"experimental", runtime:"wasm",
   desc:"Village & Pillage en port communautaire. À tester, pas à promettre."},
  {id:"v120", version:"1.20.x", name:"EaglercraftZ / ports 1.20", era:"modern", status:"experimental", runtime:"wasm",
   desc:"Ports récents très lourds et instables selon les builds. Importe le tien si tu en as un."},
  {id:"v2612", version:"26.1.2", name:"EaglercraftX 26.1.2 (q13x)", era:"modern", status:"experimental", runtime:"wasm",
   desc:"Le port moderne de q13x : preuve de concept, jusqu'à ~2 Go de RAM, pas de son, serveurs compatibles rares."},
  {id:"v262", version:"26.2", name:"Eaglercraft 26.2 « zeus »", era:"modern", status:"community", runtime:"wasm",
   desc:"Proposé sur le site EagleCraft/Eaglercraft, avec build offline (~58 Mo). Lourd : machine récente conseillée."},
  {id:"v263", version:"26.3", name:"Eaglercraft 26.3", era:"modern", status:"community", runtime:"wasm",
   desc:"La plus récente du site EagleCraft/Eaglercraft, en navigateur. Pas de build offline officiel : colle ton URL ou importe ton fichier."},
  {id:"v264", version:"26.4", name:"Eaglercraft 26.4 « Deep Freeze »", era:"modern", status:"community", runtime:"wasm",
   desc:"La toute dernière, proposée sur eaglercraft.com : grottes de glace et nouveautés Deep Freeze. Très lourde, navigateur récent requis."},
  {id:"preclassic", version:"Pre-Classic", name:"Eaglercraft Pre-Classic", era:"legacy", status:"community", runtime:"js",
   desc:"Les tout premiers prototypes de 2009. Port communautaire."},
  {id:"a10", version:"Alpha 1.0", name:"Eaglercraft Alpha 1.0", era:"legacy", status:"community", runtime:"js",
   desc:"Survie Alpha des débuts. Port communautaire."},
  {id:"b102", version:"Beta 1.0.2", name:"Eaglercraft Beta 1.0.2", era:"legacy", status:"community", runtime:"js",
   desc:"La Beta vient de naître. Port communautaire."},
  {id:"b11", version:"Beta 1.1", name:"Eaglercraft Beta 1.1", era:"legacy", status:"community", runtime:"js",
   desc:"Beta 1.1 portée par la communauté."},
  {id:"b164", version:"Beta 1.6.4", name:"Eaglercraft Beta 1.6.4", era:"legacy", status:"community", runtime:"js",
   desc:"Cartes et trappes arrivent. Port communautaire."},
  {id:"b181", version:"Beta 1.8.1", name:"Eaglercraft Beta 1.8.1", era:"legacy", status:"community", runtime:"js",
   desc:"Adventure Update : faim, sprint, Endermen. Port communautaire."},
  {id:"b19", version:"Beta 1.9", name:"Eaglercraft Beta 1.9", era:"legacy", status:"community", runtime:"js",
   desc:"Pré-release de la 1.0, End en chantier. Port communautaire."},
  {id:"v100", version:"1.0", name:"Eaglercraft 1.0", era:"release", status:"community", runtime:"js",
   desc:"La sortie officielle de 2011. Port communautaire."},
  {id:"v110", version:"1.1", name:"Eaglercraft 1.1", era:"release", status:"community", runtime:"js",
   desc:"Œufs d'apparition et superplat. Port communautaire."},
  {id:"v123", version:"1.2.3", name:"Eaglercraft 1.2.3", era:"release", status:"community", runtime:"js",
   desc:"Jungle et ocelots. Port communautaire."},
  {id:"v125", version:"1.2.5", name:"Eaglercraft 1.2.5", era:"release", status:"community", runtime:"js",
   desc:"La 1.2.5, très jouée en moddé à l'époque. Port communautaire."},
  {id:"v132", version:"1.3.2", name:"Eaglercraft 1.3.2", era:"release", status:"community", runtime:"js",
   desc:"Échanges avec les villageois, solo intégré. Port communautaire."},
  {id:"v147", version:"1.4.7", name:"Eaglercraft 1.4.7", era:"release", status:"community", runtime:"js",
   desc:"Pretty Scary Update : Wither et enclumes. Port communautaire."},
  {id:"v1710", version:"1.7.10", name:"Eaglercraft 1.7.10", era:"release", status:"community", runtime:"js",
   desc:"La grande époque moddée. Port communautaire."},
  {id:"v1144", version:"1.14.4", name:"Eaglercraft 1.14.4", era:"release", status:"experimental", runtime:"wasm",
   desc:"Village & Pillage, build communautaire expérimental."},
  {id:"v1152", version:"1.15.2", name:"Eaglercraft 1.15.2", era:"release", status:"experimental", runtime:"wasm",
   desc:"Buzzy Bees en port communautaire expérimental."},
  {id:"v1165", version:"1.16.5", name:"Eaglercraft 1.16.5", era:"modern", status:"experimental", runtime:"wasm",
   desc:"Nether Update : netherite et bastions. Port WASM lourd : peut crasher (mémoire) sur GPU ancien / Firefox — fenêtre réduite ou Chrome/Edge conseillés."},
  {id:"v1194", version:"1.19.4", name:"Eaglercraft 1.19.4", era:"modern", status:"experimental", runtime:"wasm",
   desc:"Wild Update portée par la communauté. Très lourd."},
  {id:"v1206", version:"1.20.6", name:"EaglercraftX 1.20.6", era:"modern", status:"experimental", runtime:"wasm",
   desc:"Trails & Tales en port communautaire. Machine récente requise."},
  {id:"v12111", version:"1.21.11", name:"Eaglercraft 1.21.11", era:"modern", status:"experimental", runtime:"wasm",
   desc:"Dernière 1.x avant la numérotation 26.x. Port communautaire non officiel, très lourd."},
  {id:"bedrock", version:"Bedrock", name:"Eaglercraft Bedrock", era:"modern", status:"experimental", runtime:"wasm",
   desc:"Lignée Bedrock dans le navigateur, proposée par la communauté. Expérimental."},
  {id:"resent", version:"1.8.8", name:"Resent Client (PvP)", era:"client", status:"community", runtime:"wasm",
   desc:"Client PvP 1.8.8 : keystrokes, CPS, animations. Importe ton build."},
  {id:"tuff", version:"1.12.2", name:"Tuff Client", era:"client", status:"community", runtime:"wasm",
   desc:"Client communautaire 1.12.2 au look moderne."},
  {id:"eaglerforge", version:"1.8.8", name:"EaglerForge", era:"client", status:"community", runtime:"js",
   desc:"Base moddable 1.8.8 pour mods navigateur."},
  {id:"shadow", version:"1.8.8", name:"Shadow Client", era:"client", status:"community", runtime:"wasm",
   desc:"Client PvP communautaire 1.8.8."},
  {id:"modpack", version:"Modpacks", name:"Eagler Modpacks", era:"client", status:"community", runtime:"wasm",
   desc:"Ultimate, Explore, Tech, Magic, Sky Factory… Importe le pack que tu possèdes."},
  {id:"webcraft", version:"26.3", name:"Webcraft (build maison)", era:"modern", status:"experimental", runtime:"wasm",
   desc:"Compilé depuis TA propre installation officielle. Le launcher charge ton build, rien d'autre."},
];

/* Instances publiques par défaut : zéro installation, un clic = jouer,
   intégré dans le launcher (pas de nouvel onglet).
   eaglercraft.com envoie X-Frame-Options: DENY (intégration impossible),
   on ouvre directement l'URL du client (pas le site autour), qui accepte l'iframe.
   EagleTek n'héberge aucun fichier du jeu ; un import .html ou une URL perso
   remplace toujours le défaut. */
const DEFAULT_INSTANCES = {
  classic:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/c0.30-offline/index.html",
  indev:"https://featherlauncher.vercel.app/clients/indev/index.html",
  a126:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/a1.2.6-offline/index.html",
  b13:"https://featherlauncher.vercel.app/clients/b1.3/index.html",
  b173:"https://featherlauncher.vercel.app/clients/b1.7.3/index.html",
  v152:"https://featherlauncher.vercel.app/clients/1.5.2/index.html",
  v164:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/1.6.4-offline/index.html",
  v188:"https://featherlauncher.vercel.app/clients/1.8.8-js/index.html",
  v188w:"https://featherlauncher.vercel.app/clients/1.8.8-wasm/index.html",
  v194:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/1.9.4/index.html",
  v1122:"https://featherlauncher.vercel.app/clients/1.12.2-js/index.html",
  v1122w:"https://featherlauncher.vercel.app/clients/1.12.2-wasm/index.html",
  v1132:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/1.13.2-wasm/index.html",
  v114:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/1.14.4-wasm/index.html",
  v120:"https://eaglercraftlaunchers.github.io/featherlauncher-clientextras/1.20.6-wasm/index.html",
  v2612:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/26.1.2-wasm/index.html",
  v262:"https://featherlauncher.vercel.app/clients/26.2/index.html",
  v263:"https://featherlauncher.vercel.app/clients/26.3/index.html",
  v264:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/26.4-wasm/index.html",
  modpack:"https://featherlauncher.vercel.app/play.html#modpack-ultimate-1-6-4-wasm",
  preclassic:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/rd-161348-wasm/index.html",
  a10:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/a1.0.16_02-wasm/index.html",
  b102:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/b1.0.2/index.html",
  b11:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/b1.1-offline/index.html",
  b164:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/b1.6.4/index.html",
  b181:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/b1.8.1/index.html",
  b19:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/b1.9/index.html",
  v100:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/1.0-offline/index.html",
  v110:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/1.1/index.html",
  v123:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/1.2.3/index.html",
  v125:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/1.2.5-wasm/index.html",
  v132:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/1.3.2-wasm/index.html",
  v147:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/1.4.7/index.html",
  v1710:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/1.7.10-wasm/index.html",
  v1144:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/1.14.4-wasm/index.html",
  v1152:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/1.15.2/index.html",
  v1165:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/1.16.5/index.html",
  v1194:"https://eaglercraftlaunchers.github.io/featherlauncher-versions2/1.19.4/index.html",
  v1206:"https://eaglercraftlaunchers.github.io/featherlauncher-clientextras/1.20.6-wasm/index.html",
  v12111:"https://featherlauncher.vercel.app/clients/1.21.11-js/index.html",
  bedrock:"https://featherlauncher.vercel.app/clients/bedrock/index.html",
  resent:"https://featherlauncher.vercel.app/clients/resent-1.8.8-wasm/index.html",
  tuff:"https://featherlauncher.vercel.app/clients/tuff-1.12.2-wasm/index.html",
  eaglerforge:"https://featherlauncher.vercel.app/clients/eaglerforge/index.html",
  shadow:"https://featherlauncher.vercel.app/clients/shadow-1.8.8-js/index.html"
};

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const LS_KEY = "eagletek-launcher-v1";

const defaultState = () => ({
  pseudo: "Joueur", skin: null, favorites: [], recent: [], urls: {}, customs: [],
  servers: [], settings: { fullscreen:true, newTab:false, warnExit:true, runtime:"auto" },
  heroRuntime: "auto",
});
let state = loadState();
if (!state._integrated){ state.settings.newTab = false; state._integrated = true; }
let installed = new Map(); // id -> {name,size,at}
let currentFilter = "all";
let configTarget = null;
let currentGame = null; // {id,url,title}
let deferredInstall = null;

function loadState(){
  try { return Object.assign(defaultState(), JSON.parse(localStorage.getItem(LS_KEY) || "{}")); }
  catch { return defaultState(); }
}
const LS_BACKUPS = "eagletek-backups-v1";
let lastSnapshot = 0;
function save(){
  localStorage.setItem(LS_KEY, JSON.stringify(state));
  const now = Date.now();
  if (now - lastSnapshot > 30000){ lastSnapshot = now; snapshot("auto"); }
}
function loadBackups(){ try { return JSON.parse(localStorage.getItem(LS_BACKUPS) || "[]"); } catch { return []; } }
function snapshot(reason){
  try {
    const list = loadBackups();
    const data = JSON.stringify(state);
    if (list[0] && JSON.stringify(list[0].state) === data && reason === "auto") return;
    list.unshift({ at: Date.now(), reason, state: JSON.parse(data) });
    localStorage.setItem(LS_BACKUPS, JSON.stringify(list.slice(0, 8)));
    renderBackups();
  } catch { /* stockage plein : on n'écrase rien */ }
}
function renderBackups(){
  const wrap = $("#backupList"); if (!wrap) return;
  const list = loadBackups();
  wrap.innerHTML = list.length ? list.map((b,i) => `
    <div class="server"><div class="meta"><strong>${new Date(b.at).toLocaleString("fr-FR")}</strong>
      <small>${b.reason === "manual" ? "Manuelle" : "Automatique"} · ${esc(b.state.pseudo||"")} · ${(b.state.servers||[]).length} serveur(s) · ${(b.state.favorites||[]).length} favori(s)</small></div>
      <button class="btn small primary" data-backup-restore="${i}">Restaurer</button>
      <button class="btn small danger" data-backup-del="${i}">Supprimer</button></div>`).join("")
    : '<p class="empty">Aucune sauvegarde pour l’instant. Une sauvegarde auto est créée à chaque changement.</p>';
}
async function exportBackup(){
  snapshot("manual");
  const clients = [];
  try { for (const r of await dbAll()){
    const buf = new Uint8Array(await r.blob.arrayBuffer()); let bin = "";
    for (let i=0;i<buf.length;i+=32768) bin += String.fromCharCode(...buf.subarray(i,i+32768));
    clients.push({ id:r.id, name:r.name, at:r.at, data:btoa(bin) });
  } } catch {}
  const payload = { app:"eagletek-launcher", format:1, at:new Date().toISOString(), state, clients };
  const blob = new Blob([JSON.stringify(payload)], { type:"application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "eagletek-sauvegarde-" + new Date().toISOString().slice(0,10) + ".json";
  a.click(); URL.revokeObjectURL(a.href);
  toast(`Sauvegarde exportée (${clients.length} client(s) importé(s) inclus).`);
}
async function importBackup(file){
  const data = JSON.parse(await file.text());
  const st = data.state || data; // accepte aussi l'ancienne config simple
  snapshot("manual");
  state = Object.assign(defaultState(), st); save();
  let n = 0;
  for (const c of (data.clients || [])){
    try {
      const bin = atob(c.data), buf = new Uint8Array(bin.length);
      for (let i=0;i<bin.length;i++) buf[i] = bin.charCodeAt(i);
      await dbPut({ id:c.id, name:c.name, at:c.at || Date.now(), blob:new Blob([buf], {type:"text/html"}) }); n++;
    } catch {}
  }
  await refreshInstalled(); bindSettings(); fillServerVersions(); renderAll();
  toast(`Sauvegarde restaurée${n ? `, ${n} client(s) réinstallé(s)` : ""}.`);
}
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove("show"), 3400);
}
function esc(s){ return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function fmtSize(n){ return n > 1048576 ? (n/1048576).toFixed(1)+" Mo" : Math.max(1,Math.round(n/1024))+" Ko"; }
const wasmGC = (() => { try { return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,95,1,120,0])); } catch { return false; } })();
const jspi = typeof WebAssembly !== "undefined" && "Suspending" in WebAssembly;
const webgl2 = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
const sab = typeof SharedArrayBuffer !== "undefined";
const wasmSupported = wasmGC && jspi;
function runtimeReport(){
  return `WASM-GC ${wasmGC?"oui":"non"} · JSPI ${jspi?"oui":"non"} · WebGL2 ${webgl2?"oui":"non"} · SharedArrayBuffer ${sab?"oui":"non"}`;
}

/* ---------- IndexedDB : clients importés ---------- */
const dbPromise = new Promise((resolve, reject) => {
  const req = indexedDB.open("eagletek-clients", 1);
  req.onupgradeneeded = () => req.result.createObjectStore("clients", { keyPath:"id" });
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});
async function dbTx(mode, fn){
  const db = await dbPromise;
  return new Promise((resolve, reject) => {
    const tx = db.transaction("clients", mode);
    const req = fn(tx.objectStore("clients"));
    tx.oncomplete = () => resolve(req && req.result);
    tx.onerror = () => reject(tx.error);
  });
}
const dbPut = rec => dbTx("readwrite", s => s.put(rec));
const dbGet = id => dbTx("readonly", s => s.get(id));
const dbDel = id => dbTx("readwrite", s => s.delete(id));
const dbAll = () => dbTx("readonly", s => s.getAll());

async function refreshInstalled(){
  installed = new Map();
  try { for (const r of await dbAll()) installed.set(r.id, { name:r.name, size:r.blob.size, at:r.at }); }
  catch { /* IndexedDB indisponible : le launcher reste utilisable via URL */ }
}
function allVersions(){ return [...CATALOG, ...state.customs]; }
function versionById(id){ return allVersions().find(v => v.id === id); }
/* Builds WASM alternatifs : utilisés seulement si le navigateur les supporte
   vraiment (WASM-GC + JSPI) ; sinon le build JS par défaut, plus léger à
   charger sur GPU/CPU anciens. */
const WASM_INSTANCES = {
  v1152:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/1.15.2-wasm/index.html",
  v1194:"https://eaglercraftlaunchers.github.io/featherlauncher-versions1/1.19.4-wasm/index.html",
  v12111:"https://featherlauncher.vercel.app/clients/1.21.11-wasm/index.html",
};
function sourceUrl(v){
  if (state.urls[v.id] || v.url) return state.urls[v.id] || v.url;
  if (WASM_INSTANCES[v.id] && wasmSupported && state.settings.runtime === "wasm") return WASM_INSTANCES[v.id];
  return DEFAULT_INSTANCES[v.id] || "";
}
function isDefaultInstance(v){ return !installed.has(v.id) && !state.urls[v.id] && !v.url && !!DEFAULT_INSTANCES[v.id]; }
function isReady(v){ return installed.has(v.id) || !!sourceUrl(v); }

/* ---------- Rendu ---------- */
function badges(v){
  const b = [];
  if (v.recommended) b.push('<span class="badge stable">Recommandée</span>');
  if (v.status === "stable") b.push('<span class="badge stable">Stable</span>');
  if (v.status === "community") b.push('<span class="badge">Communauté</span>');
  if (v.status === "experimental") b.push('<span class="badge exp">Expérimentale</span>');
  if (v.runtime === "wasm") b.push('<span class="badge wasm">WASM-GC</span>');
  if (v.runtime === "js") b.push('<span class="badge">JavaScript</span>');
  if (installed.has(v.id)) b.push(`<span class="badge installed">Installé · ${fmtSize(installed.get(v.id).size)}</span>`);
  else if (state.urls[v.id]) b.push('<span class="badge installed">URL perso</span>');
  else if (sourceUrl(v)) b.push('<span class="badge installed">Prêt · intégré, zéro install</span>');
  return b.join("");
}
function card(v){
  const fav = state.favorites.includes(v.id);
  const ready = isReady(v);
  return `<article class="card" data-id="${v.id}">
    <div class="card-top">
      <div><div class="ver">${esc(v.version)}</div><div class="name">${esc(v.name)}</div></div>
      <button class="fav ${fav?"on":""}" data-act="fav" title="Favori" aria-label="Favori">${fav?"★":"☆"}</button>
    </div>
    <div class="badges">${badges(v)}</div>
    <p>${esc(v.desc)}</p>
    <div class="card-actions">
      <button class="btn ${ready?"primary":""}" data-act="launch">${ready?"▶ Jouer":"Installer"}</button>
      <button class="btn icon" data-act="config" title="Configurer (import / URL)" aria-label="Configurer">⋯</button>
    </div>
  </article>`;
}
function matches(v){
  const q = $("#search").value.trim().toLowerCase();
  if (q && !`${v.version} ${v.name} ${v.desc} ${v.runtime}`.toLowerCase().includes(q)) return false;
  switch(currentFilter){
    case "stable": return v.status === "stable";
    case "wasm": return v.runtime === "wasm";
    case "legacy": return v.era === "legacy";
    case "experimental": return v.status === "experimental";
    case "modern": return v.era === "modern";
    case "client": return v.era === "client";
    case "installed": return isReady(v);
    case "favorites": return state.favorites.includes(v.id);
    default: return true;
  }
}
function renderVersions(){
  const order={legacy:0,release:1,modern:2,client:3}; const list = allVersions().filter(matches).sort((a,b)=>(order[a.era]??9)-(order[b.era]??9));
  $("#versionGrid").innerHTML = list.map(card).join("");
  $("#versionEmpty").hidden = list.length > 0;
}
function renderRecent(){
  const ids = [...new Set([...state.recent, ...state.favorites])].slice(0,4);
  const list = ids.map(versionById).filter(Boolean);
  $("#recentGrid").innerHTML = list.map(card).join("");
  $("#recentEmpty").style.display = list.length ? "none" : "";
}
function renderServers(){
  const wrap = $("#serverList");
  $("#serverEmpty").style.display = state.servers.length ? "none" : "";
  wrap.innerHTML = state.servers.map((s,i) => `
    <div class="server" data-i="${i}">
      <span class="dot" data-dot></span>
      <div class="meta"><strong>${esc(s.name)}</strong> <span class="badge">${esc(s.version||"")}</span>
        <small>${esc(s.url)}</small><small data-status>Non testé</small></div>
      <button class="btn small" data-sact="ping">Tester</button>
      <button class="btn small" data-sact="copy">Copier l’adresse</button>
      <button class="btn small primary" data-sact="play">Jouer</button>
      <button class="btn small danger" data-sact="del">Supprimer</button>
    </div>`).join("");
}
function renderProfile(){
  $("#pseudoMini").textContent = state.pseudo;
  $("#pseudo").value = state.pseudo;
  const n = installed.size;
  $("#installedMini").textContent = `${n} client${n>1?"s":""} installé${n>1?"s":""}`;
  $("#statVersions").textContent = allVersions().length;
  $("#statInstalled").textContent = n;
  $("#statServers").textContent = state.servers.length;
  const av = $("#avatarMini");
  if (state.skin) av.innerHTML = `<img alt="" src="${state.skin}">`;
  else av.textContent = (state.pseudo[0] || "?").toUpperCase();
  drawSkin();
}
function drawSkin(){
  const cv = $("#skinCanvas"), ctx = cv.getContext("2d");
  ctx.clearRect(0,0,256,256); ctx.imageSmoothingEnabled = false;
  $("#downloadSkin").disabled = !state.skin;
  if (!state.skin){ $("#skinHint").textContent = "Aucun skin importé : le client utilisera son skin par défaut."; return; }
  const img = new Image();
  img.onload = () => {
    // Tête (8,8,8,8) en grand + texture complète en dessous
    ctx.drawImage(img, 8,8,8,8, 64,8,128,128);
    ctx.drawImage(img, 40,8,8,8, 64,8,128,128);
    ctx.drawImage(img, 0,0,img.width,img.height, 96,150,64,64);
    $("#skinHint").textContent = `Skin chargé (${img.width}×${img.height}). Importe-le aussi dans le client si besoin.`;
  };
  img.src = state.skin;
}
function renderAll(){ renderVersions(); renderRecent(); renderServers(); renderProfile(); syncHero(); renderBackups(); }

/* ---------- Navigation ---------- */
function goto(view){
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === view));
  $$(".view").forEach(s => s.classList.toggle("active", s.id === "view-"+view));
  window.scrollTo({ top:0, behavior:"smooth" });
}
$$(".tab").forEach(t => t.addEventListener("click", () => goto(t.dataset.view)));
$$("[data-goto]").forEach(b => b.addEventListener("click", () => goto(b.dataset.goto)));

/* ---------- Lancement ---------- */
async function launch(v){
  if (!v) return;
  let url = "", revoke = null;
  const rec = await dbGet(v.id).catch(()=>null);
  if (rec && rec.blob){ url = URL.createObjectURL(rec.blob); revoke = url; }
  else url = sourceUrl(v);
  if (!url){ openConfig(v); toast(`Cette version n’a pas d’instance par défaut : importe ton client ${v.version} ou colle ton URL.`); return; }

  state.recent = [v.id, ...state.recent.filter(id => id !== v.id)].slice(0,8);
  save(); renderRecent();

  if (state.settings.newTab && !rec){
    window.open(url, "_blank", "noopener");
    toast(`${v.name} ouvert dans un nouvel onglet. Pseudo : ${state.pseudo}`);
    return;
  }
  currentGame = { id:v.id, url, title:`${v.version} — ${v.name}`, revoke };
  $("#gameTitle").textContent = currentGame.title;
  $("#gameStatus").textContent = `Pseudo : ${state.pseudo} · clique dans le jeu pour capturer la souris`;
  const frame = $("#gameFrame");
  frame.src = url;
  $("#gameOverlay").hidden = false;
  document.body.style.overflow = "hidden";
  if (state.settings.fullscreen) $("#gameOverlay").requestFullscreen?.().catch(()=>{});
  frame.onload = () => frame.focus();
  setTimeout(()=>frame.focus(), 400);
  setTimeout(()=>frame.focus(), 1500);
}
function closeGame(){
  if (state.settings.warnExit && currentGame && !confirm("Quitter le jeu ? Pense à sauvegarder ton monde dans le client.")) return;
  $("#gameFrame").src = "about:blank";
  $("#gameOverlay").hidden = true;
  document.body.style.overflow = "";
  if (document.fullscreenElement) document.exitFullscreen().catch(()=>{});
  if (currentGame?.revoke) URL.revokeObjectURL(currentGame.revoke);
  currentGame = null;
}
$("#gameClose").addEventListener("click", closeGame);
$("#gameFullscreen").addEventListener("click", () => { $("#gameOverlay").requestFullscreen?.().catch(()=>toast("Plein écran refusé par le navigateur.")); setTimeout(()=>$("#gameFrame").focus(), 300); });
/* Clavier : si le focus est resté sur le launcher, la première touche le rend au jeu */
window.addEventListener("keydown", e => {
  if (!currentGame || $("#gameOverlay").hidden) return;
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) return;
  if (document.activeElement !== $("#gameFrame")) $("#gameFrame").focus();
});
$("#gameOverlay").addEventListener("pointerdown", e => {
  if (e.target.closest("button")) return;
  $("#gameFrame").focus();
});
$("#gameNewTab").addEventListener("click", () => currentGame && window.open(currentGame.url, "_blank", "noopener"));
window.addEventListener("beforeunload", e => { if (currentGame && state.settings.warnExit){ e.preventDefault(); e.returnValue = ""; } });

function heroVersion(){
  const pref = state.settings.runtime;
  const wantWasm = state.heroRuntime === "wasm" || (state.heroRuntime === "auto" && wasmSupported);
  if (pref === "js") return versionById("v188");
  return versionById(wantWasm ? "v188w" : "v188");
}
function syncHero(){
  const v = heroVersion();
  $("#heroLaunch").textContent = "▶ Jouer en 1.8.8 " + (v.runtime === "wasm" ? "WASM-GC ⚡" : "JavaScript");
  $("#quickPlay").textContent = "▶ Jouer maintenant — 1.8.8 " + (v.runtime === "wasm" ? "WASM-GC" : "JS");
  $("#quickHint").textContent = wasmSupported
    ? "Ton navigateur supporte WASM-GC + JSPI : le runtime rapide est choisi automatiquement, comme sur eaglercraft.com. (" + runtimeReport() + ")"
    : "WASM-GC/JSPI non détecté : JavaScript choisi automatiquement, il passe partout, Safari inclus. (" + runtimeReport() + ")";
  $$("[data-runtime]").forEach(x => x.classList.toggle("active",
    x.dataset.runtime === state.heroRuntime || (state.heroRuntime === "auto" && x.dataset.runtime === (wasmSupported ? "wasm" : "js"))));
}
$$("[data-runtime]").forEach(b => b.addEventListener("click", () => {
  state.heroRuntime = b.dataset.runtime; save(); syncHero();
}));
$("#heroLaunch").addEventListener("click", () => launch(heroVersion()));
$("#joinShared").addEventListener("click", () => {
  const code = $("#sharedCode").value.trim().toUpperCase();
  if (!code){ toast("Entre le code du monde partagé (ex : ABCDE)."); return; }
  navigator.clipboard?.writeText(code).catch(()=>{});
  toast(`Code ${code} copié. Dans le jeu : Multijoueur → Connexion directe → Rejoindre un monde partagé → coller.`);
  launch(heroVersion());
});
$("#heroInstall").addEventListener("click", () => openConfig(heroVersion()));
$("#quickPlay").addEventListener("click", () => launch(heroVersion()));

/* ---------- Cartes : actions ---------- */
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-act]");
  if (btn){
    const v = versionById(btn.closest(".card").dataset.id);
    if (btn.dataset.act === "fav"){
      state.favorites = state.favorites.includes(v.id)
        ? state.favorites.filter(id => id !== v.id) : [...state.favorites, v.id];
      save(); renderVersions(); renderRecent();
    }
    if (btn.dataset.act === "launch") isReady(v) ? launch(v) : openConfig(v);
    if (btn.dataset.act === "config") openConfig(v);
    return;
  }
  const sbtn = e.target.closest("[data-sact]");
  if (sbtn){
    const i = Number(sbtn.closest(".server").dataset.i), s = state.servers[i];
    if (sbtn.dataset.sact === "del"){ state.servers.splice(i,1); save(); renderServers(); renderProfile(); }
    if (sbtn.dataset.sact === "copy") navigator.clipboard?.writeText(s.url).then(()=>toast("Adresse copiée : colle-la dans le jeu (Multijoueur)."));
    if (sbtn.dataset.sact === "play"){
      const v = allVersions().find(x => x.version === s.version && isReady(x)) || allVersions().find(x => x.version === s.version);
      navigator.clipboard?.writeText(s.url).catch(()=>{});
      toast("Adresse copiée. Dans le jeu : Multijoueur → Ajouter un serveur → coller.");
      if (v) launch(v);
    }
    if (sbtn.dataset.sact === "ping") pingServer(sbtn.closest(".server"), s);
  }
});
function pingServer(row, s){
  const dot = row.querySelector("[data-dot]"), status = row.querySelector("[data-status]");
  dot.className = "dot"; status.textContent = "Ping MOTD en cours…";
  const t0 = performance.now(); let done = false, opened = false;
  let ws;
  try { ws = new WebSocket(s.url); } catch { dot.className="dot ko"; status.textContent="Adresse invalide (wss:// requis)."; return; }
  ws.binaryType = "arraybuffer";
  const finish = (ok, msg) => { if (done) return; done = true; try{ws.close();}catch{}
    dot.className = "dot " + (ok ? "ok" : "ko"); status.textContent = msg; };
  ws.onopen = () => { opened = true; try { ws.send("Accept: MOTD"); } catch {} 
    setTimeout(()=>{ if(!done) finish(true, `En ligne · ${Math.round(performance.now()-t0)} ms (pas de MOTD renvoyé)`); }, 2500); };
  ws.onmessage = ev => {
    if (typeof ev.data !== "string") return; // icône binaire éventuelle, ignorée
    try {
      const j = JSON.parse(ev.data), d = j.data || j;
      const motd = Array.isArray(d.motd) ? d.motd.join(" ") : (d.motd || d.description || "");
      const clean = String(motd).replace(/§./g, "").trim();
      const players = (d.online != null) ? ` · ${d.online}/${d.max ?? "?"} joueurs` : "";
      finish(true, `En ligne · ${Math.round(performance.now()-t0)} ms${players}${clean ? " · " + clean : ""}`);
    } catch { finish(true, `En ligne · ${Math.round(performance.now()-t0)} ms`); }
  };
  ws.onerror = () => { if (!opened) finish(false, "Pas de réponse (serveur éteint, ou adresse/port incorrect)."); };
  ws.onclose = () => { if (!done && opened) finish(true, `En ligne · ${Math.round(performance.now()-t0)} ms`); };
  setTimeout(()=>finish(false,"Délai dépassé (6 s)."), 6000);
}

/* ---------- Filtres / recherche ---------- */
$("#search").addEventListener("input", renderVersions);
$$("#filters .chip").forEach(c => c.addEventListener("click", () => {
  currentFilter = c.dataset.filter;
  $$("#filters .chip").forEach(x => x.classList.toggle("active", x === c));
  renderVersions();
}));

/* ---------- Import / configuration d'une version ---------- */
async function importClient(v, file){
  if (!file) return false;
  if (!/\.html?$/i.test(file.name) && file.type !== "text/html"){ toast("Il faut un fichier .html mono-fichier."); return false; }
  const head = await file.slice(0, 4096).text();
  if (!/<html|<!doctype/i.test(head)){ toast("Ce fichier ne ressemble pas à un client HTML."); return false; }
  if (file.size > 30*1048576) toast(`Gros client (${fmtSize(file.size)}) : stockage et lancement peuvent prendre un moment, surtout sur téléphone.`);
  await dbPut({ id:v.id, name:file.name, blob:file, at:Date.now() });
  await refreshInstalled(); renderAll();
  toast(`Client ${v.version} installé (${fmtSize(file.size)}). Il restera dans ce navigateur.`);
  return true;
}
function openConfig(v){
  configTarget = v;
  $("#configTitle").textContent = `${v.version} — ${v.name}`;
  $("#configDesc").textContent = v.desc;
  $("#configUrl").value = state.urls[v.id] || "";
  $("#configFile").value = "";
  const inst = installed.get(v.id);
  $("#configInstalled").textContent = inst
    ? `Installé : ${inst.name} (${fmtSize(inst.size)}), le ${new Date(inst.at).toLocaleDateString("fr-FR")}.`
    : (v.url ? "Cette version se lance directement, sans import." : "Aucun client installé pour cette version.");
  $("#configRemove").style.display = (inst || state.urls[v.id]) ? "" : "none";
  $("#configDialog").showModal();
}
$("#configForm").addEventListener("submit", async e => {
  const action = e.submitter?.value;
  if (!configTarget || action === "cancel") return;
  e.preventDefault();
  const v = configTarget;
  if (action === "remove"){
    await dbDel(v.id).catch(()=>{}); delete state.urls[v.id];
    if (v.custom) state.customs = state.customs.filter(c => c.id !== v.id);
    save(); await refreshInstalled(); renderAll();
    $("#configDialog").close(); toast("Client retiré."); return;
  }
  const file = $("#configFile").files[0];
  if (file && !(await importClient(v, file))) return;
  const url = $("#configUrl").value.trim();
  if (url){
    try { const u = new URL(url); if (!/^https?:$/.test(u.protocol)) throw 0; state.urls[v.id] = url; }
    catch { toast("URL invalide : elle doit commencer par https://"); return; }
  } else delete state.urls[v.id];
  save(); renderAll(); $("#configDialog").close();
  if (action === "launch") launch(v);
});
$("#quickImport").addEventListener("change", async e => {
  const file = e.target.files[0]; e.target.value = "";
  if (!file) return;
  const guess = /26\.4/.test(file.name) ? "v264" : /26\.3/.test(file.name) ? "v263" : /26\.2/.test(file.name) ? "v262"
    : /26\.1/.test(file.name) ? "v2612" : /1\.12/.test(file.name) ? "v1122"
    : /1\.5/.test(file.name) ? "v152" : /wasm/i.test(file.name) ? "v188w" : "v188";
  const v = versionById(guess);
  if (await importClient(v, file)) goto("versions");
});

/* ---------- Client personnalisé ---------- */
$("#addCustom").addEventListener("click", () => $("#customDialog").showModal());
$("#customForm").addEventListener("submit", async e => {
  if (e.submitter?.value === "cancel") return;
  e.preventDefault();
  const name = $("#customName").value.trim(); if (!name) return;
  const v = { id:"custom-"+Date.now(), version:$("#customBase").value.trim() || "Perso", name,
    era:"release", status:"community", runtime:/wasm/i.test(name)?"wasm":"js",
    desc:"Client personnalisé ajouté par toi.", custom:true };
  const url = $("#customUrl").value.trim();
  if (url) state.urls[v.id] = url;
  state.customs.push(v); save();
  const file = $("#customFile").files[0];
  $("#customDialog").close(); e.target.reset();
  if (file) await importClient(v, file);
  renderAll(); toast(`« ${name} » ajouté au catalogue.`);
});

/* ---------- Serveurs ---------- */
function fillServerVersions(){
  const vers = [...new Set(CATALOG.map(v => v.version))];
  $("#serverVersion").innerHTML = vers.map(v => `<option ${v==="1.8.8"?"selected":""}>${esc(v)}</option>`).join("");
}
$("#serverForm").addEventListener("submit", e => {
  e.preventDefault();
  let url = $("#serverUrl").value.trim();
  if (!/^wss?:\/\//i.test(url)) url = "wss://" + url;
  try { new URL(url); } catch { toast("Adresse de serveur invalide."); return; }
  state.servers.push({ name:$("#serverName").value.trim(), url, version:$("#serverVersion").value });
  save(); e.target.reset(); fillServerVersions(); renderServers(); renderProfile();
  toast("Serveur ajouté. Clique sur Tester pour vérifier qu’il répond.");
});

/* ---------- Profil ---------- */
$("#profileForm").addEventListener("submit", e => {
  e.preventDefault();
  const p = $("#pseudo").value.trim();
  if (!/^[A-Za-z0-9_]{3,16}$/.test(p)){ toast("Pseudo invalide : 3-16 caractères, lettres/chiffres/_"); return; }
  state.pseudo = p; save(); renderProfile(); toast(`Profil enregistré. Bon jeu, ${p} !`);
});
$("#skinFile").addEventListener("change", e => {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      if (![64].includes(img.width) || ![32,64].includes(img.height))
        toast(`Attention : skin ${img.width}×${img.height}, le format attendu est 64×64 ou 64×32.`);
      state.skin = reader.result; save(); renderProfile();
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});
$("#clearSkin").addEventListener("click", () => { state.skin = null; save(); renderProfile(); });
$("#downloadSkin").addEventListener("click", () => {
  const a = document.createElement("a"); a.href = state.skin; a.download = state.pseudo + "-skin.png"; a.click();
});

/* ---------- Réglages / données ---------- */
function bindSettings(){
  const s = state.settings;
  $("#optFullscreen").checked = s.fullscreen;
  $("#optNewTab").checked = s.newTab;
  $("#optWarnExit").checked = s.warnExit;
  $("#optRuntime").value = s.runtime;
  $("#wasmSupport").textContent = runtimeReport() + " — " + (wasmSupported
    ? "Ton navigateur supporte WebAssembly. Le WASM-GC dépend aussi du client : en cas d’écran noir, repasse en JavaScript."
    : "WASM-GC/JSPI incomplet : utilise les builds JavaScript.");
  $("#optFullscreen").onchange = e => { s.fullscreen = e.target.checked; save(); };
  $("#optNewTab").onchange = e => { s.newTab = e.target.checked; save(); };
  $("#optWarnExit").onchange = e => { s.warnExit = e.target.checked; save(); };
  $("#optRuntime").onchange = e => { s.runtime = e.target.value; save(); };
}
$("#backupNow").addEventListener("click", () => { snapshot("manual"); toast("Sauvegarde créée."); });
$("#exportBackup").addEventListener("click", exportBackup);
$("#importBackup").addEventListener("change", async e => {
  const file = e.target.files[0]; e.target.value = ""; if (!file) return;
  try { await importBackup(file); } catch { toast("Fichier de sauvegarde illisible."); }
});
document.addEventListener("click", e => {
  const r = e.target.closest("[data-backup-restore]"), d = e.target.closest("[data-backup-del]");
  if (r){ const b = loadBackups()[Number(r.dataset.backupRestore)];
    if (b && confirm("Restaurer cette sauvegarde ? L’état actuel sera d’abord sauvegardé.")){
      snapshot("manual"); state = Object.assign(defaultState(), b.state); save();
      bindSettings(); fillServerVersions(); renderAll(); toast("Sauvegarde restaurée."); } }
  if (d){ const list = loadBackups(); list.splice(Number(d.dataset.backupDel),1);
    localStorage.setItem(LS_BACKUPS, JSON.stringify(list)); renderBackups(); }
});
$("#exportConfig").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type:"application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "eagletek-config.json"; a.click();
  URL.revokeObjectURL(a.href);
});
$("#importConfig").addEventListener("change", async e => {
  const file = e.target.files[0]; e.target.value = ""; if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    state = Object.assign(defaultState(), data); save();
    bindSettings(); fillServerVersions(); renderAll(); toast("Configuration importée.");
  } catch { toast("Fichier de configuration illisible."); }
});
$("#resetAll").addEventListener("click", async () => {
  if (!confirm("Tout effacer : profil, serveurs, favoris ET clients importés ?")) return;
  for (const id of [...installed.keys()]) await dbDel(id).catch(()=>{});
  state = defaultState(); save(); await refreshInstalled();
  bindSettings(); fillServerVersions(); renderAll(); toast("Launcher réinitialisé.");
});
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); deferredInstall = e; $("#installPwa").hidden = false;
});
$("#installPwa").addEventListener("click", async () => {
  if (!deferredInstall) return;
  deferredInstall.prompt(); await deferredInstall.userChoice;
  deferredInstall = null; $("#installPwa").hidden = true;
});

/* ---------- Démarrage ---------- */
(async () => {
  $$("[data-runtime]").forEach(x => x.classList.toggle("active", x.dataset.runtime === state.heroRuntime));
  fillServerVersions(); bindSettings();
  await refreshInstalled(); renderAll();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http"))
    navigator.serviceWorker.register("sw.js").catch(()=>{});
})();
