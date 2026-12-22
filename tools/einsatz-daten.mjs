// Macht aus tools/einsatz.json (LRCLIB-Prüfung) die Datei einsatz.js für den Modus „Einsatz!“.
// Übernommen wird eine Version nur, wenn mind. 2 Einträge auf 1,5 s genau übereinstimmen und der Gesang nach 8–45 s einsetzt.
import fs from "fs"; import path from "path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const E = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/einsatz.json"), "utf8")), out = [];
for (const [k, v] of Object.entries(E)) {
  const g = v.filter(([, t, n, spr]) => n >= 2 && spr <= 1.5 && t >= 8 && t <= 45).map(([d, t]) => [d, t]);
  if (g.length) out.push(JSON.stringify(k) + ":" + JSON.stringify(g));
}
fs.writeFileSync(path.join(ROOT, "einsatz.js"), "// Automatisch erzeugt (tools/einsatz-daten.mjs) – wann der Gesang einsetzt: Song → [[Länge der Aufnahme in s, Einsatz in s], …]\n// Quelle: LRCLIB (freie Datenbank mit zeitgesteuerten Liedtexten)\nconst EINSATZ = {\n" + out.join(",\n") + "\n};\n");
console.log("Songs:", out.length);
