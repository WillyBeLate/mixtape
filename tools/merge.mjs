// Führt die Ergebnisse der Nachtprüfung mit einem inzwischen gepushten Stand zusammen (statt Git-Konflikt).
// Aufruf: node tools/merge.mjs <basis-ordner> <nacht-ordner>   – der Arbeitsordner (Repo) ist der neue Stand von main.
// Regel je Eintrag: Hat main ihn seit der Basis geändert → main gewinnt (Auswertung/Hand-Entscheidung). Sonst gilt die Nachtprüfung.
import fs from "fs";
import { laden, schreiben } from "./schreiben.mjs";
const ROOT = new URL("..", import.meta.url).pathname;
const [B, N] = process.argv.slice(2).map(p => p.replace(/\/?$/, "/"));
const lies = d => laden(fs.readFileSync(d + "ids.js", "utf8"), fs.readFileSync(d + "geprueft.js", "utf8"),
  fs.existsSync(d + "tools/pruefen.json") ? fs.readFileSync(d + "tools/pruefen.json", "utf8") : null);
const base = lies(B), nacht = lies(N), main = lies(ROOT);
const gleich = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
let n = 0;
function obj(b = {}, o = {}, m = {}){
  const r = { ...m };
  for (const k of new Set([...Object.keys(b), ...Object.keys(o)])){
    const mainGeaendert = has(b, k) !== has(m, k) || !gleich(b[k], m[k]);
    if (mainGeaendert) continue;                       // main hat entschieden
    if (has(b, k) && !has(o, k)) { if (has(r, k)) { delete r[k]; n++; } }
    else if (has(o, k) && !gleich(o[k], r[k])) { r[k] = o[k]; n++; }
  }
  return r;
}
function arr(b = [], o = [], m = []){
  const B = new Set(b), O = new Set(o), r = new Set(m);
  for (const x of O) if (!B.has(x) && !r.has(x)) { r.add(x); n++; }
  for (const x of B) if (!O.has(x) && r.has(x) && m.includes(x)) { r.delete(x); n++; }
  return [...r];
}
const erg = {
  SPOTIFY_IDS: obj(base.SPOTIFY_IDS, nacht.SPOTIFY_IDS, main.SPOTIFY_IDS),
  TV_IDS: obj(base.TV_IDS, nacht.TV_IDS, main.TV_IDS),
  MB_GEPRUEFT: obj(base.MB_GEPRUEFT, nacht.MB_GEPRUEFT, main.MB_GEPRUEFT),
  HAND_JAHR: obj(base.HAND_JAHR, nacht.HAND_JAHR, main.HAND_JAHR),
  NICHT_BEI_SPOTIFY: arr(base.NICHT_BEI_SPOTIFY, nacht.NICHT_BEI_SPOTIFY, main.NICHT_BEI_SPOTIFY),
  SYNC_FALSCH_IDS: arr(base.SYNC_FALSCH_IDS, nacht.SYNC_FALSCH_IDS, main.SYNC_FALSCH_IDS),
  pruefen: { ...main.pruefen },
};
// pruefen.json blockweise (spotify, jahr, tv, ersatz …); luecken/doppelt/zuwenig berechnet unsicher.mjs neu
for (const blk of new Set([...Object.keys(base.pruefen), ...Object.keys(nacht.pruefen)])){
  if (["luecken", "doppelt", "zuwenig"].includes(blk)) continue;
  const b = base.pruefen[blk], o = nacht.pruefen[blk], m = main.pruefen[blk];
  if ([b, o, m].every(x => x == null || (typeof x === "object" && !Array.isArray(x)))) erg.pruefen[blk] = obj(b || {}, o || {}, m || {});
}
// Ein Fall, den main gelöst hat (ID/NICHT_BEI_SPOTIFY/BESTAETIGT), darf nicht durch die Nacht wieder auftauchen
for (const k of Object.keys(erg.pruefen.spotify || {})) if (!has(base.pruefen.spotify || {}, k) && has(main.SPOTIFY_IDS, k) && !gleich(main.SPOTIFY_IDS[k], base.SPOTIFY_IDS[k])) delete erg.pruefen.spotify[k];
schreiben(ROOT, erg);
console.log(`Zusammengeführt: ${n} Änderungen der Nachtprüfung übernommen`);
