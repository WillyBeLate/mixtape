// Einmalige Prüfung für einen möglichen Modus „Einsatz“: Wann setzt bei jedem spielbaren Song der Gesang ein?
// Quelle: LRCLIB (freie, zeitgesteuerte Liedtexte). Damit die Version passt, wird mit der Länge der Spotify-Aufnahme gesucht.
// Ergebnis: tools/einsatz2.json (pro Song) und tools/einsatz-bericht.txt (Zusammenfassung).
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

// Spotify ist (Stand 22.12.) gesperrt → ohne Spotify-Länge: alle Versionen mit Länge speichern, die App wählt beim Abspielen die passende.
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
// Alle UNTERSCHIEDLICHEN Einsatzzeiten sammeln: [[Einsatz, Länge der Aufnahme, Anzahl Einträge], …]
// Viele LRCLIB-Einträge sind Kopien derselben Datei – die zählen nur einmal, sonst sieht eine einzelne Quelle wie viele aus.
async function finde(s){
  const q = (t, a) => "track_name=" + encodeURIComponent(t) + "&artist_name=" + encodeURIComponent(a);
  const alle = [];
  for (const [t, a] of [[s[0], s[1]], [ohneKlammer(s[0]), hauptInterpret(s[1])]]) {
    const l = await lr("search?" + q(t, a)); if (Array.isArray(l)) alle.push(...l);
    if (alle.some(x => x.syncedLyrics)) break;
  }
  const M = new Map();
  for (const x of alle) { if (x.instrumental || !x.syncedLyrics) continue; const e = ersteZeile(x.syncedLyrics); if (!e) continue;
    const k = e.t.toFixed(2), m = M.get(k); if (m) m[2]++; else M.set(k, [e.t, Math.round(x.duration), 1]); }
  return [...M.values()].sort((a, b) => b[2] - a[2]).slice(0, 14);
}
const erg = {}; let n = 0;
// Songs, bei denen der Gesang laut letzter Prüfung sofort beginnt, braucht der Modus nicht
let alt = {}; try { alt = JSON.parse(rd("tools/einsatz2.json")); } catch {}
const queue = songs.filter(s => { const v = alt[key(s)]; return !v || v.some(x => x[0] >= 7); });
async function worker(){
  while (queue.length && Date.now() < deadline) {
    const s = queue.shift(); n++;
    erg[key(s)] = await finde(s);
    if (n % 250 === 0) console.log(n, "/", songs.length);
  }
}
await Promise.all([1, 2, 3, 4].map(worker));

// ---------- Bericht ----------
const v = Object.values(erg), bericht = [
  "Einsatzzeiten-Prüfung " + new Date().toISOString().slice(0, 16).replace("T", " ") + " (" + Math.round((Date.now() - T0) / 60e3) + " Min.)",
  "abgefragt: " + v.length + " | nicht geschafft (Zeit): " + queue.length + " | mit Einsatzzeit: " + v.filter(x => x.length).length,
  "unabhängige Zeiten je Song: " + [1, 2, 3, 4, 5].map(n => "≥ " + n + ": " + v.filter(x => x.length >= n).length).join(" | "),
];
console.log(bericht.join("\n"));
fs.writeFileSync(path.join(ROOT, "tools/einsatz2.json"), JSON.stringify(erg, null, 0).replace(/\},"/g, '},\n"'));
fs.writeFileSync(path.join(ROOT, "tools/einsatz-bericht.txt"), bericht.join("\n") + "\n");
