// =====================================================================
//  MIXTAPE – Spielregeln & Spielmodi (eine Quelle für App UND Anleitung)
// ---------------------------------------------------------------------
//  Jeder Modus beschreibt hier sowohl seine Regeln als auch, wie sich die
//  App verhält (Feld "app"). Die Anleitung in der App und das PDF werden
//  direkt aus diesen Daten erzeugt – wer hier etwas ändert, ändert damit
//  automatisch auch die Spielanleitung.
// =====================================================================

const REGELN = {
  untertitel: "Das Musik-Zeitreise-Spiel",
  spieler: "2–10 Musikfans",
  alter: "ab 12 Jahren",
  dauer: "20–45 Minuten",

  worum: [
    "Ein Song läuft – aber aus welchem Jahr stammt er? Bei Mixtape scannt ihr Jahreskarten mit dem Handy, hört einen Song und schätzt, wann er erschienen ist. Welche Musik läuft, entscheidet ihr selbst: Ihr mixt euch vor jeder Partie bis zu vier Kategorien zusammen – von Globalen Hits über Schlager und Hip-Hop bis zu einzelnen Künstlern.",
    "Ob gegeneinander, in Teams oder alle gemeinsam: Mit {modi} Spielmodi passt Mixtape zu jedem Abend. Hier zählt nicht Expertenwissen, sondern euer Gefühl für Musik.",
  ],

  material: [
    ["Jahreskarten", "Je eine Karte pro Jahr von 1930 bis heute. Vorderseite: QR-Code. Rückseite: die Jahreszahl in der Farbe ihres Jahrzehnts."],
    ["Smartphone mit Mixtape", "Die App spielt die Songs ab, ohne Titel oder Interpret zu verraten, und führt die Punktetafel."],
    ["Spotify Premium", "Die Musik kommt aus eurem Spotify-Konto. Die Spotify-App muss auf dem Handy installiert sein."],
    ["Marker (nur für einige Modi)", "Für „Punktejagd“ braucht jedes Team einen eigenen Marker – zum Beispiel eine Münze, einen Kronkorken oder einen Spielstein."],
  ],

  vorbereitung: [
    "Öffnet Mixtape. Beim ersten Mal unter „Daten“ die Spotify-Verbindung einrichten und unter „Spiel“ mit Spotify verbinden.",
    "Wählt unter „Spiel“ zuerst den Spielmodus und tragt eure Namen bzw. Teams ein.",
    "Mixt dann eure Playlist: Wählt bis zu 4 Kategorien. Mindestens eine davon muss eine Main-Kategorie sein.",
    "Mischt die Jahreskarten und legt sie mit dem QR-Code nach oben bereit. Die Jahreszahl darf vor dem Auflösen niemand sehen.",
    "Tippt auf „Los geht's“ – damit beginnt eine neue Runde und die Punktetafel startet von vorn. Falls Spotify gerade schläft, öffnet Mixtape die Spotify-App kurz von selbst – einfach zurück zu Mixtape wechseln.",
  ],

  kategorien: [
    ["Main-Kategorien", "Globale Hits, Hits in Deutschland sowie Film & Soundtrack. Jede Main-Kategorie hat zu jedem Jahr auf den Karten passende Songs und ist deshalb auch allein spielbar. Ihr braucht immer mindestens eine."],
    ["Support-Kategorien", "Zum Beispiel Rock, Schlager, Hip-Hop, Country, Eurovision, One-Hit-Wonder oder Weihnachtslieder. Sie geben eurem Mix seine Würze."],
    ["Künstler", "Einzelne Künstler wie ABBA, Queen, Coldplay oder Herbert Grönemeyer."],
    ["So wird gemischt", "Gibt es zum gescannten Jahr einen Song aus euren Support- oder Künstler-Kategorien, kommt er bevorzugt dran – wie stark, stellt ihr mit dem Regler ein. Sonst springt der Main-Mix ein. Ihr müsst also nie eine Karte neu ziehen."],
  ],

  jahr: [
    "Es zählt das Jahr, in dem dieser Song von diesem Interpreten zum ersten Mal offiziell veröffentlicht wurde – egal ob als Single oder auf einem Album.",
    "Coverversionen sind eigene Songs: Whitney Houstons „I Will Always Love You“ zählt mit 1992, Dolly Partons Original mit 1974.",
    "Remaster, Neuauflagen oder spätere Neuaufnahmen desselben Interpreten ändern das Jahr nicht.",
    "Das Herkunftsland ist das Land, aus dem der Interpret bzw. die Band stammt.",
  ],

  sieg: [
    ["Punkteziel", "Bis wie viele Punkte ihr spielt, legt ihr beim Start fest. In jedem Modus ist ein Ziel vorgeschlagen – für einen kurzen Abend nehmt ihr weniger, für eine lange Partie mehr."],
    ["Gleich viele Züge", "Erreicht ein Team das Ziel, ist das Spiel noch nicht sofort vorbei: Die Runde wird zu Ende gespielt. Alle Teams, die bis dahin einen Zug weniger hatten, ziehen nach – so hatte am Ende jedes Team gleich viele Züge."],
    ["Wer gewinnt?", "Nach dem Nachziehen gewinnt das Team mit den meisten Punkten – auch wenn es dabei über das Ziel hinausgeht."],
    ["Gleichstand", "Liegen danach mehrere Teams punktgleich vorn, geht es in die Verlängerung: Jedes dieser Teams spielt noch einen Zug, bis nach einer vollen Runde ein Team allein vorn liegt. In Modi ohne feste Reihenfolge (Intro-Sprint) entscheidet ein Stechen: noch ein Song, bis ein Team vorn liegt."],
  ],

  zug: [
    ["Scannen", "Tippt im Spiel-Bildschirm auf „Scanner starten“ und haltet die Kamera auf den QR-Code. Der Song startet automatisch – Titel und Interpret bleiben verborgen."],
    ["Hören & raten", "Mit „Pause“ und „Nochmal von vorn“ könnt ihr den Song steuern. Je nach Modus ratet ihr Jahr, Jahrzehnt, Titel oder Interpret."],
    ["Auflösen", "Ein Tipp auf „Auflösen“ zeigt Jahr, Titel, Interpret, Herkunftsland und die Kategorie. Dreht dann auch die Karte um – Karte und App zeigen dasselbe Jahr."],
    ["Punkte vergeben", "Nach dem Auflösen zeigt Mixtape passende Knöpfe – zum Beispiel „+1 Team A“ oder „Volltreffer +2“. Ein zweiter Tipp nimmt die Vergabe zurück. Mit dem Stift an der Punktetafel lässt sich jeder Stand von Hand korrigieren."],
  ],

  tipps: [
    ["Nicht aufs Handy schielen", "Der Sperrbildschirm und die Benachrichtigungsleiste des Handys zeigen den Spotify-Titel. Legt das Handy während des Hörens am besten mit dem Display nach unten hin."],
    ["Spotify schläft", "Läuft kein Song, tippt auf „Spotify wecken & abspielen“. Mixtape öffnet Spotify kurz; wechselt zurück und der Song startet von selbst."],
    ["Neue Runde", "Jede Runde beginnt mit der Wahl von Modus, Teams, Punkteziel und Mix. Mit „Los geht's“ startet die Punktetafel von vorn. Eine laufende Runde könnt ihr unter „Spiel“ jederzeit fortsetzen."],
    ["Mix geheim halten", "Mit dem Auge neben „Mix“ im Scan-Bildschirm blendet ihr die gewählten Kategorien aus – praktisch, wenn ein Team den Mix heimlich zusammengestellt hat."],
    ["Wiederholen sich Songs?", "Mixtape merkt sich auch über mehrere Abende, welche Songs schon gelaufen sind, und spielt zu einem Jahr zuerst die anderen. Sind alle Songs eines Jahres in eurem Mix durch, kommen sie automatisch wieder in den Topf."],
    ["Karten nachdrucken", "Unter „Karten“ könnt ihr jederzeit neue Jahreskarten drucken: beidseitig, an der langen Kante spiegeln, 100 % Größe, dann entlang der Linien schneiden."],
  ],
};

