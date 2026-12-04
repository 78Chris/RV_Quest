const fs = require('fs');
const path = require('path');

const heroes = [
  {
    id: "HERO_01",
    name: "Nordland-Berserker",
    title: "Schrecken der Frostöden",
    role: "Nahkämpfer",
    origin: "Nördliches Ödland",
    quotes: [
      "„RAAARGH!“",
      "„Das füttert die Axt!“",
      "„Hey, warum bist du schon tot – das war zu einfach.“"
    ],
    artFile: "art_assets/MasterArtwork/Cards/Heros/Colour/full_body_portrait_of_a_mighty_northern_barbarian_berserker_i_1c59c001-54ac-469c-975b-a67807e3b7c0_0.png",
    hp: 12,
    bw: 4,
    vt: 5,
    attributes: { KRA: 3, GES: 1, ZÄH: 3, VER: 0, LIS: 1 },
    passives: [
      {
        name: "Berserkerrausch",
        type: "Passiv",
        text: "Sinkt der Berserker auf <strong>6 LP oder weniger</strong>, gerät sein Blut in Wallung: Er erhält <strong>+1 Schaden</strong> auf alle Nahkampfangriffe und ignoriert Bewegungsabzüge durch schwieriges Gelände."
      },
      {
        name: "Unaufhaltsam",
        type: "1x pro Szenario",
        text: "Kann den Zustand <code>Betäubt</code> oder <code>Verlangsamt</code> sofort ignorieren und ohne Aktionenverlust aufrecht im Kampf bleiben."
      },
      {
        name: "Plünderer der Tundra",
        type: "Interaktion",
        text: "Kann verschlossene Türen und Truhen mit einem <strong>KRA-Wurf SG 5</strong> zerschlagen (kein Dietrich erforderlich; erzeugt jedoch Lärm!)."
      }
    ],
    startingGear: [
      { name: "Nordische Barbarenaxt", type: "Waffe (2H)", stat: "Schaden 3 · Wuchtig (KRA 2+)" },
      { name: "Dickes Lederwams", type: "Rüstung", stat: "Schaden-Reduktion 1 · Bew. +0" },
      { name: "Trockenfleisch-Ration", type: "Verbrauchsgut", stat: "Stellt 2 LP her (Einweg)" }
    ],
    lore: "Nachdem er in seiner Heimat jedes Ungetüm und jeden Rivalen bezwungen hatte, verließ der unbesiegte Hüne seinen Klan im Norden, um in der Ferne Ruhm und ebenbürtige Gegner zu finden. Im Gefecht gibt es für ihn kein Zurückweichen: Mit jeder Wunde wächst sein Zorn, und seine gewaltige Barbarenaxt spaltet Rüstungen und Knochen gleichermaßen.",
    tactics: [
      "Halte die Frontlinie und blockiere Engpässe vor schwächeren Gefährten.",
      "Nutze den <em>Berserkerrausch</em>: Bei niedrigen LP teilt er den höchsten Einzelschaden der Gruppe aus.",
      "Vermeide magische Gefahren und Fallen – sein VER-Wert bietet wenig Schutz."
    ],
    downedRule: "Fällt der Berserker auf 0 LP, bricht er zusammen (Bewusstlos). Ein Gefährte kann ihn mit 1 Interagieren-Aktion und 1 LP wieder auf die Beine holen."
  },
  {
    id: "HERO_02",
    name: "Elfische Kriegstänzerin",
    title: "Klinge des Heiligen Hains",
    role: "Duellantin",
    origin: "Elfenreich Sylvanheim",
    quotes: [
      "„Für den Hain.“",
      "„Tod oder Leben – beides ist nur ein Fluss durch die Natur.“",
      "„Igitt, Goblins.“"
    ],
    artFile: "art_assets/MasterArtwork/Cards/Heros/Colour/full_body_portrait_of_an_elven_bladedancer_in_a_fluid_gracefu_cfcb1fd3-59a0-4c6e-a787-411de2ef5b20_3.png",
    hp: 10,
    bw: 6,
    vt: 6,
    attributes: { KRA: 2, GES: 3, ZÄH: 2, VER: 1, LIS: 1 },
    passives: [
      {
        name: "Kriegstanz",
        type: "Signatur-Kampfstil",
        text: "Führt bei der Standardaktion <em>Bewegen + Angreifen</em> <strong>2 separate Angriffe</strong> aus. Jeder Angriff würfelt eigenständig mit <code>1d6 + KRA</code> gegen VT."
      },
      {
        name: "Schattenschritt & Sinne",
        type: "Passiv",
        text: "Darf sich durch Feindfelder bewegen. Erkennt verborgene Türen, Fallen und Hinterhalte auf Nachbarfeldern automatisch ohne Suchwurf."
      },
      {
        name: "Elfisch-Goblinische Zwietracht",
        type: "Wesenszug",
        text: "Steht sie auf einem <strong>benachbarten Feld zum Goblin</strong>, erleiden beide <strong>Nachteil</strong> auf alle Kooperations-, Hilfe- und Rettungswürfe (gegenseitige Abscheu)."
      }
    ],
    startingGear: [
      { name: "Zwillingsklinge (Rechts)", type: "Waffe (1H)", stat: "Schaden 2 · Schneller Hieb" },
      { name: "Zwillingsklinge (Links)", type: "Waffe (1H)", stat: "Schaden 2 · Folgeschlag" },
      { name: "Gewebtes Elfenleder", type: "Rüstung", stat: "Schaden-Reduktion 1 · Bew. +0" }
    ],
    lore: "Ausgebildet in den sakralen Kampfkünsten Sylvanheims verlassen Kriegstänzerinnen nach ihrer Weihe die Heimat, um länger als ein ganzes Menschenleben die Außenwelt zu bereisen – als Augen und Ohren des Heiligen Hains auf der Suche nach Wissen über die Reiche der Sterblichen. Ihre Klingen tanzen wie silberne Weiden im Sturmwind, doch für das dreckige Wesen der Goblins empfindet sie nur tiefe Verachtung.",
    tactics: [
      "Nutze deine hohe Bewegungsweite (6 Felder), um gegnerische Bogenschützen und Zauberer rasch auszuschalten.",
      "Dank <em>Kriegstanz</em> kannst du zwei getrennte Ziele attackieren oder Minions rasch dezimieren.",
      "Halte mindestens 1 Feld Abstand zum Goblin, um nicht unter die <em>Elf–Goblin-Zwietracht</em> (Nachteil auf Kooperation) zu fallen."
    ],
    downedRule: "Fällt die Kriegstänzerin auf 0 LP, bricht ihr anmutiger Tanz ab (Bewusstlos). Nach 1 Wiederbelebung durch einen Gefährten erwacht sie mit 1 LP."
  },
  {
    id: "HERO_03",
    name: "Goblin-Halsabschneider",
    title: "Schatten der Unterstadt",
    role: "Assassine / Schwindler / Kundschafter",
    origin: "Freie Stadtviertel",
    quotes: [
      "„Wo ist mein Flachmann?“",
      "„Ehre füllt keinen Geldbeutel – ein Dolch in deinem Rücken füllt zumindest meinen.“",
      "„Tot oder lebendig? Tot ist natürlich einfacher.“"
    ],
    artFile: "art_assets/MasterArtwork/Cards/Heros/Colour/full_body_portrait_of_a_crafty_goblin_rogue_cutpurse_in_a_low_5ac58070-3585-4eaa-a81e-7d73c25748d0_3.png",
    hp: 8,
    bw: 5,
    vt: 5,
    attributes: { KRA: 1, GES: 2, ZÄH: 1, VER: 1, LIS: 3 },
    fatigueMax: 3,
    passives: [
      {
        name: "In den Schatten verschwinden (Aktion)",
        type: "Tarnung",
        text: "Steht der Goblin an einer Wand, hinter Deckung oder außerhalb der Feind-Sichtlinie, wird er für 1 Aktion <code>Verborgen</code>: Feinde können ihn weder anvisieren noch angreifen! Endet nach eigenem Angriff oder im Freien."
      },
      {
        name: "Meucheln & Hinterhalt",
        type: "Kampftechnik",
        text: "Greift aus <code>Verborgen</code> oder in den Rücken eines gebundenen Ziels an: Erhält <strong>Vorteil</strong> (2d6, höherer zählt) und verursacht <strong>+2 Bonusschaden</strong>!"
      },
      {
        name: "Goblinzauber & Zwietracht",
        type: "Sonderregeln",
        text: "1 Schluck Fusel = 1 Erschöpfung &amp; <strong>1 Karte vom Goblinzauber-Deck</strong> ziehen! <em>Zwietracht:</em> Neben der Elfe erleiden beide <strong>Nachteil</strong> auf Kooperationswürfe."
      }
    ],
    startingGear: [
      { name: "Gezinkter Dolch", type: "Waffe (1H)", stat: "Schaden 1 · +1 Schleichen · +1 Meucheln" },
      { name: "Geflickte Ledertunika", type: "Rüstung", stat: "Schaden-Reduktion 1 · Bew. +0" },
      { name: "Flasche Goblin-Fusel", type: "Zubehör (3 Schluck)", stat: "Erlaubt 3x Goblinzauber (Füllt 1 Erschöpfung)" }
    ],
    lore: "In den Kloaken und Hintergassen der Handelsmetropolen aufgewachsen, ist dieser Goblin verschlagen, trickreich und gerissen. Niemand weiß, ob er im Auftrag einer der vielen Goblin-Gilden und Verbrechersyndikate handelt oder auf eigene Rechnung unterwegs ist – sicher ist nur, dass er jeden Schleichweg kennt und jederzeit zum Fusel greift, um chaotische Magie zu entfesseln.",
    tactics: [
      "Nutze <em>In den Schatten verschwinden</em> (an Wänden/Deckung), um völlig unangreifbar zu werden und den Meuchelschlag vorzubereiten.",
      "Greife aus dem Schatten an (+2 Schaden & Vorteil), um schwere Gegner sofort zu brechen.",
      "Halte Abstand zur Kriegstänzerin, um gegenseitigen <em>Nachteil</em> auf Kooperation zu vermeiden!"
    ],
    downedRule: "Fällt der Goblin auf 0 LP, wimmert er am Boden (Bewusstlos). Jeder Held kann ihn mit 1 Aktion auf 1 LP wiederbeleben."
  },
  {
    id: "HERO_04",
    name: "Magiegelehrte",
    title: "Gelehrte der Kaiserlichen Akademie",
    role: "Arkanistin / Fernkampf / Kontrolle",
    origin: "Kaiserliche Metropole",
    quotes: [
      "„Interessant … sehr primitiv, aber interessant.“",
      "„Es gibt kaum Probleme, die ein wenig Magie nicht lösen kann.“",
      "„Waffen sind so krude – ich bevorzuge elegante Lösungen aus reiner Formel.“"
    ],
    artFile: "art_assets/MasterArtwork/Cards/Heros/Colour/full_body_portrait_of_an_imperial_academy_mage_scholar_in_a_c_15c1e4c3-a5c4-4c33-996e-bd7be08e26c4_0.png",
    hp: 8,
    bw: 4,
    vt: 5,
    attributes: { KRA: 0, GES: 1, ZÄH: 1, VER: 3, LIS: 2 },
    fatigueMax: 5,
    passives: [
      {
        name: "Arkane Meisterschaft",
        type: "Zauberei",
        text: "Zaubert mit <code>1d6 + VER</code> gegen VT oder SG. Jeder Zauber füllt 1–2 Boxen auf ihrer <strong>5er-Erschöpfungsleiste</strong>. Bei 3+ Boxen: Nachteil auf Zauberwürfe; bei 5 Boxen: Handlungsunfähig im Zaubern."
      },
      {
        name: "Akademische Analyse",
        type: "Passiv",
        text: "Identifiziert arkane Artefakte, Glyphen und Runenfallen automatisch ohne Wurf. Darf 1x pro Szenario einen Zauberwurf wiederholen."
      },
      {
        name: "Ruhe & Meditation",
        type: "Erholung",
        text: "Zwischen Räumen ohne Feinde baut sie automatisch <strong>1 Erschöpfung</strong> ab. Rastet sie 1 volle Runde im Raum, baut sie <strong>2 Erschöpfung</strong> ab."
      }
    ],
    startingGear: [
      { name: "Akademie-Fokusstab", type: "Waffe (2H)", stat: "Nahkampfschaden 1 · 1 Zauberwurf-Reroll/Szenario" },
      { name: "Verzauberte Gelehrtenrobe", type: "Rüstung", stat: "Schaden-Reduktion 1 · +1 Magie-Rettungswürfe" },
      { name: "Heiltrank der Akademie", type: "Trank", stat: "Sofortaktion: Stellt 3 LP her (Einweg)" }
    ],
    lore: "Als Tochter aus hohem Hause verschrieb sie sich den magischen Studien an der Kaiserlichen Akademie, um Verfall und Korruption im Kaiserreich aus den eigenen Reihen bekämpfen zu können. Doch ihre Forschungen in den kaiserlichen Archiven enthüllten eine düstere Wahrheit: Die arkanen Künste selbst bergen eine verborgene Gefahr für die Stabilität des Reiches – und den Fusel-Aberglauben des Goblins verabscheut sie zutiefst.",
    tactics: [
      "Halte Abstand und kontrolliere Feinde mit <em>Eisige Fesseln</em> und <em>Feuerstrahl</em>.",
      "Manage deine 5er-Erschöpfungsleiste sorgfältig – überstrapaziere dich nicht vor Bosskämpfen.",
      "Nutze den Fokusstab weise, um kritische Sprüche im entscheidenden Moment zu retten."
    ],
    downedRule: "Fällt die Magiegelehrte auf 0 LP, verliert sie das Bewusstsein. Ein Gefährte kann sie mit 1 Aktion wiederbeleben."
  }
];

