// Macht aus tools/einsatz2.json (LRCLIB-Prüfung) und tools/einsatz-hand.json (nach Gehör korrigiert) die Datei einsatz.js für „Einsatz!“.
// Die LRCLIB-Zeiten sind von Nutzern getippt und oft 1–2 s daneben. Sie legen nur fest, wann es spätestens still sein muss – gewertet wird nach Gehör.
// Deshalb zählt die FRÜHESTE glaubwürdige Zeit: mind. 2 verschiedene Quellen, mind. 60 % davon innerhalb von 3 s, Gesang nach 8–45 s.
// Nach Gehör gemessene Zeiten (tools/einsatz-hand.json, kommen aus der App) gelten immer; 0 = Song rausnehmen.
import fs from "fs"; import path from "path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const lies = f => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch { return {}; } };
const E = lies("tools/einsatz2.json"), H = lies("tools/einsatz-hand.json"), X = {};
if (Object.keys(E).length < 1000) throw new Error("tools/einsatz2.json fehlt oder ist unvollständig");
for (const [k, v] of Object.entries(E)) {
  const T = v.map(x => x[0]).sort((a, b) => a - b); let g = [];
  for (const t of T) { const c = T.filter(u => u >= t && u <= t + 3); if (c.length > g.length) g = c; }
  if (g.length >= 2 && g.length / T.length >= .6 && g[0] >= 8 && g[0] <= 45 && !(T[0] < g[0] - 6 && T[0] > 2 && v.find(x => x[0] === T[0])[2] >= 3)) X[k] = Math.round(g[0] * 10) / 10;
}
for (const [k, t] of Object.entries(H)) { if (t > 0) X[k] = t; else delete X[k]; }
const hand = Object.keys(H).filter(k => H[k] > 0);
fs.writeFileSync(path.join(ROOT, "einsatz.js"), "// Automatisch erzeugt (tools/einsatz-daten.mjs) – Song → ab wann der Gesang frühestens einsetzt (Sekunden)\n// Quelle: LRCLIB (freie Datenbank mit zeitgesteuerten Liedtexten); EINSATZ_HAND = nach Gehör gemessen, genau\nconst EINSATZ = {\n" +
  Object.entries(X).map(([k, t]) => JSON.stringify(k) + ":" + t).join(",\n") + "\n};\nconst EINSATZ_HAND = new Set(" + JSON.stringify(hand) + ");\n");
console.log("Einsatz-Songs:", Object.keys(X).length, "| von Hand:", hand.length);
