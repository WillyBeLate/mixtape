// Macht aus tools/einsatz.json (LRCLIB-Prüfung) die Datei einsatz.js für den Modus „Einsatz!“.
// Übernommen werden nur eindeutige Songs: Mind. 2 verschieden lange Versionen, mind. 6 Einträge, und mind. 90 % davon nennen
// denselben Einsatz (±0,8 s), der bei 8–45 s liegt. Dann ist egal, welche Aufnahme Spotify spielt – nichts muss vorher angespielt werden.
import fs from "fs"; import path from "path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const E = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/einsatz.json"), "utf8")), out = [];
for (const [k, v] of Object.entries(E)) {
  const g = v.find(([, t, n, spr]) => n >= 2 && spr <= 1.5 && t >= 8 && t <= 45); if (!g || v.length < 2) continue;
  const n = v.reduce((s, x) => s + x[2], 0), nah = v.filter(x => Math.abs(x[1] - g[1]) <= .8).reduce((s, x) => s + x[2], 0);
  if (n >= 6 && nah / n >= .9) out.push(JSON.stringify(k) + ":" + g[1]);
}
fs.writeFileSync(path.join(ROOT, "einsatz.js"), "// Automatisch erzeugt (tools/einsatz-daten.mjs) – Song → nach wie vielen Sekunden der Gesang einsetzt\n// Quelle: LRCLIB (freie Datenbank mit zeitgesteuerten Liedtexten)\nconst EINSATZ = {\n" + out.join(",\n") + "\n};\n");
console.log("Songs:", out.length);