function generateHtml() {
  const html = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>RV_Quest — 4 Helden-Tableaus (A5-Querformat Gutter-Fold)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=UnifrakturMaguntia&family=Alegreya:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap" rel="stylesheet">
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      font-family: 'Alegreya Sans', sans-serif;
      color: #1a140e;
    }
    @media screen {
      body {
        background: #181410;
        padding: 30px 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 30px;
      }
      .toolbar {
        position: fixed;
        top: 15px;
        right: 20px;
        background: #140f0c;
        border: 1px solid #5c4736;
        color: #dfcaa7;
        padding: 10px 18px;
        border-radius: 8px;
        font-size: 13px;
        display: flex;
        gap: 12px;
        align-items: center;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.6);
        z-index: 1000;
      }
      .print-btn {
        background: #9e782f;
        color: #fff;
        border: none;
        padding: 7px 16px;
        border-radius: 4px;
        cursor: pointer;
        font-weight: bold;
        font-size: 13px;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
      }
      .print-btn:hover {
        background: #b88e38;
      }
      .page-nav {
        display: flex;
        gap: 8px;
      }
      .nav-link {
        color: #dfcaa7;
        text-decoration: none;
        padding: 4px 8px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.08);
        font-size: 11px;
        font-weight: bold;
      }
      .nav-link:hover {
        background: #9e782f;
        color: #fff;
      }
      .page {
        background: #ffffff;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
      }
    }
    @media print {
      .no-print {
        display: none !important;
      }
      body {
        background: #ffffff !important;
        padding: 0;
      }
      .page {
        box-shadow: none !important;
        page-break-after: always;
        break-after: page;
      }
    }

    /* A4 CONTAINER */
    .page {
      width: 210mm;
      height: 297mm;
      position: relative;
      overflow: hidden;
    }

    /* Schnitt- und Falzmarken AUSSCHLIESSLICH AN DEN WEISSEN RÄNDERN DES BOGENS */
    .crop-svg {
      position: absolute;
      top: 0;
      left: 0;
      width: 210mm;
      height: 297mm;
      pointer-events: none;
      z-index: 20;
    }

    .mark-cut {
      stroke: #000000;
      stroke-width: 0.28;
    }

    .mark-fold {
      stroke: #8c1d18;
      stroke-width: 0.35;
      stroke-dasharray: 2.5, 1.5;
    }

    /* A5 GUTTER-FOLD UNIT (195 x 276 mm auf A4)
       Links/Rechts: 7.5mm Rand (195mm Breite)
       Oben/Unten: 10.5mm Rand (276mm Gesamthöhe)
       Falzkante: Y = 148.5mm (exakte Bogenmitte)
       Vorderseite (Top): Y = 10.5mm bis 148.5mm (Höhe 138mm)
       Rückseite (Bottom): Y = 148.5mm bis 286.5mm (Höhe 138mm)
    */
    .hero-unit {
      position: absolute;
      left: 7.5mm;
      width: 195mm;
      height: 276mm;
      top: 10.5mm;
      display: flex;
      flex-direction: column;
    }

    .hero-face {
      width: 195mm;
      height: 138mm;
      position: relative;
      overflow: hidden;
    }

    /* VORDERSEITE (FRONT FACE) */
    .front-face {
      background: radial-gradient(circle at 40% 30%, #fefcf7 0%, #f7efe0 60%, #e2d2b4 100%);
      padding: 3.5mm 5.0mm 3.0mm 5.0mm;
      display: flex;
      gap: 5.0mm;
    }

    /* Rahmen */
    .card-border-frame {
      position: absolute;
      top: 1.5mm;
      bottom: 1.5mm;
      left: 1.5mm;
      right: 1.5mm;
      border: 0.55mm solid #2c2016;
      border-radius: 2.0mm;
      pointer-events: none;
    }

    .card-border-inner {
      position: absolute;
      top: 2.2mm;
      bottom: 2.2mm;
      left: 2.2mm;
      right: 2.2mm;
      border: 0.28mm solid #9e782f;
      border-radius: 1.5mm;
      pointer-events: none;
      opacity: 0.85;
    }

    /* Linke Spalte (Artwork & Flavour Quote): 72mm */
    .col-left {
      width: 72mm;
      display: flex;
      flex-direction: column;
      gap: 2.0mm;
      z-index: 2;
    }

    .hero-art-container {
      width: 72mm;
      height: 98mm;
      position: relative;
      border-radius: 1.6mm;
      overflow: hidden;
      border: 0.5mm solid #3b2c1d;
      background: #17110b;
      box-shadow: 0 1mm 3mm rgba(0, 0, 0, 0.25);
      flex-shrink: 0;
    }

    .hero-art {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 15%;
      display: block;
    }

    .art-vignette {
      position: absolute;
      inset: 0;
      box-shadow: inset 0 0 6mm rgba(0, 0, 0, 0.55);
      pointer-events: none;
      border: 0.25mm solid rgba(229, 193, 125, 0.4);
    }

    .hero-lore-box {
      flex: 1;
      background: rgba(246, 237, 220, 0.88);
      border-left: 0.8mm solid #8c6a3a;
      border-right: 0.8mm solid #8c6a3a;
      border-top: 0.25mm solid rgba(140, 106, 58, 0.35);
      border-bottom: 0.25mm solid rgba(140, 106, 58, 0.35);
      border-radius: 0.8mm;
      padding: 1.6mm 2.2mm;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      gap: 1.0mm;
      text-align: left;
      box-shadow: 0 0.4mm 1.5mm rgba(0, 0, 0, 0.05);
    }

    .hero-lore-text {
      font-family: 'Alegreya', serif;
      font-size: 7.3pt;
      font-style: italic;
      color: #453424;
      line-height: 1.18;
      margin: 0;
    }

    /* Rechte Spalte (Stats, Fähigkeiten & Slots): 108mm */
    .col-right {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      z-index: 2;
    }

    /* Header */
    .hero-header {
      border-bottom: 0.35mm solid rgba(140, 29, 24, 0.3);
      padding-bottom: 0.8mm;
      margin-bottom: 1.2mm;
    }

    .hero-title {
      font-family: 'Cinzel', serif;
      font-size: 15.5pt;
      font-weight: 900;
      color: #1a140e;
      letter-spacing: 0.25mm;
      margin: 0;
      text-transform: uppercase;
      line-height: 1.05;
    }

    .hero-subtitle {
      font-family: 'Alegreya', serif;
      font-size: 8.5pt;
      font-style: italic;
      color: #5c4736;
      margin: 0.2mm 0 0 0;
      line-height: 1.1;
    }

    /* Name Field below class name with erasable marker line */
    .hero-name-row {
      display: flex;
      align-items: flex-end;
      gap: 2mm;
      margin-top: 0.8mm;
    }

    .hero-name-label {
      font-family: 'Cinzel', serif;
      font-size: 6.8pt;
      font-weight: 700;
      color: #8c1d18;
      text-transform: uppercase;
      letter-spacing: 0.15mm;
      flex-shrink: 0;
    }

    .hero-name-line {
      flex: 1;
      border-bottom: 0.3mm dashed #5c4736;
      height: 3.5mm;
    }

    /* Attribute-Leiste */
    .attribute-ribbon {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 1.2mm;
      margin-bottom: 1.4mm;
    }

    .attr-box {
      background: linear-gradient(180deg, #ffffff 0%, #f5eee4 100%);
      border: 0.35mm solid #4a3828;
      border-radius: 1.0mm;
      padding: 0.5mm 0.2mm;
      text-align: center;
    }

    .attr-box.favored {
      border-color: #8c1d18;
      background: linear-gradient(180deg, #fff7f7 0%, #f6dedc 100%);
    }

    .attr-label {
      display: block;
      font-size: 6.2pt;
      font-weight: 700;
      color: #5c4736;
      text-transform: uppercase;
      letter-spacing: 0.1mm;
      margin-bottom: 0.1mm;
    }

    .attr-box.favored .attr-label {
      color: #8c1d18;
    }

    .attr-val {
      font-family: 'Cinzel', serif;
      font-size: 11pt;
      font-weight: 900;
      color: #1a140e;
      line-height: 1;
    }

    .attr-box.favored .attr-val {
      color: #8c1d18;
    }

    /* Track Leiste: LP & Erschöpfung / Ausdauer */
    .track-row {
      display: flex;
      gap: 2mm;
      margin-bottom: 1.4mm;
    }

    .track-container {
      background: #fbf5ea;
      border: 0.35mm solid #6e543c;
      border-radius: 1.2mm;
      padding: 1.0mm 1.8mm;
      flex: 1;
    }

    .track-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-size: 6.4pt;
      font-weight: 700;
      color: #5c4736;
      text-transform: uppercase;
      letter-spacing: 0.2mm;
      margin-bottom: 0.6mm;
    }

    .track-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 0.9mm;
    }

    .check-box {
      width: 4.8mm;
      height: 4.8mm;
      border: 0.3mm solid #4a3828;
      background: #ffffff;
      border-radius: 0.8mm;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Cinzel', serif;
      font-size: 5.8pt;
      font-weight: bold;
      color: #4a3828;
    }

    .check-box.bloodied {
      border-color: #8c1d18;
      background: #fff0f0;
      color: #8c1d18;
    }

    .check-box.fatigue-alert {
      border-color: #7b241c;
      background: #fcf3cf;
      color: #7b241c;
    }

    /* Kampfstat-Schnellüberblick */
    .stat-bar {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.2mm;
      margin-bottom: 1.4mm;
    }

    .stat-pill {
      background: #f4ecdf;
      border: 0.3mm solid #9e782f;
      border-radius: 0.8mm;
      padding: 0.5mm 1.2mm;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 6.5pt;
      font-weight: 700;
    }

    .stat-pill strong {
      font-family: 'Cinzel', serif;
      font-size: 8.5pt;
      color: #1a140e;
    }

    /* Fähigkeiten-Box */
    .hero-skills-box {
      flex: 1;
      background: #fffdfa;
      border: 0.35mm solid #4a3828;
      border-radius: 1.2mm;
      padding: 1.5mm 2.2mm;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      gap: 1.2mm;
      text-align: left;
    }

    .hero-section-title {
      font-family: 'Cinzel', serif;
      font-size: 7.2pt;
      font-weight: 700;
      color: #8c1d18;
      letter-spacing: 0.2mm;
      text-transform: uppercase;
      border-bottom: 0.25mm solid rgba(140, 29, 24, 0.25);
      padding-bottom: 0.3mm;
      margin-bottom: 0.3mm;
    }

    .hero-skill-row {
      font-size: 7.3pt;
      line-height: 1.22;
      color: #1a140e;
      margin-bottom: 0;
    }

    .hero-skill-row:last-child {
      margin-bottom: 0;
    }

    .skill-type {
      font-weight: 700;
      color: #8c1d18;
      text-transform: uppercase;
      font-size: 6.2pt;
    }

    /* Footer / Slots */
    .hero-footer {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5mm;
      margin-top: 1.2mm;
    }

    .gear-slot-chip {
      background: #f6eedf;
      border: 0.28mm dashed #735414;
      border-radius: 0.8mm;
      padding: 0.5mm 1.2mm;
      font-size: 6.2pt;
      line-height: 1.15;
    }

    .gear-slot-chip strong {
      display: block;
      color: #2b1d0c;
      font-size: 6.4pt;
    }

    /* RÜCKSEITE (BACK FACE - 180 Grad Buch-Wendung) */
    .back-face {
      background: radial-gradient(circle at 50% 50%, #fcf7ee 0%, #f1e4cb 70%, #dbca9f 100%);
      padding: 3.5mm 5.0mm 3.0mm 5.0mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transform: rotate(180deg);
    }

    .back-header {
      border-bottom: 0.4mm solid #5c4736;
      padding-bottom: 0.6mm;
      margin-bottom: 1.0mm;
      z-index: 2;
    }

    .back-title {
      font-family: 'Cinzel', serif;
      font-size: 13pt;
      font-weight: 900;
      color: #1a140e;
      letter-spacing: 0.25mm;
      margin: 0;
      text-transform: uppercase;
    }

    .back-subtitle {
      font-family: 'Alegreya', serif;
      font-size: 8.0pt;
      font-style: italic;
      color: #735414;
      margin: 0.2mm 0 0 0;
    }

    /* Grid auf Rückseite */
    .back-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr 1fr;
      gap: 2.2mm;
      flex: 1;
      z-index: 2;
    }

    .back-panel {
      background: rgba(255, 255, 255, 0.88);
      border: 0.35mm solid #5c4736;
      border-radius: 1.0mm;
      padding: 1.6mm 2.4mm;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }

    .panel-header {
      font-family: 'Cinzel', serif;
      font-size: 7.5pt;
      font-weight: 700;
      color: #1a140e;
      border-bottom: 0.25mm solid #c9bca6;
      padding-bottom: 0.4mm;
      margin-bottom: 1.2mm;
      display: flex;
      justify-content: space-between;
    }

    .panel-content {
      font-size: 8.0pt;
      line-height: 1.28;
      color: #2b1f14;
      text-align: left;
    }

    .panel-content p {
      margin: 0 0 1.2mm 0;
    }

    .panel-content p:last-child {
      margin: 0;
    }

    .back-cheat-list {
      margin: 0;
      padding-left: 3.5mm;
      text-align: left;
    }

    .back-cheat-list li {
      margin-bottom: 1.6mm;
    }

    .back-cheat-list li:last-child {
      margin-bottom: 0;
    }

    .gear-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.4pt;
    }

    .gear-table th {
      background: #f4ecdf;
      padding: 0.8mm 1.2mm;
      text-align: left;
      border-bottom: 0.25mm solid #c9bca6;
      font-weight: 700;
    }

    .gear-table td {
      padding: 0.8mm 1.2mm;
      border-bottom: 0.2mm solid #e8dfd2;
      text-align: left;
    }

    .gear-table tr:last-child td {
      border-bottom: none;
    }
  </style>