// ---------------------------------------------------------------------
//  SPIELMODI
//  app.typ:  "standard" | "sprint" | "staffel" | "sabotage"
//  app.ziel: Punkte bzw. Karten zum Sieg (für die Punktetafel), 0 = kein Ziel
//  app.marken: Name eines zweiten Zählers (z. B. Klau-Marken) oder null
//  app.koop: true = alle spielen gemeinsam (Punktetafel zählt geschaffte Level)
//  app.handkarten: [Start-Team, andere] = Tafel zählt Handkarten, 0 = Sieg
//  app.ohnePunkte: keine Punktetafel (Stand sieht man an den Karten), nur „wer ist dran“
//  app.runden: feste Kartenzahl (App zählt mit) · app.zug "reihum" = App wechselt den Zug
//  app.aktionen: Knöpfe zum Punktevergeben nach dem Auflösen.
//     jeder:true -> ein Knopf pro Team (p Punkte / m Marken; p:"stufe" = Punkte der Sprint-Stufe)
//     eff:[[wer, p, m], …] mit wer = "aktiv" (am Zug) | "andere" (nächstes Team); m:"level" = Level-Stapel abziehen
//  Platzhalter im Text: {ziel} {start} {max} {runden} {s1} {p1} … werden aus "app" eingesetzt
// ---------------------------------------------------------------------
const SPIELMODI = [
  {
    id: "duell", name: "Duell-Zeitstrahl", spieler: "2 Personen", neu: true, empfohlen: true,
    kurz: "Jeder baut seinen eigenen Zeitstrahl. Mit Klau-Marken schnappt ihr euch die Fehler des anderen.",
    app: { typ: "standard", ziel: 10, startPunkte: 1, marken: "Klau-Marken", markenStart: 2, markenMax: 5, teams: [2, 2], zug: "reihum", namen: "Spieler",
      aktionen: [ { label: "Richtig gelegt", eff: [["aktiv", 1, 0]] }, { label: "Geklaut!", eff: [["andere", 1, -1]] }, { label: "Klau daneben", eff: [["andere", 0, -1]] }, { label: "Titel & Interpret (+1 Marke)", jeder: true, m: 1 } ] },
    material: ["alle Jahreskarten"],
    vorbereitung: [
      "Mischt die Jahreskarten. Jede Person bekommt eine Karte und legt sie mit der Jahreszahl nach oben vor sich: der Start des eigenen Zeitstrahls.",
      "Legt die übrigen Karten als Nachziehstapel mit dem QR-Code nach oben bereit.",
      "Jede Person startet mit {start} Klau-Marken – die Punktetafel in der App zählt sie für euch.",
    ],
    ablauf: [
      "Wer am Zug ist, scannt die oberste Karte und legt sie mit dem QR-Code nach oben an die Stelle im eigenen Zeitstrahl, an die sie gehört.",
      "Klauen: Bevor aufgelöst wird, darf die andere Person für eine Klau-Marke „Klau!“ rufen und sagen, an welche Stelle die Karte im Zeitstrahl des anderen eigentlich gehört.",
      "Löst auf. Richtig gelegt: Die Karte bleibt liegen. Ein Klau-Versuch ist dann verloren.",
      "Falsch gelegt: Hat die andere Person geklaut und die richtige Stelle genannt, legt sie die Karte richtig in ihren eigenen Zeitstrahl. Sonst kommt die Karte aus dem Spiel.",
      "Marken verdienen: Wer vor dem Auflösen Titel und Interpret richtig nennt, bekommt eine Klau-Marke (höchstens {max}).",
      "Danach ist die andere Person am Zug.",
    ],
    ende: "Wer zuerst {ziel} Karten im eigenen Zeitstrahl hat, gewinnt.",
    beispiel: "Dein Zeitstrahl: 1972 · 1990 · 2008. Du legst den Song zwischen 1990 und 2008. Deine Partnerin ruft „Klau! Zwischen 1972 und 1990!“ – der Song ist von 1986. Sie bekommt die Karte.",
  },
  {
    id: "frueher", name: "Früher oder später", spieler: "2 Teams, gegeneinander", empfohlen: true,
    kurz: "Ein Team schätzt das Jahr, das andere wettet: früher oder später?",
    app: { typ: "standard", ziel: 10, marken: null, teams: [2, 2], zug: "reihum", namen: "Team",
      aktionen: [ { label: "Punkt", jeder: true, p: 1 }, { label: "Volltreffer", jeder: true, p: 2 } ] },
    material: ["alle Jahreskarten"],
    vorbereitung: [
      "Teilt euch in 2 Teams auf und bestimmt ein Start-Team (Team A).",
      "Mischt die Jahreskarten und legt sie als Stapel mit dem QR-Code nach oben in die Mitte.",
    ],
    ablauf: [
      "Team A scannt die oberste Karte. Beide Teams hören sich den Song an.",
      "Team A nennt das Jahr, in dem der Song erschienen ist.",
      "Team B entscheidet: Ist der Song in Wahrheit früher oder später erschienen als von Team A geschätzt?",
      "Löst auf. Lag Team B richtig, bekommt Team B einen Punkt. Lag Team B falsch, bekommt Team A einen Punkt.",
      "Volltreffer: Nennt Team A das Jahr exakt, bekommt Team A 2 Punkte – egal, was Team B gesagt hat.",
      "Danach wechseln die Rollen: Jetzt scannt und schätzt Team B, Team A wettet.",
    ],
    ende: "Das erste Team mit {ziel} Punkten gewinnt.",
    beispiel: "Team A schätzt 1985. Team B sagt „später“. Der Song ist von 1987 – Team B bekommt einen Punkt. Danach schätzt Team B.",
  },
  {
    id: "wunsch", name: "Wunschkonzert", spieler: "2–5 Teams, gegeneinander", neu: true,
    kurz: "Ihr sucht dem nächsten Team die Kategorie aus – und das ordnet den Song in den gemeinsamen Zeitstrahl ein.",
    app: { typ: "wunsch", ziel: 10, einheit: "Karten", marken: null, teams: [2, 5], zug: "reihum", namen: "Team", ohneMix: true, auswahl: 3,
      aktionen: [ { label: "Richtig eingeordnet (Karte bleibt)", eff: [["andere", 1, 0]] } ] },
    material: ["alle Jahreskarten"],
    vorbereitung: [
      "Teilt euch in 2–5 Teams auf und bestimmt ein Start-Team (Team A). Einen Mix braucht ihr nicht – im Wunschkonzert spielen alle Kategorien mit.",
      "Mischt die Jahreskarten und legt sie als Stapel mit dem QR-Code nach oben bereit.",
      "Dreht die oberste Karte auf die Jahresseite und legt sie in die Mitte: Das ist der Beginn des gemeinsamen Zeitstrahls.",
    ],
    ablauf: [
      "Team A scannt die oberste Karte für das nächste Team (Team B). Die Jahreszahl bleibt verdeckt.",
      "Mixtape zeigt nur Team A {auswahl} Kategorien, zu denen es für dieses Jahr einen Song gibt – Main, Support oder Künstler. Team B darf den Bildschirm nicht sehen.",
      "Team A tippt eine Kategorie an und der Song läuft. Welche Kategorie es war, erfährt Team B erst beim Auflösen.",
      "Team B legt die Karte mit dem QR-Code nach oben an die Stelle im gemeinsamen Zeitstrahl, an die sie seiner Meinung nach gehört, und dreht sie dann um.",
      "Richtig eingeordnet: Die Karte bleibt liegen und zählt für Team B. Falsch eingeordnet: Die Karte kommt aus dem Spiel.",
      "Danach ist Team B an der Reihe und scannt eine Karte für das nächste Team.",
    ],
    ende: "Wer zuerst {ziel} Karten richtig eingeordnet hat, gewinnt – mit Nachziehen, damit jedes Team gleich oft dran war.",
    beispiel: "Mixtape bietet Team A „ABBA“, „Hits in Deutschland“ und „Film & Soundtrack“ an. ABBA würde die 70er verraten – Team A wählt lieber „Film & Soundtrack“.",
    varianten: [
      "Taktik-Tipp: Die angebotenen Kategorien verraten Team A oft schon das Jahrzehnt. Wählt die Kategorie, die am wenigsten verrät – oder die am meisten in die Irre führt.",
      "Einfacher: Hat der Zeitstrahl 13 Karten, nimmt das Team am Handy eine beliebige Karte heraus.",
    ],
  },
  {
    id: "staffel", name: "Staffel", spieler: "2–4 Teams mit je 2–3 Personen", neu: true,
    kurz: "Jahrzehnt, Jahr, Titel: Jede Person im Team läuft eine Etappe – fällt der Staffelstab, ist der Zug vorbei.",
    app: { typ: "staffel", ziel: 20, marken: null, teams: [2, 4], zug: "reihum", namen: "Team",
      aktionen: [ { label: "Jahrzehnt +1", eff: [["aktiv", 1, 0]] }, { label: "Jahr exakt +2", eff: [["aktiv", 2, 0]] }, { label: "1 Jahr daneben +1", eff: [["aktiv", 1, 0]] }, { label: "Titel +1", eff: [["aktiv", 1, 0]] }, { label: "Interpret +1", eff: [["aktiv", 1, 0]] } ] },
    material: ["alle Jahreskarten"],
    vorbereitung: [
      "Teilt euch in Teams mit 2–3 Personen auf. Legt in jedem Team eine Reihenfolge fest: erste, zweite und dritte Etappe.",
      "Mischt die Jahreskarten und legt sie mit dem QR-Code nach oben bereit.",
    ],
    ablauf: [
      "Das aktive Team scannt die oberste Karte und hört den Song.",
      "Etappe 1: Die erste Person nennt das Jahrzehnt. Tippt auf „Jahrzehnt aufdecken“. Richtig: 1 Punkt, weiter zu Etappe 2.",
      "Etappe 2: Die zweite Person nennt das genaue Jahr. Tippt auf „Jahr aufdecken“. Genau richtig: 2 Punkte, ein Jahr daneben: 1 Punkt – dann weiter zu Etappe 3.",
      "Etappe 3: Die dritte Person (bei 2er-Teams wieder die erste) nennt Titel oder Interpret. Tippt auf „Titel & Interpret aufdecken“. Je richtigem Teil 1 Punkt.",
      "Der Staffelstab fällt: Liegt eine Etappe falsch, ist der Zug sofort vorbei – die späteren Etappen bringen keine Punkte mehr.",
      "Danach ist das nächste Team an der Reihe.",
    ],
    ende: "Das erste Team mit {ziel} Punkten gewinnt. Pro Zug sind höchstens 5 Punkte möglich.",
  },
  {
    id: "zeitstrahl", name: "Zeitstrahl", spieler: "2–5 Teams, gegeneinander",
    kurz: "Wer seine Handkarten zuerst richtig in den gemeinsamen Zeitstrahl gelegt bekommt, gewinnt.",
    app: { typ: "standard", ziel: 0, marken: null, teams: [2, 5], zug: "reihum", namen: "Team", ohnePunkte: true, aktionen: [] },
    material: ["alle Jahreskarten"],
    vorbereitung: [
      "Teilt euch in 2–5 Teams zu je 1–2 Personen auf und bestimmt ein Start-Team (Team A).",
      "Mischt die Jahreskarten. Das Start-Team bekommt 6 Karten, alle anderen Teams 5 Karten. Haltet eure Handkarten mit dem QR-Code nach oben vor den anderen Teams geheim.",
      "Legt die übrigen Karten als Nachziehstapel bereit. Dreht die oberste Karte auf die Jahresseite und legt sie in die Mitte: Das ist der Beginn des gemeinsamen Zeitstrahls.",
    ],
    ablauf: [
      "Team A wählt eine seiner Handkarten und scannt sie. Achtet darauf, dass das nächste Team im Uhrzeigersinn (Team B) die Jahreszahl nicht sieht.",
      "Team B legt die Karte mit dem QR-Code nach oben an die Stelle im Zeitstrahl, an die sie seiner Meinung nach gehört, und dreht sie dann um.",
      "Richtig einsortiert: Die Karte bleibt liegen.",
      "Falsch einsortiert: Die Karte kommt aus dem Spiel und Team B zieht eine Strafkarte vom Nachziehstapel auf die Hand.",
      "Danach ist Team B an der Reihe und wählt eine Karte aus der eigenen Hand für das nächste Team.",
    ],
    ende: "Das erste Team ohne Handkarten gewinnt.",
    varianten: [
      "Einfacher: Hat der Zeitstrahl 13 Karten, nimmt das Team mit dem Handy eine beliebige Karte heraus. Der Zeitstrahl wird so nie länger als 13 Karten.",
    ],
  },
  {
    id: "punktejagd", name: "Punktejagd", spieler: "2–5 Teams, alle gleichzeitig",
    kurz: "Jeder Song, alle Teams: Setzt euren Marker an die richtige Stelle im Zeitstrahl.",
    app: { typ: "standard", ziel: 0, marken: null, teams: [2, 5], runden: 18, namen: "Team",
      aktionen: [ { label: "Richtige Stelle", jeder: true, p: 1 }, { label: "Land", jeder: true, p: 1 } ] },
    material: ["Jahreskarten", "ein Marker pro Team"],
    vorbereitung: [
      "Teilt euch in 2–5 Teams auf. Jedes Team bekommt einen eigenen Marker.",
      "Mischt die Jahreskarten. Legt 2 Karten mit der Jahreszahl nach oben in die Mitte: Das ist der Start des gemeinsamen Zeitstrahls.",
      "Zählt {runden} Karten als Nachziehstapel ab (QR-Code nach oben). Die übrigen Karten werden nicht gebraucht.",
    ],
    ablauf: [
      "In jeder Runde spielen alle Teams mit. Scannt die oberste Karte des Nachziehstapels und hört euch den Song an.",
      "Alle Teams legen ihren Marker an die Stelle im Zeitstrahl, an der sie das Erscheinungsjahr vermuten. Zwei Teams dürfen dieselbe Stelle wählen.",
      "Löst auf. Jedes Team, dessen Marker an der richtigen Stelle liegt, bekommt einen Punkt.",
      "Länder-Bonus: Wer vor dem Auflösen das Herkunftsland des Interpreten richtig ansagt, bekommt einen Extrapunkt. Jedes Team darf einmal pro Runde tippen.",
      "Legt die Karte mit der Jahreszahl nach oben an die richtige Stelle in den Zeitstrahl und scannt die nächste Karte.",
    ],
    ende: "Sind alle {runden} Karten gespielt, gewinnt das Team mit den meisten Punkten. Bei Gleichstand teilt ihr euch den Sieg.",
    varianten: [
      "Einfacher: Hat der Zeitstrahl 13 Karten, nimmt das Team mit dem Handy eine beliebige Karte heraus.",
    ],
  },
  {
    id: "sprint", name: "Intro-Sprint", spieler: "1–10 Personen oder Teams", neu: true,
    kurz: "Erst {s1} Sekunden, dann {s2}, dann {s3}: Wer früher richtig liegt, bekommt mehr Punkte.",
    app: { typ: "sprint", ziel: 15, marken: null, teams: [1, 10], stufen: [ [3, 3], [7, 2], [15, 1] ], namen: "Team",
      aktionen: [ { label: "Erkannt", jeder: true, p: "stufe" }, { label: "Jahr exakt", jeder: true, p: 1 } ] },
    material: ["alle Jahreskarten"],
    vorbereitung: [
      "Spielt einzeln oder in Teams. Mischt die Jahreskarten und legt sie mit dem QR-Code nach oben bereit.",
      "Ohne Karten geht es auch: Im Mix-Schritt „Solo“ wählen (allein gegen die Uhr, 15 Sekunden pro Song, vier Antworten) oder „Online“ (jeder am eigenen Handy, alle raten gleichzeitig).",
    ],
    ablauf: [
      "Scannt die oberste Karte. Mixtape spielt nur die ersten {s1} Sekunden des Songs und stoppt dann.",
      "Wer Titel oder Interpret zu erkennen glaubt, ruft die Antwort. Richtig nach {s1} Sekunden: {p1} Punkte.",
      "Hat niemand richtig geraten, tippt auf „Weiter“: Der Song läuft von vorn {s2} Sekunden – richtig jetzt: {p2} Punkte. Danach {s3} Sekunden – richtig jetzt: {p3} Punkt.",
      "Jede Person bzw. jedes Team darf pro Stufe einmal antworten. Wer falsch liegt, setzt für den Rest dieses Songs aus.",
      "Jahres-Bonus: Wer zum Schluss das Erscheinungsjahr exakt nennt, bekommt einen Extrapunkt.",
      "Löst auf und scannt die nächste Karte.",
    ],
    ende: "Wer zuerst {ziel} Punkte hat, gewinnt.",
  },
  {
    id: "gemeinsam", name: "Gemeinsam gegen die Zeit", spieler: "alle gemeinsam",
    kurz: "Ihr spielt zusammen gegen das Spiel und arbeitet euch durch 9 Level.",
    app: { typ: "standard", ziel: 9, marken: "Nachziehstapel", markenStart: 25, koop: true, teams: [1, 1], namen: "Wir alle",
      aktionen: [ { label: "Richtig – Level geschafft", eff: [["aktiv", 1, 0]] }, { label: "Falsch – Level wiederholen", eff: [["aktiv", 0, "level"]] } ] },
    material: ["79 Jahreskarten"],
    vorbereitung: [
      "Ihr spielt alle zusammen in einem Team.",
      "Mischt die Jahreskarten (QR-Code nach oben) und legt 9 Level-Stapel aus: Level 1 hat 2 Karten, Level 2 hat 3 Karten … Level 9 hat 10 Karten.",
      "Zählt {start} weitere Karten als Nachziehstapel ab. Die übrigen Karten kommen zurück in die Schachtel.",
    ],
    ablauf: [
      "Beginnt mit Level 1. Scannt die oberste Karte des Level-Stapels und hört euch den Song an.",
      "Mischt dann alle Karten dieses Level-Stapels (QR-Code nach oben) und dreht sie anschließend alle auf die Jahresseite.",
      "Entscheidet gemeinsam, welche der Jahreszahlen zum gehörten Song passt.",
      "Löst in der App auf. Richtig: Der Level-Stapel kommt in die Schachtel und ihr macht mit dem nächsten Level weiter.",
      "Falsch: Der Level-Stapel kommt in die Schachtel. Zieht so viele Karten vom Nachziehstapel, wie der Level-Stapel hatte, und spielt das Level noch einmal.",
    ],
    ende: "Ihr gewinnt gemeinsam, wenn ihr alle {ziel} Level geschafft habt. Ihr verliert gemeinsam, wenn der Nachziehstapel nicht mehr reicht, um ein Level zu wiederholen.",
    beispiel: "Level 3 besteht aus 4 Karten: 1962, 1979, 1994, 2011. Der Song klingt nach Disco – ihr tippt auf 1979.",
  },
  {
    id: "tv", name: "TV-Quiz", spieler: "2–10 Personen oder Teams", neu: true,
    kurz: "Keine Jahreszahlen, nur Fernsehen: Erkennt ihr die Serie zur Titelmelodie?",
    app: { typ: "tv", daten: "tv", ziel: 10, marken: null, teams: [2, 10], namen: "Team", ohneKarten: true,
      aktionen: [ { label: "Serie erkannt", jeder: true, p: 1 }, { label: "Bonus: Song oder Interpret", jeder: true, p: 1 } ] },
    material: ["nur das Handy – Jahreskarten braucht ihr hier nicht"],
    vorbereitung: [
      "Spielt einzeln oder in Teams. Wählt unter „Spiel“ den Modus „TV-Quiz“ – ein Mix ist nicht nötig, die Titelmelodien kommen aus allen Jahrzehnten.",
    ],
    ablauf: [
      "Tippt auf „Nächste Titelmelodie“. Mixtape spielt die Titelmusik einer Serie – ohne Namen, ohne Bild.",
      "Wer die Serie erkennt, ruft ihren Namen. Die erste richtige Antwort bekommt einen Punkt.",
      "Wer falsch rät, ist für diese Melodie raus. Weiß es niemand, hilft „Nochmal von vorn“.",
      "Tippt auf „Auflösen“: Mixtape zeigt die Serie, den Song bzw. Komponisten, das Startjahr und das Land.",
      "Bonus: Wer vor dem Auflösen zusätzlich den Songtitel oder den Interpreten nennt, bekommt einen Extrapunkt.",
    ],
    ende: "Wer zuerst {ziel} Punkte hat, gewinnt. Bei Gleichstand entscheidet ein Stechen mit einer weiteren Melodie.",
    beispiel: "Nach zwei Takten Synthesizer ruft Lena „Stranger Things!“ – Punkt. Ben weiß noch „Kyle Dixon & Michael Stein“ – Bonuspunkt.",
  },
  {
    id: "kids", name: "Kinderserien-Quiz", spieler: "2–10 Personen oder Teams", neu: true,
    kurz: "Biene Maja, Pokémon oder Hannah Montana? Erkennt ihr die Kinderserie zur Titelmelodie?",
    app: { typ: "tv", daten: "kids", ziel: 10, marken: null, teams: [2, 10], namen: "Team", ohneKarten: true,
      aktionen: [ { label: "Serie erkannt", jeder: true, p: 1 }, { label: "Bonus: mitgesungen", jeder: true, p: 1 } ] },
    material: ["nur das Handy – Jahreskarten braucht ihr hier nicht"],
    vorbereitung: [
      "Spielt einzeln oder in Teams. Wählt unter „Spiel“ den Modus „Kinderserien-Quiz“ – ein Mix ist nicht nötig.",
      "Die Serien stammen aus allen Jahrzehnten seit dem Sandmännchen – Schwerpunkt sind Kinderserien, die in Deutschland liefen, auch wenn sie ursprünglich aus Japan, den USA oder Frankreich kommen.",
    ],
    ablauf: [
      "Tippt auf „Nächste Titelmelodie“. Mixtape spielt den Titelsong einer Kinderserie – ohne Namen, ohne Bild.",
      "Wer die Serie erkennt, ruft ihren Namen. Die erste richtige Antwort bekommt einen Punkt.",
      "Wer falsch rät, ist für diese Melodie raus. Weiß es niemand, hilft „Nochmal von vorn“.",
      "Tippt auf „Auflösen“: Mixtape zeigt die Serie, das Startjahr und das Herkunftsland.",
      "Bonus: Wer den Refrain textsicher mitsingen kann, bekommt einen Extrapunkt – die anderen entscheiden, ob es gilt.",
    ],
    ende: "Wer zuerst {ziel} Punkte hat, gewinnt. Bei Gleichstand entscheidet ein Stechen mit einer weiteren Melodie.",
    beispiel: "Nach drei Tönen ruft Willy „Pokémon!“ – Punkt. Seine Freundin singt „Ich will der Allerbeste sein …“ weiter – Bonuspunkt.",
  },
  {
    id: "games", name: "Videospiel-Quiz", spieler: "2–10 Personen oder Teams", neu: true,
    kurz: "Mario, Minecraft oder Skyrim? Erkennt ihr das Spiel an der Musik?",
    app: { typ: "tv", daten: "games", ziel: 10, marken: null, teams: [2, 10], namen: "Team", ohneKarten: true,
      aktionen: [ { label: "Spiel erkannt", jeder: true, p: 1 }, { label: "Bonus: Reihe/Konsole oder Jahr ±2", jeder: true, p: 1 } ] },
    material: ["nur das Handy – Jahreskarten braucht ihr hier nicht"],
    vorbereitung: [
      "Spielt einzeln oder in Teams. Wählt unter „Spiel“ den Modus „Videospiel-Quiz“ – ein Mix ist nicht nötig.",
      "Die Musik stammt aus Videospielen von Pac-Man bis heute – Titelmusik, Level-Musik und bekannte Songs aus Spielen.",
    ],
    ablauf: [
      "Tippt auf „Nächste Spielmusik“. Mixtape spielt ein Stück aus einem Videospiel – ohne Namen, ohne Bild.",
      "Wer das Spiel erkennt, ruft seinen Namen. Die erste richtige Antwort bekommt einen Punkt.",
      "Wer falsch rät, ist für dieses Stück raus. Weiß es niemand, hilft „Nochmal von vorn“.",
      "Tippt auf „Auflösen“: Mixtape zeigt das Spiel, das Musikstück mit Komponist, das Erscheinungsjahr und das Land.",
      "Bonus: Wer zusätzlich die Konsole bzw. Spielereihe oder das Erscheinungsjahr auf zwei Jahre genau nennt, bekommt einen Extrapunkt.",
    ],
    ende: "Wer zuerst {ziel} Punkte hat, gewinnt. Bei Gleichstand entscheidet ein Stechen mit einem weiteren Stück.",
    beispiel: "Nach ein paar ruhigen Klaviertönen ruft Willy „Minecraft!“ – Punkt. Seine Freundin ergänzt „2011“ – Bonuspunkt.",
  },
  {
    id: "disney", name: "Disney-Quiz", spieler: "2–10 Personen oder Teams", neu: true,
    kurz: "Hakuna Matata oder Lass jetzt los? Erkennt ihr den Disney-Film am Song?",
    app: { typ: "tv", daten: "disney", ziel: 10, marken: null, teams: [2, 10], namen: "Team", ohneKarten: true,
      aktionen: [ { label: "Erkannt", jeder: true, p: 1 }, { label: "Bonus: mitgesungen", jeder: true, p: 1 } ] },
    material: ["nur das Handy – Jahreskarten braucht ihr hier nicht"],
    vorbereitung: [
      "Spielt einzeln oder in Teams. Wählt unter „Spiel“ den Modus „Disney-Quiz“ – ein Mix ist nicht nötig.",
      "Die Songs laufen – wo es sie gibt – in der deutschen Fassung, von Mary Poppins bis Vaiana.",
    ],
    ablauf: [
      "Tippt auf „Nächster Disney-Song“. Mixtape spielt einen Song aus einem Disney-Film – ohne Namen, ohne Bild.",
      "Wer es erkennt, ruft die Antwort. Die erste richtige Antwort bekommt einen Punkt.",
      "Wer falsch rät, ist für dieses Stück raus. Weiß es niemand, hilft „Nochmal von vorn“.",
      "Tippt auf „Auflösen“: Mixtape zeigt den Film, den Song mit Interpret und das Erscheinungsjahr.",
      "Bonus: Wer den Refrain textsicher mitsingen kann, bekommt einen Extrapunkt – die anderen entscheiden, ob es gilt.",
    ],
    ende: "Wer zuerst {ziel} Punkte hat, gewinnt. Bei Gleichstand entscheidet ein Stechen mit einem weiteren Stück.",
    beispiel: "Nach drei Takten Trommeln ruft Willy „König der Löwen!“ – Punkt. Seine Freundin singt „… heißt keine Sorgen für immer“ weiter – Bonuspunkt.",
  },
  {
    id: "film", name: "Filmmusik-Quiz", spieler: "2–10 Personen oder Teams", neu: true,
    kurz: "Star Wars, Titanic oder Harry Potter? Erkennt ihr den Film an der Musik?",
    app: { typ: "tv", daten: "film", ziel: 10, marken: null, teams: [2, 10], namen: "Team", ohneKarten: true,
      aktionen: [ { label: "Erkannt", jeder: true, p: 1 }, { label: "Bonus: Komponist oder Jahr ±2", jeder: true, p: 1 } ] },
    material: ["nur das Handy – Jahreskarten braucht ihr hier nicht"],
    vorbereitung: [
      "Spielt einzeln oder in Teams. Wählt unter „Spiel“ den Modus „Filmmusik-Quiz“ – ein Mix ist nicht nötig.",
      "Meist läuft die berühmte Titelmusik ohne Gesang – von James Bond bis Interstellar.",
    ],
    ablauf: [
      "Tippt auf „Nächste Filmmusik“. Mixtape spielt die Musik eines Films – ohne Namen, ohne Bild.",
      "Wer es erkennt, ruft die Antwort. Die erste richtige Antwort bekommt einen Punkt.",
      "Wer falsch rät, ist für dieses Stück raus. Weiß es niemand, hilft „Nochmal von vorn“.",
      "Tippt auf „Auflösen“: Mixtape zeigt den Film, das Musikstück mit Komponist und das Erscheinungsjahr.",
      "Bonus: Wer zusätzlich den Komponisten oder das Jahr auf zwei Jahre genau nennt, bekommt einen Extrapunkt.",
    ],
    ende: "Wer zuerst {ziel} Punkte hat, gewinnt. Bei Gleichstand entscheidet ein Stechen mit einem weiteren Stück.",
    beispiel: "Nach zwei Tönen Fanfare ruft Lena „Jurassic Park!“ – Punkt. Ben ergänzt „John Williams“ – Bonuspunkt.",
  },
  {
    id: "cover", name: "Cover-Quiz", spieler: "1–10 Personen oder Teams", neu: true,
    kurz: "Ein Welthit – aber auf Finnisch, Kantonesisch oder Wolof. Erkennt ihr das Original hinter dem Cover?",
    app: { typ: "tv", daten: "cover", ziel: 10, marken: null, teams: [1, 10], namen: "Team", ohneKarten: true,
      aktionen: [ { label: "Original erkannt", jeder: true, p: 1 }, { label: "Bonus: Sprache oder Original-Interpret", jeder: true, p: 1 } ] },
    material: ["nur das Handy – Jahreskarten braucht ihr hier nicht"],
    vorbereitung: [
      "Spielt allein, zu zweit oder in Teams. Wählt unter „Spiel“ den Modus „Cover-Quiz“ – ein Mix ist nicht nötig.",
      "Es laufen nur internationale Cover in einer anderen Sprache, zum Beispiel Queen auf Deutsch von Laibach oder Phil Collins auf Wolof.",
      "Unter dem Start-Knopf wählt ihr die Variante: „4 Originale zur Auswahl“ oder „Frei raten“.",
    ],
    ablauf: [
      "Tippt auf „Nächstes Cover“. Mixtape spielt ein Cover – ohne Titel, ohne Bild.",
      "Mit Auswahl: Mixtape zeigt vier Originale. Tippt das richtige an – Mixtape sagt sofort, ob es stimmt. Allein gibt's den Punkt automatisch.",
      "Frei raten: Wer das Original erkennt, ruft Titel oder Interpret. Nach „Auflösen“ tippt ihr an, wer richtig lag.",
      "Beim Auflösen zeigt Mixtape das Original mit Jahr, dazu das Cover mit Interpret, Sprache und Land.",
      "Bonus: Wer zusätzlich die Sprache des Covers oder den Original-Interpreten nennt, bekommt einen Extrapunkt.",
    ],
    ende: "Wer zuerst {ziel} Punkte hat, gewinnt. Bei Gleichstand entscheidet ein Stechen mit einem weiteren Cover.",
    beispiel: "Ein Mann singt auf Griechisch – Willy tippt sofort „How You Remind Me – Nickelback“. Richtig! Seine Freundin ergänzt „Griechisch“ – Bonuspunkt.",
  },
  {
    id: "sondermix", name: "Extra-Mix", spieler: "2–10 Personen oder Teams", neu: true,
    kurz: "Mehrere Extras auf einmal: TV, Kinderserien, Spiele, Disney, Filme und Cover durcheinander – ihr wählt, was mitspielt.",
    app: { typ: "tv", daten: "mix", ziel: 10, marken: null, teams: [2, 10], namen: "Team", ohneKarten: true,
      aktionen: [ { label: "Erkannt", jeder: true, p: 1 }, { label: "Bonus", jeder: true, p: 1 } ] },
    material: ["nur das Handy – Jahreskarten braucht ihr hier nicht"],
    vorbereitung: [
      "Spielt einzeln oder in Teams. Tippt unter „Spiel“ bei den Extras einfach mehrere Quiz-Modi an (z. B. Kinderserien + Disney) – schon wird gemischt. Ein Mix ist nicht nötig.",
      "Antippen wählt ein Extra dazu oder wieder ab. Mindestens eins bleibt immer an.",
    ],
    ablauf: [
      "Tippt auf „Nächste Melodie“. Mixtape spielt eine Melodie aus einer der gewählten Sonderkategorien – ohne Namen, ohne Bild.",
      "Wer es erkennt, ruft die Antwort. Die erste richtige Antwort bekommt einen Punkt.",
      "Wer falsch rät, ist für dieses Stück raus. Weiß es niemand, hilft „Nochmal von vorn“.",
      "Tippt auf „Auflösen“: Mixtape zeigt die Lösung (Serie, Spiel, Film oder Original), das Stück mit Interpret und das Jahr.",
      "Bonus: Was als Bonus zählt (mitgesungen, Interpret, Jahr ±2 …), legt ihr vor dem Spiel gemeinsam fest.",
    ],
    ende: "Wer zuerst {ziel} Punkte hat, gewinnt. Bei Gleichstand entscheidet ein Stechen mit einem weiteren Stück.",
    beispiel: "Erst läuft Pokémon, dann Star Wars, dann Wickie – keiner weiß, was als Nächstes kommt.",
  },
];
