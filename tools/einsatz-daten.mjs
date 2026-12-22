// Macht aus tools/einsatz2.json (LRCLIB-Prüfung) und tools/einsatz-hand.json (nach Gehör korrigiert) die Datei einsatz.js für „Einsatz!“.
// Übernommen werden nur Songs, bei denen mind. 3 VERSCHIEDENE Quellen und mind. 75 % aller Quellen denselben Einsatz nennen (innerhalb von 0,8 s)
// und der Gesang nach 8–45 s beginnt. Kopien derselben Datei zählen nur einmal. Von Hand geprüfte Zeiten gelten immer (0 = Song rausnehmen).
import fs from "fs"; import path from "path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const lies = f => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch { return {}; } };
const E = lies("tools/einsatz2.json"), H = lies("tools/einsatz-hand.json"), X = {};
if (Object.keys(E).length < 1000) throw new Error("tools/einsatz2.json fehlt oder ist unvollständig");
for (const [k, v] of Object.entries(E)) {
  const T = v.map(x => x[0]).sort((a, b) => a - b); let g = [];
  for (const t of T) { const c = T.filter(u => u >= t && u <= t + .8); if (c.length > g.length) g = c; }
  const m = g.length ? (g[(g.length - 1) >> 1] + g[g.length >> 1]) / 2 : 0;
  if (g.length >= 3 && g.length / T.length >= .75 && m >= 8 && m <= 45) X[k] = Math.round(m * 10) / 10;
}
for (const [k, t] of Object.entries(H)) { if (t > 0) X[k] = t; else delete X[k]; }
const hand = Object.keys(H).filter(k => H[k] > 0);
fs.writeFileSync(path.join(ROOT, "einsatz.js"), "// Automatisch erzeugt (tools/einsatz-daten.mjs) – Song → nach wie vielen Sekunden der Gesang einsetzt\n// Quelle: LRCLIB (freie Datenbank mit zeitgesteuerten Liedtexten); EINSATZ_HAND = nach Gehör geprüft\nconst EINSATZ = {\n" +
  Object.entries(X).map(([k, t]) => JSON.stringify(k) + ":" + t).join(",\n") + "\n};\nconst EINSATZ_HAND = new Set(" + JSON.stringify(hand) + ");\n");
console.log("Einsatz-Songs:", Object.keys(X).length, "| von Hand:", hand.length);
