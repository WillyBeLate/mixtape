// Gemeinsames Lesen/Schreiben der Prüfdaten (ids.js, geprueft.js, tools/pruefen.json) – für nightly.mjs und merge.mjs
import fs from "fs";
import vm from "vm";
const q = JSON.stringify;

// Daten aus Dateitexten lesen (ohne daten.js)
export function laden(idsTxt, gTxt, pTxt){
  const c = {}; vm.createContext(c);
  vm.runInContext(idsTxt + "\n" + gTxt + ";this.D={SPOTIFY_IDS,MB_GEPRUEFT," +
    "NICHT_BEI_SPOTIFY:typeof NICHT_BEI_SPOTIFY!=='undefined'?NICHT_BEI_SPOTIFY:[],TV_IDS:typeof TV_IDS!=='undefined'?TV_IDS:{}," +
    "SYNC_FALSCH_IDS:typeof SYNC_FALSCH_IDS!=='undefined'?SYNC_FALSCH_IDS:[],HAND_JAHR:typeof HAND_JAHR!=='undefined'?HAND_JAHR:{}};", c);
  return { ...c.D, pruefen: pTxt ? JSON.parse(pTxt) : { spotify: {}, jahr: {} } };
}

// d: {SPOTIFY_IDS, NICHT_BEI_SPOTIFY, TV_IDS, SYNC_FALSCH_IDS, MB_GEPRUEFT, HAND_JAHR, pruefen}
export function schreiben(ROOT, d){
  const rd = f => fs.readFileSync(ROOT + f, "utf8"), wr = (f, t) => fs.writeFileSync(ROOT + f, t);
  const idsTxt = rd("ids.js"), head = idsTxt.slice(0, idsTxt.indexOf("const SPOTIFY_IDS"));
  wr("ids.js", head + "const SPOTIFY_IDS = {\n" + Object.entries(d.SPOTIFY_IDS).map(([k, v]) => `  ${q(k)}: ${q(v)}`).join(",\n") + "\n};\n" +
    "// Von euch über „Falscher Song“ als „gibt es bei Spotify nicht“ gemeldet – ist in keinem Spiel mehr\n" +
    "const NICHT_BEI_SPOTIFY = [" + [...d.NICHT_BEI_SPOTIFY].map(q).join(", ") + "];\n" +
    "// Titelmelodien: eure „Falscher Song?“-Korrekturen aus TV-, Kinder-, Spiele-, Disney- und Film-Quiz (Schlüssel „quiz:Serie“)\n" +
    "const TV_IDS = {\n" + Object.entries(d.TV_IDS).map(([k, v]) => `  ${q(k)}: ${q(v)}`).join(",\n") + "\n};\n" +
    "// Bekannt falsche Spotify-Aufnahmen (falsche Version/anderer Song) – werden bei keiner Suche mehr genommen\n" +
    "const SYNC_FALSCH_IDS = [" + [...d.SYNC_FALSCH_IDS].map(q).join(", ") + "];\n");
  const gTxt = rd("geprueft.js"), gHead = gTxt.slice(0, gTxt.indexOf("const MB_GEPRUEFT"));
  wr("geprueft.js", gHead + "const MB_GEPRUEFT = {\n" + Object.entries(d.MB_GEPRUEFT).map(([k, v]) => `  ${q(k)}: ${q(v).replace(",", ", ")},`).join("\n") + "\n};\n" +
    "// Von Hand in der App geprüfte Jahre („Von Hand prüfen“) – gilt als bestätigt, wenn es zum Jahr in daten.js passt\n" +
    "const HAND_JAHR = {\n" + Object.entries(d.HAND_JAHR).map(([k, v]) => `  ${q(k)}: ${v},`).join("\n") + "\n};\n");
  wr("tools/pruefen.json", JSON.stringify(d.pruefen, null, 1) + "\n");
}
