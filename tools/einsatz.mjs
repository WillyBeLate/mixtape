// Einmalige Prüfung für einen möglichen Modus „Einsatz“: Wann setzt bei jedem spielbaren Song der Gesang ein?
// Quelle: LRCLIB (freie, zeitgesteuerte Liedtexte). Damit die Version passt, wird mit der Länge der Spotify-Aufnahme gesucht.
// Ergebnis: tools/einsatz.json (pro Song) und tools/einsatz-bericht.txt (Zusammenfassung).
import fs from "fs"; import vm from "vm"; import path from "path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const rd = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const sleep = ms => new Promise(r => setTimeout(r, ms));
const T0 = Date.now(), deadline = T0 + 50 * 60e3;

const ctx = {}; vm.createContext(ctx);
vm.runInContext(rd("daten.js") + rd("ids.js") + rd("geprueft.js") +
  ";this.S=SONGS;this.ID=SPOTIFY_IDS;this.MB=MB_GEPRUEFT;this.B=typeof BESTAETIGT!=='undefined'?BESTAETIGT:new Set();this.H=typeof HAND_JAHR!=='undefined'?HAND_JAHR:{};" +
  "this.U=typeof UNSICHER!=='undefined'?UNSICHER:[];this.UJ=typeof UNSICHER_JAHR!=='undefined'?UNSICHER_JAHR:[];this.N=typeof NICHT_BEI_SPOTIFY!=='undefined'?NICHT_BEI_SPOTIFY:[];this.P=typeof PRUEFEN!=='undefined'?PRUEFEN:{};", ctx);
const U = new Set(ctx.U), UJ = new Set(ctx.UJ), N = new Set(ctx.N);
const key = s => s[0] + "|" + s[1];
const sid = s => typeof s[5] === "string" ? s[5] : ctx.ID[key(s)];
const spielbar = s => { const k = key(s), mb = ctx.MB[k];
  if (N.has(k) || UJ.has(k) || U.has(k) || ctx.P[k] || !sid(s)) return false;
  return ctx.H[k] === s[2] || ctx.B.has(k) || !!(mb && mb[0] === s[2] && mb[1] != null); };
const songs = ctx.S.filter(spielbar);
console.log("spielbare Songs:", songs.length);

// ---------- Spotify: Länge der Aufnahme ----------
let tok = null;
const r0 = await fetch("https://accounts.spotify.com/api/token", { method: "POST",
  headers: { Authorization: "Basic " + Buffer.from(process.env.SPOTIFY_CLIENT_ID + ":" + process.env.SPOTIFY_CLIENT_SECRET).toString("base64"), "Content-Type": "application/x-www-form-urlencoded" },
  body: "grant_type=client_credentials" });
tok = (await r0.json()).access_token;
async function sp(p){
  for (let k = 0; k < 6; k++) {
    const r = await fetch("https://api.spotify.com/v1" + p, { headers: { Authorization: "Bearer " + tok } });
    if (r.status === 429) { const ra = +(r.headers.get("retry-after") || 30); if (ra > 600) throw new Error("Spotify-Sperre " + ra + "s"); await sleep((ra + 1) * 1000); continue; }
    if (r.status >= 500) { await sleep(4000 * (k + 1)); continue; }
    return r.ok ? r.json() : { fehler: r.status };
  }
  return { fehler: "timeout" };
}
const dauer = {};           // Spotify-ID → Sekunden
const ids = [...new Set(songs.map(sid))];
let batchOk = true;
for (let i = 0; i < ids.length && batchOk; i += 50) {
  const j = await sp("/tracks?ids=" + ids.slice(i, i + 50).join(","));
  if (j.fehler) { console.log("Sammelabfrage nicht erlaubt (" + j.fehler + ") – frage einzeln"); batchOk = false; break; }
  for (const t of j.tracks || []) if (t) dauer[t.id] = t.duration_ms / 1000;
}
if (!batchOk) for (const id of ids) {
  if (Date.now() > T0 + 20 * 60e3) break;
  if (dauer[id]) continue; const t = await sp("/tracks/" + id); if (t.duration_ms) dauer[id] = t.duration_ms / 1000; await sleep(120);
}
console.log("Spotify-Längen:", Object.keys(dauer).length, "/", ids.length);