</head>
<body>

  <!-- Screen Toolbar -->
  <div class="toolbar no-print">
    <div><strong>RV_Quest · 4 Helden-Tableaus</strong> (A5 Querformat · Gutter-Fold Bögen)</div>
    <div class="page-nav">
      <a class="nav-link" href="#hero-1">1. Berserker</a>
      <a class="nav-link" href="#hero-2">2. Kriegstänzerin</a>
      <a class="nav-link" href="#hero-3">3. Goblin</a>
      <a class="nav-link" href="#hero-4">4. Magiegelehrte</a>
    </div>
    <button class="print-btn" onclick="window.print()">🖨️ Alle 4 Bögen Drucken (A4)</button>
  </div>

  ${heroes.map((hero, index) => {
    // Generate HP boxes
    const hpBoxes = [];
    const threshold = Math.ceil(hero.hp / 2);
    for (let i = 1; i <= hero.hp; i++) {
      const isBloodied = i <= threshold;
      hpBoxes.push(`<div class="check-box ${isBloodied ? 'bloodied' : ''}">${i}</div>`);
    }

    // Fatigue track if applicable
    let fatigueHtml = '';
    if (hero.fatigueMax) {
      const fBoxes = [];
      for (let i = 1; i <= hero.fatigueMax; i++) {
        const isAlert = i >= 3;
        fBoxes.push(`<div class="check-box ${isAlert ? 'fatigue-alert' : ''}">${i}</div>`);
      }
      fatigueHtml = `
        <div class="track-container" style="flex:0.8;">
          <div class="track-header">
            <span>Erschöpfung / Zauber</span>
            <span style="color:#7b241c;">(Ab 3: Nachteil)</span>
          </div>
          <div class="track-grid">
            ${fBoxes.join('')}
          </div>
        </div>
      `;
    }

    return `
  <!-- ========================================================= -->
  <!-- BOGEN ${index + 1}: ${hero.name.toUpperCase()} (A4 GUTTER-FOLD) -->
  <!-- ========================================================= -->
  <div class="page" id="hero-${index + 1}">
    <!-- SVG Schnitt- und Falzmarken AUSSCHLIESSLICH AN DEN RÄNDERN DES BOGENS -->
    <svg class="crop-svg" viewBox="0 0 210 297" width="210mm" height="297mm">
      <!-- OBERE SCHNITTMARKEN (Außerhalb der Karte: Y = 0 bis 8mm) -->
      <line x1="7.5" y1="0.5" x2="7.5" y2="8.0" class="mark-cut" />
      <line x1="202.5" y1="0.5" x2="202.5" y2="8.0" class="mark-cut" />

      <!-- HORIZONTALE SCHNITTMARKEN OBEN (Außerhalb der Karte: X = 0 bis 6mm und 204 bis 210mm) -->
      <line x1="0.5" y1="10.5" x2="6.0" y2="10.5" class="mark-cut" />
      <line x1="204.0" y1="10.5" x2="209.5" y2="10.5" class="mark-cut" />

      <!-- ZENTRALE FALZMARKEN LINKS & RECHTS AM WEISSEN BOGENRAND (Y = 148.5mm) -->
      <line x1="0.5" y1="148.5" x2="6.0" y2="148.5" class="mark-fold" />
      <line x1="204.0" y1="148.5" x2="209.5" y2="148.5" class="mark-fold" />

      <!-- HORIZONTALE SCHNITTMARKEN UNTEN (Außerhalb der Karte: X = 0 bis 6mm und 204 bis 210mm) -->
      <line x1="0.5" y1="286.5" x2="6.0" y2="286.5" class="mark-cut" />
      <line x1="204.0" y1="286.5" x2="209.5" y2="286.5" class="mark-cut" />

      <!-- UNTERE SCHNITTMARKEN (Außerhalb der Karte: Y = 289 bis 296.5mm) -->
      <line x1="7.5" y1="289.0" x2="7.5" y2="296.5" class="mark-cut" />
      <line x1="202.5" y1="289.0" x2="202.5" y2="296.5" class="mark-cut" />
    </svg>

    <div class="hero-unit">
      <!-- 1. VORDERSEITE (FRONT FACE - SPIELTABLEAU) -->
      <div class="hero-face front-face">
        <div class="card-border-frame"></div>
        <div class="card-border-inner"></div>

        <!-- Linke Spalte (Artwork & Flavour) -->
        <div class="col-left">
          <div class="hero-art-container">
            <img class="hero-art" src="${hero.artFile}" alt="${hero.name}">
            <div class="art-vignette"></div>
          </div>
          <div class="hero-lore-box">
            ${hero.quotes.map(q => `<p class="hero-lore-text">${q}</p>`).join('\n            ')}
          </div>
        </div>

        <!-- Rechte Spalte (Taktische Werte & Fähigkeiten) -->
        <div class="col-right">
          <!-- Header mit Klassenbezeichnung & Name-Feld mit Zeile -->
          <div class="hero-header">
            <h1 class="hero-title">${hero.name}</h1>
            <p class="hero-subtitle">${hero.title}</p>
            <div class="hero-name-row">
              <span class="hero-name-label">Name:</span>
              <div class="hero-name-line"></div>
            </div>
          </div>

          <!-- 5 Attribute -->
          <div class="attribute-ribbon">
            <div class="attr-box ${hero.attributes.KRA >= 3 ? 'favored' : ''}">
              <span class="attr-label">Kraft</span>
              <span class="attr-val">${hero.attributes.KRA}</span>
            </div>
            <div class="attr-box ${hero.attributes.GES >= 3 ? 'favored' : ''}">
              <span class="attr-label">Geschick</span>
              <span class="attr-val">${hero.attributes.GES}</span>
            </div>
            <div class="attr-box ${hero.attributes.ZÄH >= 3 ? 'favored' : ''}">
              <span class="attr-label">Zähigkeit</span>
              <span class="attr-val">${hero.attributes.ZÄH}</span>
            </div>
            <div class="attr-box ${hero.attributes.VER >= 3 ? 'favored' : ''}">
              <span class="attr-label">Verstand</span>
              <span class="attr-val">${hero.attributes.VER}</span>
            </div>
            <div class="attr-box ${hero.attributes.LIS >= 3 ? 'favored' : ''}">
              <span class="attr-label">List</span>
              <span class="attr-val">${hero.attributes.LIS}</span>
            </div>
          </div>

          <!-- Wund- und Ressourcen-Leiste -->
          <div class="track-row">
            <div class="track-container">
              <div class="track-header">
                <span>Lebenspunkte (LP)</span>
                <span style="color:#8c1d18;">(Rot = Blutend / Rage)</span>
              </div>
              <div class="track-grid">
                ${hpBoxes.join('')}
              </div>
            </div>
            ${fatigueHtml}
          </div>

          <!-- Kampf-Grundwerte: Verteidigung(VT), Bewegung, Initiative -->
          <div class="stat-bar">
            <div class="stat-pill">
              <span>VERTEIDIGUNG (VT)</span>
              <strong>${hero.vt}</strong>
            </div>
            <div class="stat-pill">
              <span>BEWEGUNG</span>
              <strong>${hero.bw} Felder</strong>
            </div>
            <div class="stat-pill">
              <span>INITIATIVE</span>
              <strong>1d6 + ${hero.attributes.GES}</strong>
            </div>
          </div>

          <!-- Signatur-Fähigkeiten -->
          <div class="hero-skills-box">
            <div class="hero-section-title">Signatur-Talente &amp; Meisterschaften</div>
            ${hero.passives.map(p => `
              <div class="hero-skill-row">
                <span class="skill-type">• ${p.name} (${p.type}):</span> ${p.text}
              </div>
            `).join('')}
          </div>

          <!-- Startausrüstung Schnellübersicht -->
          <div class="hero-footer">
            ${hero.startingGear.map(g => `
              <div class="gear-slot-chip">
                <strong>◈ ${g.name}</strong>
                <span>${g.stat}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- 2. RÜCKSEITE (BACK FACE - LORE, SETUP & SCHNELLREFERENZ) -->
      <div class="hero-face back-face">
        <div class="card-border-frame"></div>
        <div class="card-border-inner"></div>

        <div class="back-header">
          <div>
            <h2 class="back-title">${hero.name} — Vorbereitung &amp; Kampagnen-Leitfaden</h2>
            <p class="back-subtitle">◈ Charakterübersicht, Startkarten &amp; Taktische Schnellreferenz</p>
          </div>
        </div>

        <div class="back-grid">
          <!-- Oben Links: Hintergrund & Motivation -->
          <div class="back-panel">
            <div class="panel-header">
              <span>📜 Hintergrund &amp; Motivation</span>
              <span>Chroniken</span>
            </div>
            <div class="panel-content">
              <p>${hero.lore}</p>
            </div>
          </div>

          <!-- Oben Rechts: Taktischer Kampfführer -->
          <div class="back-panel">
            <div class="panel-header">
              <span>⚔️ Taktischer Kampfführer</span>
              <span>Taktik</span>
            </div>
            <div class="panel-content">
              <ul class="back-cheat-list">
                ${hero.tactics.map(t => `<li>${t}</li>`).join('')}
              </ul>
            </div>
          </div>

          <!-- Unten Links: Startausrüstung -->
          <div class="back-panel">
            <div class="panel-header">
              <span>🎒 Startausrüstung (3 feste Handkarten)</span>
              <span>Deck-Symbol ◈</span>
            </div>
            <table class="gear-table">
              <thead>
                <tr>
                  <th>Gegenstand</th>
                  <th>Typ</th>
                  <th>Regelwert</th>
                </tr>
              </thead>
              <tbody>
                ${hero.startingGear.map(g => `
                  <tr>
                    <td><strong>◈ ${g.name}</strong></td>
                    <td>${g.type}</td>
                    <td>${g.stat}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Unten Rechts: Standard-Aktionen im Heldeneinsatz -->
          <div class="back-panel">
            <div class="panel-header">
              <span>📋 Standard-Aktionen im Heldeneinsatz</span>
              <span>1 Zug = Bewegen + 1 Aktion</span>
            </div>
            <div class="panel-content">
              <ul class="back-cheat-list">
                <li><strong>Angreifen:</strong> 1d6 + KRA (Nahkampf) oder 1d6 + GES (Fernkampf) gegen VT.</li>
                <li><strong>Durchsuchen:</strong> Untersuche aktuellen Raum/Kachel auf Schätze, Glyphen oder Fallen.</li>
                <li><strong>Interagieren:</strong> Truhe öffnen, Hebel umlegen, Tür eintreten oder Gefährten beleben.</li>
                <li><strong>Niederschlag (0 LP):</strong> ${hero.downedRule}</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
    `;
  }).join('')}

</body>
</html>`;

  const outputPath = path.join(__dirname, '../printables/hero_cards_a5_gutterfold.html');
  fs.writeFileSync(outputPath, html, 'utf8');
  console.log(`Generated: ${outputPath}`);
}

generateHtml();