// ---------- LRCLIB ----------
const UA = { "User-Agent": "Mixtape-Musikquiz (github.com/WillyBeLate/mixtape)" };
const ersteZeile = lrc => { for (const l of (lrc || "").split("\n")) { const m = l.match(/^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/); if (m && m[3].trim()) return { t: +m[1] * 60 + +m[2], z: m[3].trim().slice(0, 40) }; } return null; };
const ohneKlammer = t => t.replace(/\s*[\(\[].*?[\)\]]/g, "").trim();
const hauptInterpret = a => a.split(/\s+(?:&|feat\.?|ft\.?|x|und|and|with)\s+|,\s*/i)[0];
async function lr(u){
  for (let k = 0; k < 4; k++) {
    try { const r = await fetch("https://lrclib.net/api/" + u, { headers: UA });
      if (r.status === 404) return null; if (r.status === 429 || r.status >= 500) { await sleep(3000 * (k + 1)); continue; }
      return r.ok ? r.json() : null; } catch { await sleep(2000 * (k + 1)); }
  }
  return null;
}
async function finde(s, d){
  const q = (t, a) => "track_name=" + encodeURIComponent(t) + "&artist_name=" + encodeURIComponent(a);
  const ok = x => x && !x.instrumental && x.syncedLyrics && Math.abs(x.duration - d) <= 2;
  for (const [t, a] of [[s[0], s[1]], [ohneKlammer(s[0]), hauptInterpret(s[1])]]) {
    const g = await lr("get?" + q(t, a) + "&duration=" + Math.round(d)); if (ok(g)) return g;
  }
  const l = await lr("search?" + q(ohneKlammer(s[0]), hauptInterpret(s[1])));
  return (Array.isArray(l) ? l : []).filter(ok).sort((x, y) => Math.abs(x.duration - d) - Math.abs(y.duration - d))[0] || null;
}
const erg = {}; let n = 0, ohneDauer = 0;
const queue = songs.slice();
async function worker(){
  while (queue.length && Date.now() < deadline) {
    const s = queue.shift(), d = dauer[sid(s)]; n++;
    if (!d) { ohneDauer++; continue; }
    const x = await finde(s, d); const e = x && ersteZeile(x.syncedLyrics);
    erg[key(s)] = e ? { t: Math.round(e.t * 10) / 10, d: Math.round(d), z: e.z } : { t: null, d: Math.round(d) };
    if (n % 250 === 0) console.log(n, "/", songs.length);
  }
}
await Promise.all([1, 2, 3, 4].map(worker));

// ---------- Bericht ----------
const v = Object.values(erg), mit = v.filter(x => x.t != null);
const ab = s => mit.filter(x => x.t >= s).length;
const bericht = [
  "Einsatzzeiten-Prüfung " + new Date().toISOString().slice(0, 16).replace("T", " ") + " (" + Math.round((Date.now() - T0) / 60e3) + " Min.)",
  "spielbare Songs: " + songs.length + " | abgefragt: " + v.length + " | ohne Spotify-Länge: " + ohneDauer + " | nicht geschafft (Zeit): " + queue.length,
  "mit Einsatzzeit (passende Version, zeitgesteuerter Text): " + mit.length + " (" + Math.round(100 * mit.length / Math.max(1, v.length)) + " %)",
  "Gesang ab ≥ 5 s: " + ab(5) + " | ≥ 8 s: " + ab(8) + " | ≥ 12 s: " + ab(12) + " | ≥ 20 s: " + ab(20) + " | ≥ 30 s: " + ab(30),
];
console.log(bericht.join("\n"));
fs.writeFileSync(path.join(ROOT, "tools/einsatz.json"), JSON.stringify(erg, null, 0).replace(/\},"/g, '},\n"'));
fs.writeFileSync(path.join(ROOT, "tools/einsatz-bericht.txt"), bericht.join("\n") + "\n");
