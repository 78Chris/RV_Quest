/**
 * build_full_adventure_book.js
 * Erzeugt das vollständige Kampagnen-Abenteuerbuch für ALLE 5 Szenarien von RV_Quest:
 * - 1x Front-Cover (Gesamt-Kampagnenpanorama im Cinematic Option 2 Look)
 * - 1x Kampagnen-Einführung (ohne Legende, spoilerfrei, ohne Standee-Holztext)
 * - 5x Szenarien mit je:
 *     1x Szenario-Titelblatt (Cinematic Option 2 Look)
 *     4x Einzelräume (Duplex: Textseite links + maßgeschneiderte Map rechts)
 *     1x Szenario-Abschlussseite (Sieg & Lore, Gruppenkasse, Schattenbazar-Markteröffnung)
 * - 1x Epilog- & Kampagnen-Abrechnungsbogen (Optionaler Heldenruhm & Ausrüstungs-Transfer)
 * 
 * Verwendet alle verbindlichen Designentscheidungen:
 * - A4 Duplex mit Schnittkante bei 210 mm (nur dezente gestrichelte Linie, KEINE überlappenden Textboxen)
 * - Echtes 30 mm Raster (4x4 = 120x120 mm, 6x4 = 180x120 mm, 6x6 = 180x180 mm)
 * - Zentrierte Inhalte mit gleichmäßigen Rändern oben/unten
 * - Null Text auf den Maps (nur diskrete Koordinaten & Standee-Türsockel)
 * - Taktisches Farb-Tracing (Rot = Unpassierbar, Gelb = Schwieriges Gelände 2 BP, Blau = Wasser 2 BP)
 * - 100% blickdichte Chroma-Props (38 Requisiten im Katalog)
 * - Explizite SG-Angaben bei allen Proben (moderate SG 4 für Feuerstein etc.)
 * - Schreckensworg-Alpha mit vollständigen Werten und Regeln direkt im Raum
 * - Feuerschalen: Entzünden mit Fackel/Feuerzauber automatisch, oder Feuerstein/Zunder GES SG 4, oder 1 LP opfern.
 *   Jede brennende Feuerschale (Brennend-Token) senkt Boss-Rüstung um 1!
 * - Starträume enthalten direkte Gefahren/Monster-Patrouillen statt Leere.
 * - Alchemietisch steht auf trockener Plattform; Labortruhe für Ausrüstung verankert.
 * - Gemeinsame Gruppenkasse (Team Purse) für alles Gold.
 * - Ereigniskarten-Trigger: Neben Raum-Triggern auch bei Lärm (Tür/Truhe Aufbrechen um 2+ verfehlt) und kurzer Rast.
 */

const fs = require('fs');
const path = require('path');
const {
  getGameBookCSS,
  renderCinematicCoverPage,
  renderScenarioTextPage,
  renderScenarioMapPage,
  renderScenarioFoldOutPage
} = require('./generate_gamebook');

const furnitureMap = JSON.parse(fs.readFileSync(path.join(__dirname, 'furniture_map.json'), 'utf8'));
const PRINTABLES_DIR = path.join(__dirname, '..', 'printables');

// Kacheln
const TILES = {
  crypt: 'Top-down_2D_orthographic_tabletop_RPG_battlemap_of_an_ancient_bfb9284e-c586-4112-ac31-a05ff43aad86_2.png',
  sewer: 'Top-down_2D_orthographic_tabletop_RPG_battlemap_of_an_undergr_e3d6653f-9ee1-4ded-b39a-7bf698d92fbe_3.png',
  swamp: 'Top-down_2D_orthographic_tabletop_RPG_battlemap_of_a_dark_mis_3a687580-f38e-4aa1-ac58-440539257bc1_3.png',
  citadel: 'Top-down_2D_orthographic_tabletop_RPG_battlemap_of_a_fortifie_0d03c6dc-2293-4eb8-8b37-1fb608c9f9f6_3.png',
  frozen: 'Top-down_2D_orthographic_tabletop_RPG_battlemap_of_a_frozen_n_86698638-a0ba-40d3-9fbf-5662ae17e6b1_3.png'
};

// SVG-Helfer für diskrete Koordinaten und Raster
// Horizontale Achse (X, Spalten von links nach rechts): Buchstaben A bis F (bzw. A bis D bei 4x4)
// Vertikale Achse (Y, Zeilen von oben nach unten): Zahlen 1 bis 12 (1 bis 6 auf oberer Hauptkarte, 7 bis 12 auf unterem Ausklapp-Flügel)
function makeSvgOverlay(cols, rows, tracings, doorNorth, doorSouth, extraInnerWalls, startRowNum = 1, showColLetters = true) {
  const vbW = cols * 100;
  const vbH = rows * 100;
  const COL_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  // Rasterlinien
  let linesHtml = '';
  for (let c = 1; c < cols; c++) {
    linesHtml += `<line x1="${c * 100}" y1="0" x2="${c * 100}" y2="${vbH}" stroke="#f1d08a" stroke-width="1.2" opacity="0.45" stroke-dasharray="8,6" />\n`;
  }
  for (let r = 1; r < rows; r++) {
    linesHtml += `<line x1="0" y1="${r * 100}" x2="${vbW}" y2="${r * 100}" stroke="#f1d08a" stroke-width="1.2" opacity="0.45" stroke-dasharray="8,6" />\n`;
  }

  // Koordinaten:
  let coordsHtml = '';
  // X-Achse (oben): Spalten-Buchstaben A bis F (nur wenn showColLetters true)
  if (showColLetters) {
    for (let c = 0; c < cols; c++) {
      const colLetter = COL_LETTERS[c] || String.fromCharCode(65 + c);
      coordsHtml += `<text x="${c * 100 + 50}" y="14" fill="#d4af37" font-size="12" font-weight="bold" text-anchor="middle" opacity="0.65">${colLetter}</text>\n`;
    }
  }
  // Y-Achse (links): Zeilen-Zahlen (z. B. 1 bis 6 auf oberer Hauptkarte, 7 bis 12 auf unterem Flügel)
  for (let r = 0; r < rows; r++) {
    const rowNum = startRowNum + r;
    coordsHtml += `<text x="12" y="${r * 100 + 55}" fill="#d4af37" font-size="12" font-weight="bold" text-anchor="middle" opacity="0.65">${rowNum}</text>\n`;
  }

  // Türen / Slots
  let doorHtml = '';
  if (doorNorth) {
    const midX = Math.round(vbW / 2);
    doorHtml += `<rect x="${midX - 50}" y="2" width="100" height="14" fill="#654321" stroke="#eab308" stroke-width="2.5" rx="3" filter="url(#shadowFilter)"/><circle cx="${midX}" cy="9" r="4" fill="#eab308"/>\n`;
  }
  if (doorSouth) {
    const midX = Math.round(vbW / 2);
    doorHtml += `<rect x="${midX - 50}" y="${vbH - 14}" width="100" height="12" fill="#2d2218" stroke="#60a5fa" stroke-width="2" stroke-dasharray="4,3" rx="2"/>\n`;
  }

  return `
  <svg class="tactical-svg" viewBox="0 0 ${vbW} ${vbH}" width="100%" height="100%">
    <defs>
      <filter id="shadowFilter" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity="0.8"/></filter>
      <pattern id="waterHatch" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M 0 8 Q 4 4, 8 8 T 16 8" fill="none" stroke="#2563eb" stroke-width="2.5" /></pattern>
      <pattern id="amberHatch" width="12" height="12" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="12" stroke="#d97706" stroke-width="2.5" /></pattern>
    </defs>
    ${extraInnerWalls || ''}
    ${tracings || ''}
    ${linesHtml}
    ${doorHtml}
    ${coordsHtml}
  </svg>
  `;
}

// =========================================================================
// DATEN-DEFINITION FÜR ALLE 5 SZENARIEN
// =========================================================================

const scenariosData = [
  // -----------------------------------------------------------------------
  // SZENARIO 01: DIE VERFLUCHTE KRYPTA VON DUN-KARR
  // -----------------------------------------------------------------------
  {
    num: "01",
    roof: "Szenario 01",
    title: "Die verfluchte Krypta von Dun-Karr",
    subtitle: "Das Geheimnis der Grabhügel im frostigen Ödland",
    coverImg: "Dark_fantasy_cover_scene_ominous_entrance_to_an_ancient_stone_06435da4-c59e-4c14-acfe-e17d68bad290_0.png",
    tile: TILES.crypt,
    rooms: [
      {
        num: 1,
        title: "Raum 1 — Die verfallene Eingangshalle",
        flavor: "Feuchter Staub und modriger Stein umfangen euch, als ihr die steile Steintreppe in die Grabhügel hinabsteigt. Eure Fackeln werfen unruhige Schatten an die zerfurchten Wände. Aus den Wandnischen schält sich klappernd eine vorwitzige Grabwache hervor...",
        cols: 4, rows: 4,
        doorNorth: true, doorSouth: false,
        sections: [
          {
            title: "1. Startaufstellung & Vorhut-Wache",
            content: `<p>Die Helden betreten die Vorkammer auf der Südlinie:</p>
            <ul>
              <li><code>A1</code>: Nordland-Berserker | <code>B1</code>: Elfische Kriegstänzerin</li>
              <li><code>C1</code>: Goblin-Halsabschneider | <code>D1</code>: Kaiserliche Magiegelehrte</li>
              <li><strong>Lauernde Vorhut (Feld B3):</strong> 1× Skelettkrieger (LP 4, VT 5, KRA +1). Kann lautlos per Fernkampf oder vom Goblin überrumpelt werden, bevor er Alarm schlägt!</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Raumbegrenzung",
            content: `<ul>
              <li><strong style="color:#dc2626;">Rote Umrandung (Unpassierbar):</strong> Die massiven Mauern und der Torsturz können nicht betreten werden.</li>
              <li><strong style="color:#d97706;">Gelbe Umrandung (Schwieriges Gelände / Geröll auf D3):</strong> Trümmer und Schutt kosten <strong>2 Bewegungspunkte (2 BP)</strong> zum Betreten.</li>
              <li><strong style="color:#2563eb;">Blaue Umrandung (Wasser / Sickerbecken auf A3):</strong> Das seichte Becken kostet <strong>2 Bewegungspunkte (2 BP)</strong> beim Durchwaten.</li>
              <li><strong>Flammende Kohlebecken (A3 & D3):</strong> Spenden Fackellicht und markieren die Nischen.</li>
            </ul>`
          },
          {
            title: "3. Tor T1 zu Raum 2 (Feld B4 / C4)",
            content: `<p>Das schwere Eichentor wird durch einen physischen Tür-Standee markiert. Zum Öffnen muss ein Held auf einem Nachbarfeld eine Aktion aufwenden:</p>
            <ul>
              <li>🪓 <strong>Aufbrechen:</strong> Kraft-Probe <code>KRA (SG 5)</code>. Misslingt die Probe um 2+ (Wurf ≤ 3), scheppert das Holz laut $\rightarrow$ <strong>Sofort 1 Ereigniskarte ziehen!</strong></li>
              <li>🗝️ <strong>Dietrich:</strong> List-Probe <code>LIS (SG 5)</code>. Bei Erfolg springt der Riegel lautlos auf.</li>
              <li><strong>Sobald das Tor geöffnet wird:</strong> Blättere auf die nächste Doppelseite und decke <strong>Raum 2</strong> sowie die erste Begegnungskarte auf!</li>
            </ul>`
          }
        ],
        props: [
          { file: furnitureMap.brazier, left: '12.5%', top: '37.5%', width: '22%', height: '22%', zIndex: 8 },
          { file: furnitureMap.rubble, left: '87.5%', top: '37.5%', width: '23%', height: '23%', zIndex: 8 },
          { file: furnitureMap.bones, left: '12.5%', top: '62.5%', width: '21%', height: '19%', zIndex: 7 }
        ],
        extraInnerWalls: `
          <rect x="96" y="0" width="8" height="100" fill="#2d251f" stroke="#120e0b" stroke-width="2.5" filter="url(#shadowFilter)"/>
          <rect x="296" y="0" width="8" height="100" fill="#2d251f" stroke="#120e0b" stroke-width="2.5" filter="url(#shadowFilter)"/>
        `,
        tracings: `
          <rect x="303" y="103" width="94" height="94" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="303" y="103" width="94" height="94" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="3" y="103" width="94" height="94" fill="url(#waterHatch)" opacity="0.45" />
          <rect x="3" y="103" width="94" height="94" fill="#2563eb" fill-opacity="0.22" stroke="#2563eb" stroke-width="4" />
          <rect x="3" y="303" width="394" height="94" fill="#3b82f6" fill-opacity="0.12" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="4,4"/>
        `
      },
      {
        num: 2,
        title: "Raum 2 — Die Vorkammer der Krypta",
        flavor: "Mit einem lauten Ächzen weicht die Pforte. Gestank von faulem Moder schlägt euch entgegen. Im Schein der Fackeln spiegelt sich Wasser auf glitschigen Steinquadern. Im Dunkeln hört ihr das Klappern von Knochen und Knurren...",
        cols: 6, rows: 4,
        doorNorth: true, doorSouth: true,
        tile: TILES.sewer,
        sections: [
          {
            title: "1. Begegnungs-Deck & Gegneraufstellung",
            content: `<p>Beim Öffnen des Tors wird <strong>1 Karte vom Begegnungsdeck</strong> gezogen:</p>
            <ul>
              <li><strong>Vordere Zone [V]:</strong> Nahkämpfer erscheinen auf den Feldern <code>B3</code> und <code>E3</code>.</li>
              <li><strong>Hintere Zone [H]:</strong> Fernkämpfer und Magier lauern auf den Feldern <code>C4</code> und <code>D4</code>.</li>
              <li><em>Platzierungsregel:</em> Ist ein Feld belegt, weicht das Monster auf das nächste freie Feld derselben Zone aus.</li>
              <li><strong>Initiative:</strong> Alle Helden würfeln <code>1d6 + GES</code>, Monster nach Kartenwert.</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände, Spinnweben & Gewässer",
            content: `<ul>
              <li><strong style="color:#2563eb;">Kanalwasser (Blau umrandet, C2–D2 & C3–D3):</strong> Knietiefes Wasserbecken! Durchqueren kostet <strong>2 Bewegungspunkte (2 BP) / Feld</strong>.</li>
              <li><strong style="color:#d97706;">Spinnennetz-Verstrickung (Gelb umrandet auf F4):</strong> Klebrige Kokons kosten <strong>2 Bewegungspunkte (2 BP)</strong> zum Betreten. Wer hier seinen Zug beendet, muss eine Geschick-Probe <code>GES (SG 5)</code> bestehen, um nicht festzusitzen.</li>
              <li><strong style="color:#dc2626;">Säulen (Rot umrandet, B2 & E2):</strong> Massive Pfeiler, unpassierbar. Gewähren volle Deckung gegen Fernkampfangriffe.</li>
            </ul>`
          },
          {
            title: "3. Schatztruhe & Weiterweg (Tor T2 zu Raum 3)",
            content: `<ul>
              <li><strong>Alte Eichentruhe (Feld F2):</strong> Schloss knacken mit List-Probe <code>LIS (SG 5)</code> ODER Aufhebeln via Kraft-Probe <code>KRA (SG 6)</code>: <strong>1 Ausrüstungskarte</strong> ziehen! (Lärm-Regel: Fehlschlag um 2+ zieht 1 Ereigniskarte).</li>
              <li><strong>Tor T2 zu Raum 3 (Nordwand, C4 / D4):</strong> Führt tiefer in das Säulengewölbe. Verdecktes Tür-Token aufstellen: Aufbrechen erfordert <code>KRA (SG 6)</code>, Dietrich erfordert <code>LIS (SG 6)</code>.</li>
            </ul>`
          }
        ],
        props: [
          { file: furnitureMap.column, left: '25%', top: '62.5%', width: '17%', height: '24%', zIndex: 9 },
          { file: furnitureMap.column, left: '75%', top: '62.5%', width: '17%', height: '24%', zIndex: 9 },
          { file: furnitureMap.chest, left: '91.6%', top: '62.5%', width: '16%', height: '18%', zIndex: 8 },
          { file: furnitureMap.soul_cage, left: '8.3%', top: '12.5%', width: '15%', height: '20%', zIndex: 8 },
          { file: furnitureMap.spider_web, left: '91.6%', top: '12.5%', width: '16%', height: '20%', zIndex: 8 }
        ],
        extraInnerWalls: `
          <rect x="196" y="300" width="8" height="100" fill="#2d251f" stroke="#120e0b" stroke-width="2.5" filter="url(#shadowFilter)"/>
          <rect x="396" y="300" width="8" height="100" fill="#2d251f" stroke="#120e0b" stroke-width="2.5" filter="url(#shadowFilter)"/>
        `,
        tracings: `
          <rect x="204" y="104" width="192" height="192" fill="#2563eb" fill-opacity="0.25" stroke="#2563eb" stroke-width="4.5" />
          <rect x="204" y="104" width="192" height="192" fill="url(#waterHatch)" opacity="0.45" />
          <rect x="504" y="4" width="92" height="92" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="504" y="4" width="92" height="92" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="105" y="205" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="405" y="205" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 3,
        title: "Raum 3 — Das finstere Säulengewölbe",
        flavor: "Ein Schauer fährt euch durch die Glieder. Hohe steinerne Gewölbebögen verlieren sich in der Dunkelheit. Massive Pfeiler tragen die Last der Grabhügel, und der Boden ist von Knochen zerschlagener Plünderer und Schutt übersät. Am Nordende ragt die gewaltige, runenversiegelte Pforte zur Grabkammer des Fürsten empor...",
        cols: 6, rows: 6,
        doorNorth: true, doorSouth: true,
        tile: TILES.crypt,
        sections: [
          {
            title: "1. Begegnungs-Deck, Elitewache & Torschlüssel",
            content: `<p>Beim Betreten des Raums wird die nächste Herausforderung aktiv:</p>
            <ul>
              <li><strong>Begegnungskarte ziehen:</strong> Ziehe 1 Karte vom Begegnungsdeck! Monster der Zone <code>[V]</code> auf <code>B4, E4</code>; Fernkämpfer <code>[H]</code> auf <code>C5, D5</code> platzieren.</li>
              <li><strong>Elitewache durchsuchen:</strong> Wurde die stärkste Wache des Raumes besiegt, kann ein Held das Feld mit 1 Aktion durchsuchen: Probe <code>LIS (SG 6)</code> $\rightarrow$ Findet den <strong>Alten Gruftschlüssel</strong>!</li>
              <li><strong>Rasten zwischen Räumen:</strong> Wollen die Helden hier kurz verschnaufen (1 LP heilen), muss sofort <strong>1 Karte vom Ereignisdeck</strong> gezogen werden.</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Schuttfelder",
            content: `<ul>
              <li><strong style="color:#d97706;">Knochenfeld & Schutt (Gelb umrandet auf C3–D3 & C2–D2):</strong> Knietiefer Schutt und splitternde Knochen kosten <strong>2 Bewegungspunkte (2 BP) / Feld</strong>.</li>
              <li><strong style="color:#dc2626;">2× Massive Steinsäulen (Rot umrandet, B3 & E3):</strong> Unpassierbar. Blockieren Sichtlinien und bieten volle Deckung vor feindlichen Schützen.</li>
              <li><strong>Gefallene Säulenfragmente (F3):</strong> Schweres Hindernis, kann als halbe Deckung (+1 VT gegen Fernkampf) genutzt werden.</li>
            </ul>`
          },
          {
            title: "3. Das versiegelte Boss-Tor T3 (zu Raum 4)",
            content: `<p>Die massive, runenbeschlagene Eisentür an der Nordwand (<code>C6 / D6</code>) ist magisch und mechanisch verriegelt. Zum Öffnen muss ein Held eine komplexe Probe bestehen:</p>
            <ul>
              <li>🗝️ <strong>Gruftschlüssel:</strong> Wurde der Schlüssel bei der Elitewache gefunden, öffnet sich das Tor automatisch ohne Probe!</li>
              <li>🗝️ <strong>Dietrich:</strong> List-Probe <code>LIS (SG 8)</code> des Goblins.</li>
              <li>✨ <strong>Runenbannung:</strong> Verstand-Probe <code>VER (SG 8)</code> der Akademie-Magierin.</li>
            </ul>`
          }
        ],
        props: [
          { file: furnitureMap.column, left: '25%', top: '58.3%', width: '17%', height: '24%', zIndex: 9 },
          { file: furnitureMap.column, left: '75%', top: '58.3%', width: '17%', height: '24%', zIndex: 9 },
          { file: furnitureMap.fallen_column, left: '91.6%', top: '58.3%', width: '22%', height: '22%', zIndex: 8 },
          { file: furnitureMap.bones, left: '41.6%', top: '58.3%', width: '22%', height: '18%', zIndex: 7 },
          { file: furnitureMap.bones, left: '58.3%', top: '41.6%', width: '22%', height: '18%', zIndex: 7 }
        ],
        extraInnerWalls: `
          <rect x="196" y="500" width="8" height="100" fill="#2d251f" stroke="#120e0b" stroke-width="2.5" filter="url(#shadowFilter)"/>
          <rect x="396" y="500" width="8" height="100" fill="#2d251f" stroke="#120e0b" stroke-width="2.5" filter="url(#shadowFilter)"/>
        `,
        tracings: `
          <rect x="204" y="204" width="192" height="192" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="204" y="204" width="192" height="192" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="105" y="305" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="405" y="305" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 4,
        title: "Raum 4 — Das Grabmal des Hügelfürsten",
        flavor: "Ein erstickender Hauch uralter Verwesung schlägt euch entgegen. Im Zentrum der Halle ragt ein massiver Steinsarkophag auf. Als ihr die Schwelle überschreitet, berstet die Grabplatte mit ohrenbetäubendem Krachen entzwei: Der Grabunhold Dun-Karr erhebt sich mit glimmenden Augen und einer schweren Knochenkeule!",
        cols: 6, rows: 6,
        doorNorth: false, doorSouth: true,
        tile: TILES.crypt,
        sections: [
          {
            title: "1. Boss-Begegnung: Grabunhold Dun-Karr (Großes Monster)",
            content: `<div class="stat-block">
              <div class="stat-title"><span>👑 Grabunhold Dun-Karr (Boss ★★★)</span><span>Pos: C5–D5</span></div>
              <div class="stat-badges">LP: 12 | VT: 7 | RÜSTUNG: 1 | BEW: 3 | INI: 3</div>
              <p style="margin: 0; font-size: 8pt; line-height: 1.3;">
                <strong>Knochenkeule:</strong> Nahkampf 3 Schaden. Volltreffer schleudert den Helden 1 Feld zurück.<br>
                <strong>Großes Monster (1×2 Felder):</strong> Belegt zwei Felder gleichzeitig; jeder angrenzende Held gilt als im Nahkampf.
              </p>
            </div>`
          },
          {
            title: "2. Taktisches Gelände, Spikes & Säulen",
            content: `<ul>
              <li><strong style="color:#dc2626;">Steinsarkophag (Rot umrandet, C6/D6):</strong> Massiver Granitblock, unpassierbar.</li>
              <li><strong style="color:#dc2626;">Spike-Falle (Rot umrandet auf C3):</strong> Wer das Feld betritt, erleidet sofort 2 Direktschaden (ignoriert Rüstung!).</li>
              <li><strong style="color:#dc2626;">2× Massive Säulen (Rot umrandet, B3 & E3):</strong> Bieten Deckung vor Keulenschlägen.</li>
            </ul>`
          },
          {
            title: "3. Missionssieg & Grabbeute",
            content: `<ul>
              <li><strong>Siegbedingung:</strong> Zerschmettert den Grabunhold! Sobald er fällt, zerfallen verbliebene Skelette zu Staub.</li>
              <li><strong>Grabbeute:</strong> Der Sarkophag enthält <strong>15 Gold für die Gruppenkasse</strong> und 1 uralte Schriftrolle.</li>
              <li>👉 <em>Blättert um zur Szenario-Abschlussseite!</em></li>
            </ul>`
          }
        ],
        props: [
          { file: furnitureMap.sarcophagus_closed, left: '50%', top: '8.3%', width: '34%', height: '20%', zIndex: 9 },
          { file: furnitureMap.spiked_pit, left: '41.6%', top: '58.3%', width: '16%', height: '16%', zIndex: 8 },
          { file: furnitureMap.column, left: '8.3%', top: '58.3%', width: '17%', height: '22%', zIndex: 8 },
          { file: furnitureMap.column, left: '91.6%', top: '58.3%', width: '17%', height: '22%', zIndex: 8 }
        ],
        tracings: `
          <rect x="204" y="4" width="192" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="204" y="304" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="4,4" />
          <rect x="4" y="304" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="504" y="304" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      }
    ],
    victory: {
      title: "Der Schrecken von Dun-Karr ist gebrochen",
      lore: `„Der gewaltige Schädel des Grabunholds zersplittert unter eurem finalen Hieb. Schwefeliger Rauch quillt aus den leeren Augenhöhlen, als die unheilige Magie den Koloss verlässt. 
      Eure Fackeln erhellen den Grund des Sarkophags: Neben Gold und Juwelen findet ihr ein versiegeltes Pergament mit dem Siegel des Schattenkults. 
      Die Schriftzeichen weisen nach Süden – in die fauligen Ausläufer des Nebelmoors, wo der Kult alte Grabstätten plündert...“`,
      gold: "10 Goldstücke (fließen direkt in die gemeinsame Gruppenkasse)",
      market: "Der Schattenbazar öffnet seine Tore! Deckt 4 Karten vom Ausrüstungsdeck auf. Die Helden dürfen nun gemeinsam einkaufen, verkaufen und Ausrüstung tauschen.",
      next: "Nach einer Rast am Lagerfeuer beginnt Szenario 02: Hinterhalt im Nebelmoor."
    }
  },

  // -----------------------------------------------------------------------
  // SZENARIO 02: HINTERHALT IM NEBELMOOR
  // -----------------------------------------------------------------------
  {
    num: "02",
    roof: "Szenario 02",
    title: "Hinterhalt im Nebelmoor",
    subtitle: "Flucht durch das modrige Grenzland von Valdor",
    coverImg: "Dark_fantasy_cover_art_misty_swamp_moor_at_twilight_thick_gre_8f678217-c271-4a28-a891-bef3b4a99af1_1.png",
    tile: TILES.swamp,
    rooms: [
      {
        num: 1,
        title: "Zone 1 — Der morastige Waldrand",
        flavor: "Dichter, modriger Bodennebel kriecht über das Moor. Der feuchte Grund schmatzt unter euren Stiefeln. Aus dem Schilfdickicht leuchten zwei gelbe Augenpaare auf: Moor-Späher lauern bereits an der Engstelle...",
        cols: 4, rows: 4,
        doorNorth: true, doorSouth: false,
        sections: [
          {
            title: "1. Startaufstellung & Vorhut-Worge",
            content: `<p>Die Helden betreten das Nebelmoor am südlichen Waldrand:</p>
            <ul>
              <li><strong>Startzone:</strong> Helden starten auf <code>A1 bis D1</code>.</li>
              <li><strong>Lauernde Vorhut (Feld B3 & C3):</strong> 1× Ödland-Worg (LP 5, VT 6, Biss 2 Schaden). Stürmt sofort auf den nächsten Helden zu!</li>
              <li><strong>Dichter Nebel (Sichtbegrenzung):</strong> Fernkampf und Zauber haben eine maximale Sichtweite von <strong>4 Feldern</strong>!</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Morast",
            content: `<ul>
              <li><strong style="color:#2563eb;">Morastiges Schlammwasser (Blau auf B2 & C2):</strong> Knietiefer Schlamm! Kostet <strong>2 Bewegungspunkte (2 BP)</strong>. <em>Goblin-Vorteil:</em> Darf 1 Morastfeld pro Zug ohne Zusatzkosten überqueren!</li>
              <li><strong style="color:#d97706;">Dornengestrüpp (Gelb auf D3):</strong> Verfilzte Wurzeln kosten <strong>2 BP</strong>.</li>
              <li><strong style="color:#dc2626;">Knorrige Weidenstämme (Rot auf A3):</strong> Blockieren Bewegung und Sichtlinie.</li>
            </ul>`
          },
          {
            title: "3. Pfad-Übergang zu Zone 2 (Schilfdurchgang B4 / C4)",
            content: `<p>Ein schmaler Trampelpfad führt tiefer in den Morast. Zum Passieren muss ein Held eine Orientierungsprobe bestehen:</p>
            <ul>
              <li>🧭 <strong>Pfadspuren lesen:</strong> Verstand-Probe <code>VER (SG 5)</code> oder Wahrnehmung <code>LIS (SG 5)</code>.</li>
              <li><strong>Lärm-Regel:</strong> Misslingt die Probe um 2+, scheucht die Gruppe Sumpfvögel auf $\rightarrow$ <strong>1 Ereigniskarte ziehen!</strong></li>
              <li><strong>Sobald passiert:</strong> Zone 2 öffnen und 1 Begegnungskarte ziehen!</li>
            </ul>`
          }
        ],
        props: [
          { file: furnitureMap.campfire, left: '87.5%', top: '62.5%', width: '22%', height: '22%', zIndex: 8 },
          { file: furnitureMap.bones, left: '12.5%', top: '37.5%', width: '20%', height: '18%', zIndex: 7 }
        ],
        tracings: `
          <rect x="104" y="204" width="192" height="92" fill="#2563eb" fill-opacity="0.25" stroke="#2563eb" stroke-width="4.5" />
          <rect x="104" y="204" width="192" height="92" fill="url(#waterHatch)" opacity="0.45" />
          <rect x="304" y="104" width="92" height="92" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="304" y="104" width="92" height="92" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="4" y="104" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 2,
        title: "Zone 2 — Die versunkene Ruine",
        flavor: "Aus dem Moorwasser ragen uralte, moosbewachsene Steinquader eines verfallenen kaiserlichen Wachturms. Zwischen den Steinen lauern rote Augen: Ghule und Worge schlagen aus dem Hinterhalt zu!",
        cols: 6, rows: 4,
        doorNorth: true, doorSouth: true,
        sections: [
          {
            title: "1. Begegnungs-Deck & Hinterhalt",
            content: `<p>Ziehe sofort <strong>1 Karte vom Begegnungsdeck</strong>:</p>
            <ul>
              <li><strong>Zone [V] (Front):</strong> Monster erscheinen auf <code>B3, E3</code>.</li>
              <li><strong>Zone [H] (Lauernd):</strong> Schützen/Flankierer auf <code>C4, D4</code>.</li>
              <li><strong>Sonderregel Leichenfraß:</strong> Besiegte Worge hinterlassen Kadaver. Steht ein Moor-Ghul am Rundenende darauf, heilt er <strong>2 LP</strong>!</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Sumpflöcher",
            content: `<ul>
              <li><strong style="color:#2563eb;">Tiefes Moorwasser (Blau auf C2–D2 & C3–D3):</strong> 2 BP pro Feld.</li>
              <li><strong style="color:#dc2626;">Ruinenmauern (Rot auf B2 & E2):</strong> Bieten Deckung vor Schützen aus dem Nebel.</li>
              <li><strong style="color:#d97706;">Spinnengestrüpp (Gelb auf A4):</strong> 2 BP zum Betreten.</li>
            </ul>`
          },
          {
            title: "3. Versunkene Reliktkiste & Weiterweg",
            content: `<ul>
              <li><strong>Versunkene Holzkiste (Feld F2):</strong> Mit <code>KRA (SG 5)</code> aus dem Schlamm ziehen und knacken mit <code>LIS (SG 5)</code>: <strong>1 Ausrüstungskarte</strong> ziehen!</li>
              <li><strong>Durchgang zu Zone 3 (C4/D4):</strong> Weidenverhau zur Knochenlichtung.</li>
            </ul>`
          }
        ],
        props: [
          { file: furnitureMap.fallen_column, left: '25%', top: '62.5%', width: '20%', height: '22%', zIndex: 9 },
          { file: furnitureMap.crates, left: '91.6%', top: '62.5%', width: '16%', height: '18%', zIndex: 8 },
          { file: furnitureMap.spider_web, left: '8.3%', top: '12.5%', width: '16%', height: '20%', zIndex: 8 }
        ],
        tracings: `
          <rect x="204" y="104" width="192" height="192" fill="#2563eb" fill-opacity="0.25" stroke="#2563eb" stroke-width="4.5" />
          <rect x="204" y="104" width="192" height="192" fill="url(#waterHatch)" opacity="0.45" />
          <rect x="105" y="205" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="405" y="205" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="4" y="4" width="92" height="92" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="4" y="4" width="92" height="92" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 3,
        title: "Zone 3 — Das Knochen-Dickicht",
        flavor: "Ein Labyrinth aus toten Weiden, schwarzem Morast und zersplitterten Tierknochen. Der beißende Geruch von Schwefel kriecht durch das Schilf. Überall liegen tückische Schlingen...",
        cols: 6, rows: 6,
        doorNorth: true, doorSouth: true,
        sections: [
          {
            title: "1. Begegnungs-Deck & Schwefeldunst",
            content: `<p>Ziehe 1 Karte vom Begegnungsdeck! Monster der Zone <code>[V]</code> auf <code>B4, E4</code>; Schützen <code>[H]</code> auf <code>C5, D5</code>.</p>
            <ul>
              <li><strong>Schwefelwolke:</strong> Am Rundenende erleiden alle Helden in Nebelfeldern 1 Erschöpfung, sofern sie keine Zähigkeitsprobe <code>ZÄH (SG 5)</code> bestehen.</li>
              <li><strong>Rasten:</strong> Wer hier kurz rastet (1 LP heilen), muss sofort <strong>1 Ereigniskarte</strong> ziehen!</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Tretfallen",
            content: `<ul>
              <li><strong style="color:#d97706;">Knochendickicht (Gelb auf C3–D3 & C2–D2):</strong> Knietiefe Knochen und Schilf kosten <strong>2 BP</strong>.</li>
              <li><strong style="color:#dc2626;">Moor-Schlingfalle (Rot auf B3):</strong> Wer das Feld betritt, erleidet 2 Direktschaden & wird festgesetzt. Entschärfen: <code>LIS (SG 6)</code>.</li>
            </ul>`
          },
          {
            title: "3. Weidenverhau zu Zone 4 (Boss-Zugang C6/D6)",
            content: `<p>Der dichte Weidenverhau muss mit gezielten Hieben niedergehackt werden: Erfordert <strong>1 Angriffsaktion</strong> oder <code>KRA (SG 6)</code>, um den Steg zur Alpha-Bestie zu betreten!</p>`
          }
        ],
        props: [
          { file: furnitureMap.tripwire, left: '25%', top: '58.3%', width: '18%', height: '18%', zIndex: 8 },
          { file: furnitureMap.bones, left: '50%', top: '58.3%', width: '24%', height: '20%', zIndex: 8 },
          { file: furnitureMap.poison_cloud, left: '75%', top: '25%', width: '22%', height: '22%', zIndex: 7 }
        ],
        tracings: `
          <rect x="204" y="304" width="192" height="192" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="204" y="304" width="192" height="192" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="105" y="305" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="4,4" />
        `
      },
      {
        num: 4,
        title: "Zone 4 — Der alte Holzsteg & Das Rudel-Alpha",
        flavor: "Ein langer, verfallener Holzsteg windet sich weit über das tiefe Moorwasser zu einer finsteren Weiden-Insel. Goblins feuern Brandpfeile von Schilfpfählen, während der riesige Schreckensworg-Alpha zähnefletschend den Steg bewacht!",
        cols: 6, rows: 6,
        doorNorth: false, doorSouth: false,
        isFoldOut: true,
        sections: [
          {
            title: "1. Boss: Schreckensworg-Alpha & Lauer-Rudel",
            content: `<div class="stat-block">
              <div class="stat-title"><span>👑 Schreckensworg-Alpha (Bestien-Boss)</span><span>Pos: Spalte D, Reihe 11–12 (D11–D12)</span></div>
              <div class="stat-badges">LP: 8 | VT: 6 | RÜSTUNG: 1 | BEW: 4 | INI: 4</div>
              <p style="margin: 0; font-size: 8pt; line-height: 1.3;">
                <strong>Reißzähne:</strong> Nahkampf 3 Schaden.<br>
                <strong>Rudelführer (Aura):</strong> Alle verbündeten Worge in Sichtlinie erhalten +1 Bewegung und +1 VT.<br>
                <strong>Anspringen (Leap Attack):</strong> Bewegt sich der Alpha 3+ Felder geradlinig auf einen Helden zu $\rightarrow$ Ziel muss <code>ZÄH (SG 6)</code> bestehen oder geht <strong>Zu Boden (Liegend / Prone)</strong>.
              </p>
            </div>
            <p style="margin-top: 1.5mm; font-size: 8pt;">
              <strong>Feste Rudel-Aufstellung (Längs-Map Spalten A–F × Reihen 1–12):</strong><br>
              • <strong>Engpass-Wächter (Feld C4):</strong> 1× Ödland-Worg & <strong>(Feld C5):</strong> 1× Moor-Ghul (<em>Leichenfraß:</em> Heilt 2 LP beim Fressen eines gefallenen Lebewesens; frisst keine Skelette!).<br>
              • <strong>Schilf-Schützen (Felder E7 & B10):</strong> 2× Goblin-Bogenschützen feuern Brandpfeile (Reichweite 6).
            </p>`
          },
          {
            title: "2. Taktisches Gelände & Schmaler Steg",
            content: `<ul>
              <li><strong style="color:#2563eb;">Tiefes Moorwasser (Blau auf beiden Flügeln):</strong> Kostet <strong>2 BP / Feld</strong>. Wer vom Steg gestoßen wird, verliert 1 Aktion zum Rausklettern.</li>
              <li><strong style="color:#dc2626;">Morsche Stegabschnitte (Rot auf C3 & C9):</strong> Eingestürzt und unpassierbar!</li>
              <li><strong>Buchbinder-Ausklapp-Map:</strong> Klappt den unteren Flügel auf ($6 \times 12$ Felder Gesamtschlachtfeld in einer Linie mit den Instruktionen)!</li>
            </ul>`
          },
          {
            title: "3. Sieg, Flucht & Rast",
            content: `<ul>
              <li><strong>Sieg:</strong> Das Rudel-Alpha ist besiegt und der feste Karrenweg nach Valdor erreicht!</li>
              <li><strong>Kaiserliche Depesche:</strong> Bei der Leiche des Goblin-Führers findet ihr geheime Befehle: Der Kult hat die Zisternen der Hauptstadt infiltriert!</li>
              <li>👉 <em>Blättert um zur Szenario-Abschlussseite!</em></li>
            </ul>`
          }
        ],
        props: [
          { file: furnitureMap.table, left: '50%', top: '8.3%', width: '30%', height: '18%', zIndex: 9 },
          { file: furnitureMap.cauldron, left: '91.6%', top: '8.3%', width: '18%', height: '18%', zIndex: 8 },
          { file: furnitureMap.barricade, left: '8.3%', top: '58.3%', width: '20%', height: '20%', zIndex: 8 }
        ],
        tracings: `
          <rect x="104" y="304" width="92" height="92" fill="#2563eb" fill-opacity="0.25" stroke="#2563eb" stroke-width="4.5" />
          <rect x="404" y="304" width="92" height="92" fill="#2563eb" fill-opacity="0.25" stroke="#2563eb" stroke-width="4.5" />
          <rect x="204" y="204" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `,
        foldout: {
          cols: 6, rows: 6, startRowNum: 7,
          props: [
            { file: furnitureMap.bones, left: '50%', top: '50%', width: '26%', height: '22%', zIndex: 8 },
            { file: furnitureMap.tripwire, left: '20%', top: '50%', width: '18%', height: '18%', zIndex: 8 }
          ],
          tracings: `
            <rect x="104" y="104" width="192" height="192" fill="#2563eb" fill-opacity="0.25" stroke="#2563eb" stroke-width="4.5" />
            <rect x="204" y="204" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          `
        }
      }
    ],
    victory: {
      title: "Entkommen aus dem Nebelmoor",
      lore: `„Mit einem letzten Keuchen bricht der riesige Alpha-Worg im Schilf zusammen. Das verbliebene Rudel jault auf und flieht in die undurchdringlichen Tiefen des Moores. 
      Erschöpft, aber lebendig tretet ihr auf das feste Pflaster der alten Handelsstraße. Vor euch ragen in der Ferne die stolzen Türme der Kaiserstadt Valdor empor. 
      Doch die erbeuteten Schriftrollen des Goblins verheißen Schreckliches: Der Schattenkult hat Gift in die Zisternen der Stadt geleitet...“`,
      gold: "12 Goldstücke (fließen direkt in die gemeinsame Gruppenkasse)",
      market: "Der Schattenbazar schlägt seine Planen auf! Deckt 4 Karten vom Ausrüstungsdeck auf. Rüstet euch für den Abstieg in die Unterwelt der Stadt.",
      next: "Nach Rast und Marktgang beginnt Szenario 03: Die versunkene Zisterne von Valdor."
    }
  },

  // -----------------------------------------------------------------------
  // SZENARIO 03: DIE VERSUNKENE ZISTERNE VON VALDOR
  // -----------------------------------------------------------------------
  {
    num: "03",
    roof: "Szenario 03",
    title: "Die versunkene Zisterne von Valdor",
    subtitle: "Der Schattenkult in den Gewölben der Kaiserstadt",
    coverImg: "Dark_fantasy_cover_art_colossal_sunken_stone_cistern_cavern_b_a3d20686-1c58-4f16-afc4-a8f1f7790094_1.png",
    tile: TILES.sewer,
    rooms: [
      {
        num: 1,
        title: "Kammer 1 — Der Einstiegsschacht",
        flavor: "Durch ein verrostetes Straßen-Kanalgitter steigt ihr auf einer glitschigen Eisentreppe in die Zisternen hinab. Eitriges Brackwasser tropft von der Decke. Unten am Gitter patrouillieren Kultisten-Schergen, um ungeladene Gäste abzufangen!",
        cols: 4, rows: 4,
        doorNorth: true, doorSouth: false,
        sections: [
          {
            title: "1. Startzone & Vorhut-Wache",
            content: `<p>Die Helden steigen am Südrand der Zisterne ein:</p>
            <ul>
              <li><strong>Start:</strong> Helden auf <code>A1 bis D1</code>.</li>
              <li><strong>Kanalwache (Feld B3):</strong> 1× Kultist des Schattens (LP 4, VT 5, Dolch 2 Schaden). Hat den Rücken zu den Helden gekehrt – kann per Überraschung ausgeschaltet werden!</li>
              <li><strong>Rasten-Regel:</strong> Lärmiges Vorgehen oder Rast zieht 1 Ereigniskarte.</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Sickerwasser",
            content: `<ul>
              <li><strong style="color:#2563eb;">Kanalrinne (Blau auf B2 & C2):</strong> Fließendes Abwasser kostet <strong>2 BP</strong>.</li>
              <li><strong style="color:#dc2626;">Ziegelpfeiler (Rot auf A3 & D3):</strong> Blockieren Sichtlinien und bieten volle Deckung.</li>
            </ul>`
          },
          {
            title: "3. Tür T1 zu Kammer 2 (B4/C4)",
            content: `<p>Morsche, waschölgetränkte Holztür. Aufbrechen via <code>KRA (SG 5)</code> oder Schloss knacken via <code>LIS (SG 5)</code>. Lärm zieht Ereigniskarte!</p>`
          }
        ],
        props: [
          { file: furnitureMap.lever, left: '87.5%', top: '37.5%', width: '16%', height: '18%', zIndex: 8 },
          { file: furnitureMap.crates, left: '12.5%', top: '62.5%', width: '20%', height: '18%', zIndex: 7 }
        ],
        tracings: `
          <rect x="104" y="204" width="192" height="92" fill="#2563eb" fill-opacity="0.25" stroke="#2563eb" stroke-width="4.5" />
          <rect x="4" y="104" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="304" y="104" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 2,
        title: "Kammer 2 — Der überflutete Gang",
        flavor: "Hier steht das Wasser hüfthoch. An den Wänden kleben schleimige Spinnenkokons, und im trüben Wasser zucken Schatten: Kanalschleicher und Riesenkröten lauern unter der Oberfläche!",
        cols: 6, rows: 4,
        doorNorth: true, doorSouth: true,
        sections: [
          {
            title: "1. Begegnungs-Deck & Schleusenhebel A",
            content: `<p>Ziehe 1 Karte vom Begegnungsdeck! Monster der Zone [V] auf <code>B3, E3</code>; Schützen [H] auf <code>C4, D4</code>.</p>
            <ul>
              <li><strong>Schleusenhebel A (Feld B3):</strong> Mit 1 Aktion umlegen: Senkt den Wasserstand in Kammer 3 ab!</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Hochwasser",
            content: `<ul>
              <li><strong style="color:#2563eb;">Tiefes Kanalwasser (Blau auf C2–D2 & C3–D3):</strong> Hüfthoch, kostet <strong>2 BP</strong>.</li>
              <li><strong style="color:#d97706;">Klebriger Algenschleim (Gelb auf F3):</strong> 2 BP + Rutschgefahr (<code>GES SG 5</code>).</li>
            </ul>`
          },
          {
            title: "3. Tür T2 zu Kammer 3 (C4/D4)",
            content: `<p>Verrostetes Gittertor. Dietrich <code>LIS (SG 6)</code> oder Hebeln <code>KRA (SG 6)</code>.</p>`
          }
        ],
        props: [
          { file: furnitureMap.lever, left: '25%', top: '62.5%', width: '15%', height: '18%', zIndex: 9 },
          { file: furnitureMap.egg_sac, left: '91.6%', top: '62.5%', width: '18%', height: '20%', zIndex: 8 },
          { file: furnitureMap.fountain, left: '8.3%', top: '12.5%', width: '18%', height: '20%', zIndex: 8 }
        ],
        tracings: `
          <rect x="204" y="104" width="192" height="192" fill="#2563eb" fill-opacity="0.25" stroke="#2563eb" stroke-width="4.5" />
          <rect x="504" y="204" width="92" height="92" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="504" y="204" width="92" height="92" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 3,
        title: "Kammer 3 — Die giftige Rinne & das Labor",
        flavor: "Ein provisorisches Alchemisten-Labor steht auf einer trockenen, gemauerten Galerie. In großen Glaskolben brodelt giftgrüne Galle, die über offene Rinnen direkt in das Trinkwasser geleitet wird! Daneben steht eine schwere Labortruhe...",
        cols: 6, rows: 6,
        doorNorth: true, doorSouth: true,
        sections: [
          {
            title: "1. Begegnungs-Deck & Gift-Rinne",
            content: `<p>Ziehe 1 Karte vom Begegnungsdeck! Monster der Zone [V] auf <code>B4, E4</code>; Kultisten [H] auf <code>C5, D5</code>.</p>
            <ul>
              <li><strong>Schleusenhebel B (Feld E4):</strong> Mit 1 Aktion bedienen: Verhindert die Verseuchung Valdors!</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände, Alchemietisch & Truhe",
            content: `<ul>
              <li><strong>Alchemietisch (auf trockener Plattform C5–D5):</strong> Bietet halbe Deckung (+1 VT).</li>
              <li><strong>Beschlagene Labortruhe (Feld F4):</strong> Knacken via <code>LIS (SG 6)</code> oder Aufbrechen via <code>KRA (SG 7)</code>: <strong>1 Ausrüstungskarte ziehen</strong> + 1d6 Gold für die Gruppenkasse!</li>
              <li><strong style="color:#2563eb;">Fließendes Giftwasser (Blau auf C3–D3):</strong> 2 BP pro Feld.</li>
              <li><strong style="color:#dc2626;">Zisternensäulen (Rot auf B3 & E3):</strong> Massive Steinpfeiler.</li>
            </ul>`
          },
          {
            title: "3. Schleusentor zum Ritualbecken (C6/D6)",
            content: `<p>Massives Bronzeschleusentor mit Runenversiegelung. Knacken: <code>LIS (SG 7)</code> oder Runenbannung: <code>VER (SG 7)</code>.</p>`
          }
        ],
        props: [
          { file: furnitureMap.alchemist_table, left: '50%', top: '25%', width: '28%', height: '18%', zIndex: 9 },
          { file: furnitureMap.column, left: '25%', top: '58.3%', width: '17%', height: '22%', zIndex: 8 },
          { file: furnitureMap.column, left: '75%', top: '58.3%', width: '17%', height: '22%', zIndex: 8 },
          { file: furnitureMap.chest, left: '91.6%', top: '41.6%', width: '16%', height: '18%', zIndex: 9 }
        ],
        tracings: `
          <rect x="204" y="304" width="192" height="92" fill="#2563eb" fill-opacity="0.25" stroke="#2563eb" stroke-width="4.5" />
          <rect x="105" y="305" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="405" y="305" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 4,
        title: "Kammer 4 — Das Ritualbecken des Seuchen-Zirkels",
        flavor: "Ein riesiger überwölbter Dom. In der Mitte dampft ein sechseckiges Becken voller schwarzer Flüssigkeit. Auf einem erhöhten Altar intoniert der Hohepriester des Schattens seine dunklen Hymnen, flankiert von einem monströsen Fleischgolem!",
        cols: 6, rows: 6,
        doorNorth: false, doorSouth: true,
        sections: [
          {
            title: "1. Boss: Hohepriester Malphas & Fleischkoloss",
            content: `<div class="stat-block">
              <div class="stat-title"><span>👑 Seuchen-Priester Malphas (Boss ★★★)</span><span>Pos: C5–D5</span></div>
              <div class="stat-badges">LP: 12 | VT: 7 | RÜSTUNG: 1 | BEW: 3 | INI: 4</div>
              <p style="margin: 0; font-size: 8pt; line-height: 1.3;">
                <strong>Giftstrahl:</strong> Fernkampf 3 Gift-Schaden + Vergiftet.<br>
                <strong>Seuchenwelle:</strong> Bei ½ LP (6 LP) stößt Malphas eine Schockwelle aus: Alle Helden im Umkreis von 2 Feldern erleiden 2 Direktschaden.
              </p>
            </div>`
          },
          {
            title: "2. Das Giftbecken & Kult-Altäre",
            content: `<ul>
              <li><strong style="color:#2563eb;">Das Giftbecken (Blau auf C3–D4):</strong> Tiefgiftiges Wasser. 2 BP + 1 Schaden beim Betreten!</li>
              <li><strong style="color:#dc2626;">Kult-Opferaltar (Rot auf C6/D6):</strong> Schützt den Priester vor Fernkampfangriffen.</li>
            </ul>`
          },
          {
            title: "3. Sieg über den Seuchen-Zirkel",
            content: `<ul>
              <li><strong>Sieg:</strong> Priester Malphas ist gefallen! Das Giftwasser versiegt, und die Brunnen Valdors sind gerettet!</li>
              <li><strong>Entdeckung:</strong> In Malphas' Roben findet ihr Marschbefehle zur Gebirgsfestung Zitadelle Mor-Goth.</li>
              <li>👉 <em>Blättert um zur Szenario-Abschlussseite!</em></li>
            </ul>`
          }
        ],
        props: [
          { file: furnitureMap.altar, left: '50%', top: '8.3%', width: '32%', height: '20%', zIndex: 9 },
          { file: furnitureMap.brazier, left: '8.3%', top: '58.3%', width: '18%', height: '18%', zIndex: 8 },
          { file: furnitureMap.brazier, left: '91.6%', top: '58.3%', width: '18%', height: '18%', zIndex: 8 }
        ],
        tracings: `
          <rect x="204" y="204" width="192" height="192" fill="#2563eb" fill-opacity="0.3" stroke="#2563eb" stroke-width="4.5" />
          <rect x="204" y="4" width="192" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      }
    ],
    victory: {
      title: "Rettung der Zisternen von Valdor",
      lore: `„Der Hohepriester stürzt mit einem gurgelnden Fluch in sein eigenes brodelndes Giftbecken. Die dunklen Dämpfe verziehen sich langsam durch die Abzugsschächte. 
      Ihr habt die Wasserversorgung der Kaiserstadt in letzter Sekunde vor der Verseuchung bewahrt! 
      Der kaiserliche Vogt überreicht euch im Namen des Hofes reiche Belohnung, doch die Kriegsbotschaft lässt keinen Aufschub zu: 
      Die Felsen-Zitadelle von Mor-Goth am Gebirgspass wird belagert!“`,
      gold: "15 Goldstücke kaiserliche Belohnung (fließen direkt in die Gruppenkasse)",
      market: "Die kaiserliche Waffenkammer und der Schattenbazar stehen offen: Deckt 4 Karten vom Ausrüstungsdeck auf!",
      next: "Nach der Rast reiten die Helden eilig zum Gebirgspass zu Szenario 04: Die belagerte Felsen-Zitadelle."
    }
  },

  // -----------------------------------------------------------------------
  // SZENARIO 04: DIE BELAGERTE FELSEN-ZITADELLE
  // -----------------------------------------------------------------------
  {
    num: "04",
    roof: "Szenario 04",
    title: "Die belagerte Felsen-Zitadelle",
    subtitle: "Schlacht am Gebirgspass von Mor-Goth",
    coverImg: "Dark_fantasy_cover_scene_ancient_mountain_pass_fortress_citad_3a990688-42b7-43fa-b203-27f1cb1fe7d1_1.png",
    tile: TILES.citadel,
    rooms: [
      {
        num: 1,
        title: "Zone 1 — Der felsige Bastionsaufstieg",
        flavor: "Schwere Katapultbrocken schlagen in die Wehrmauern ein. Der steile Pfad zur Felsen-Zitadelle ist von herabgestürzten Zinnen und zerschlagenen Holzpalisaden übersät. Aus den Schießscharten feuern Kultisten-Armbrustschützen!",
        cols: 4, rows: 4,
        doorNorth: true, doorSouth: false,
        sections: [
          {
            title: "1. Startzone am Steilhang & Vorhut",
            content: `<p>Die Helden stürmen den Gebirgspass zur Zitadelle hinauf:</p>
            <ul>
              <li><strong>Start:</strong> Helden auf <code>A1 bis D1</code>.</li>
              <li><strong>Belagerungs-Vorposten (Feld C3):</strong> 1× Goblin-Bogenschütze (LP 3, VT 5, Fernkampf 2 Schaden). Sucht Deckung hinter der Palisade!</li>
              <li><strong>Halbe Deckung (+1 VT):</strong> Holzbarrikaden verleihen +1 VT gegen Fernkampfangriffe.</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Barrikaden",
            content: `<ul>
              <li><strong style="color:#d97706;">Holzpalisade (Gelb auf B2 & C2):</strong> Zerstörbare Barrikade (bietet +1 VT Deckung, kostet 2 BP zum Überklettern).</li>
              <li><strong style="color:#dc2626;">Klippenabsturz (Rot auf A3 & D3):</strong> Tiefer Abgrund, unpassierbar.</li>
            </ul>`
          },
          {
            title: "3. Tor 1 zum Vorhof (B4/C4)",
            content: `<p>Zerschlagenes Vortor. Mit Gewalt aufdrücken via <code>KRA (SG 6)</code> oder Entschärfen der Fallbalken via <code>LIS (SG 6)</code>. Bei Lärm (Fehlschlag um 2+) sofort 1 Ereigniskarte ziehen!</p>`
          }
        ],
        props: [
          { file: furnitureMap.barricade, left: '50%', top: '62.5%', width: '28%', height: '18%', zIndex: 8 },
          { file: furnitureMap.rubble, left: '87.5%', top: '37.5%', width: '22%', height: '22%', zIndex: 8 }
        ],
        tracings: `
          <rect x="104" y="204" width="192" height="92" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="104" y="204" width="192" height="92" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="4" y="104" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="304" y="104" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 2,
        title: "Zone 2 — Der umkämpfte Torhof",
        flavor: "Ein gewaltiger, offener Schlosshof öffnet sich vor euch. Doch der Weg zum Bergfried ist durch ein tonnenschweres Fallgitter versperrt. Aus dem Rauch stampft der Blutgolem hervor, während feindliche Armbrustschützen von den Zinnen feuern!",
        cols: 6, rows: 6,
        doorNorth: true, doorSouth: false,
        isFoldOut: true,
        sections: [
          {
            title: "1. Belagerungs-Boss: Blutgolem & Burgbesatzung",
            content: `<div class="stat-block">
              <div class="stat-title"><span>👑 Blutgolem (Belagerungs-Monstrum)</span><span>Pos: Spalte C–D, Reihe 3 (C3–D3)</span></div>
              <div class="stat-badges">LP: 10 | VT: 6 | RÜSTUNG: 0 | BEW: 3 | INI: 2</div>
              <p style="margin: 0; font-size: 8pt; line-height: 1.3;">
                <strong>Blutfäuste:</strong> 2 Schaden + vampirische Selbstheilung (heilt 1 LP bei Treffer).<br>
                <strong>Berstende Adern:</strong> Bei 0 LP explodiert der Golem (2 Schaden auf alle angrenzenden Felder!).
              </p>
            </div>
            <p style="margin-top: 1.5mm; font-size: 8pt;">
              <strong>Feste Festungs-Verteidigung (Längs-Map Spalten A–F × Reihen 1–12):</strong><br>
              • <strong>Breschen-Wachen (B2 & E2):</strong> 2× Kultisten-Krieger schirmen den Golem ab.<br>
              • <strong>Zinnen-Schützen (Hof-Flügel E8 & B11):</strong> 2× Goblin-Schützen feuern mit Armbrüsten aus halber Deckung (+1 VT).<br>
              • <strong>Zitadellen-Hauptmann (an der Winde E11):</strong> Elitewache (LP 6, VT 6, Rüstung 1) bewacht den Torschlüssel!
            </p>`
          },
          {
            title: "2. Pechfässer & Winde des Fallgitters",
            content: `<ul>
              <li><strong>Pechfässer (Feld B2 & E2):</strong> Können mit 1 Angriffsaktion umgeworfen werden (2 Feuerschaden + Brennend auf Nachbarfeldern).</li>
              <li><strong>Hauptmann durchsuchen (Feld E11):</strong> Nach dem Sieg durchsuchen via <code>LIS (SG 6)</code> $\rightarrow$ <strong>Schwerer Burgschlüssel</strong> gefunden!</li>
              <li><strong style="color:#dc2626;">Fallgitter zum Bergfried (Rot auf C12/D12):</strong> Mit Schlüssel sofort offen! Ohne Schlüssel: Kurbeln an der Winde mit <code>KRA (SG 8)</code>.</li>
            </ul>`
          },
          {
            title: "3. Weiterweg zum Bergfried",
            content: `<p>Ist der Golem besiegt und das Gitter geöffnet, betreten die Helden den Bergfried (Zone 3)!</p>`
          }
        ],
        props: [
          { file: furnitureMap.brazier, left: '16.6%', top: '66.6%', width: '18%', height: '18%', zIndex: 8 },
          { file: furnitureMap.brazier, left: '83.3%', top: '66.6%', width: '18%', height: '18%', zIndex: 8 },
          { file: furnitureMap.barricade, left: '50%', top: '80%', width: '28%', height: '18%', zIndex: 8 }
        ],
        tracings: `
          <rect x="204" y="4" width="192" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `,
        foldout: {
          cols: 6, rows: 6, startRowNum: 7,
          props: [
            { file: furnitureMap.lever, left: '83.3%', top: '80%', width: '16%', height: '20%', zIndex: 9 },
            { file: furnitureMap.column, left: '33.3%', top: '33.3%', width: '18%', height: '22%', zIndex: 8 },
            { file: furnitureMap.column, left: '66.6%', top: '33.3%', width: '18%', height: '22%', zIndex: 8 }
          ],
          tracings: `
            <rect x="105" y="105" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
            <rect x="305" y="105" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
            <rect x="204" y="504" width="192" height="92" fill="none" stroke="#dc2626" stroke-width="5" stroke-dasharray="6,4" />
          `
        }
      },
      {
        num: 3,
        title: "Zone 3 — Der verheerte Waffensaal",
        flavor: "Zerschlagene Waffenständer, herabgestürzte Kronleuchter und umherliegende Harnische zeugen von der grausamen Schlacht. Im Dunkeln hört ihr das Klirren kaiserlicher Gardeschwerter in den Händen von Skelettkriegern...",
        cols: 6, rows: 6,
        doorNorth: true, doorSouth: true,
        sections: [
          {
            title: "1. Begegnungs-Deck & Waffenkammer-Truhe",
            content: `<p>Ziehe 1 Karte vom Begegnungsdeck! Platziere Monster auf <code>B4, E4</code>.</p>
            <ul>
              <li><strong>Waffenkammer-Truhe (Feld E3):</strong> Kann mit 1 Aktion geöffnet werden: <strong>Ziehe 2 Ausrüstungskarten</strong> (Waffen/Rüstungen) und behalte beide!</li>
              <li><strong>Rasten:</strong> Wer hier rastet, muss 1 Ereigniskarte ziehen.</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Trümmer",
            content: `<ul>
              <li><strong style="color:#d97706;">Umgestürzte Rüstungsständer (Gelb auf C3–D3):</strong> 2 BP pro Feld. Halbe Deckung (+1 VT).</li>
              <li><strong style="color:#dc2626;">Burgpfeiler (Rot auf B3 & E3):</strong> Bieten volle Deckung vor Pfeilen.</li>
            </ul>`
          },
          {
            title: "3. Portal zum Thronsaal (C6/D6)",
            content: `<p>Das reich verzierte Eichenportal zum Thronsaal ist verriegelt: Aufbrechen <code>KRA (SG 7)</code> oder Dietrich <code>LIS (SG 7)</code>.</p>`
          }
        ],
        props: [
          { file: furnitureMap.chest, left: '75%', top: '58.3%', width: '16%', height: '18%', zIndex: 9 },
          { file: furnitureMap.armor_suit, left: '50%', top: '58.3%', width: '22%', height: '22%', zIndex: 8 },
          { file: furnitureMap.column, left: '25%', top: '58.3%', width: '17%', height: '22%', zIndex: 8 }
        ],
        tracings: `
          <rect x="204" y="304" width="192" height="92" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="204" y="304" width="192" height="92" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="105" y="305" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 4,
        title: "Zone 4 — Der Thronsaal des Todesritters",
        flavor: "Auf dem entweihten Thron der Festung sitzt der wiedererweckte Todesritter von Mor-Goth. Kaltes Totenfeuer lodert in seinem geschlossenen Visier, als er seine gewaltige Klinge hebt und seine Leibgarde herbeiruft!",
        cols: 6, rows: 6,
        doorNorth: false, doorSouth: true,
        sections: [
          {
            title: "1. Boss: Todesritter von Mor-Goth",
            content: `<div class="stat-block">
              <div class="stat-title"><span>👑 Todesritter (Festungs-Boss ★★★)</span><span>Pos: C5–D5</span></div>
              <div class="stat-badges">LP: 10 | VT: 7 | RÜSTUNG: 1 | BEW: 3 | INI: 3</div>
              <p style="margin: 0; font-size: 8pt; line-height: 1.3;">
                <strong>Verfluchte Runenklinge:</strong> Nahkampf 2 Schaden + Ziel erleidet 1 Erschöpfung.<br>
                <strong>Schildblock:</strong> Pariert 1x pro Runde den ersten erlittenen Treffer (-1 Schaden).
              </p>
            </div>`
          },
          {
            title: "2. Leibgarde & Kaiserlicher Thron",
            content: `<ul>
              <li><strong>2× Skelettkrieger (B5 & E5):</strong> Kaiserliche Gardisten (LP 4, VT 6).</li>
              <li><strong style="color:#dc2626;">Der steinerne Thron (Rot auf C6/D6):</strong> Bietet dem Ritter erhöhte Position (+1 VT bei Nahkampf von unten).</li>
            </ul>`
          },
          {
            title: "3. Sieg & Weg zum ewigen Eis",
            content: `<ul>
              <li><strong>Sieg:</strong> Der Todesritter ist bezwungen! Der Gebirgspass zum ewigen Eis des Nordens liegt frei.</li>
              <li><strong>Beute:</strong> 16 Gold für die Gruppenkasse + Runenamulett des Todesritters!</li>
              <li>👉 <em>Blättert um zur Szenario-Abschlussseite!</em></li>
            </ul>`
          }
        ],
        props: [
          { file: furnitureMap.throne, left: '50%', top: '8.3%', width: '28%', height: '22%', zIndex: 9 },
          { file: furnitureMap.column, left: '8.3%', top: '58.3%', width: '17%', height: '22%', zIndex: 8 },
          { file: furnitureMap.column, left: '91.6%', top: '58.3%', width: '17%', height: '22%', zIndex: 8 }
        ],
        tracings: `
          <rect x="204" y="4" width="192" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="4" y="304" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="504" y="304" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      }
    ],
    victory: {
      title: "Befreiung der Felsen-Zitadelle",
      lore: `„Mit einem schallenden Schlag splittert die Rüstung des Todesritters. Kaltes Totenfeuer verpufft in die eisige Höhenluft des Gebirgspasses. 
      Die Zitadelle von Mor-Goth ist befreit! Durch das zertrümmerte Nordtor blickt ihr auf das gewaltige, endlos scheinende Gletschermassiv. 
      Dort, im Herzen der ewigen Kälte, thront die finstere Festung des Lich-Königs Malakor. Ihr rüstet euch für den letzten, entscheidenden Vorstoß...“`,
      gold: "16 Goldstücke (fließen direkt in die gemeinsame Gruppenkasse)",
      market: "Die letzte Handelskarawane des Schattenbazars vor dem Eismeer schlägt ihr Lager auf: Deckt 4 Karten vom Ausrüstungsdeck auf!",
      next: "Nach der Rast beginnt das große Kampagnen-Finale: Szenario 05 — Das Totenreich des Lich-Königs."
    }
  },

  // -----------------------------------------------------------------------
  // SZENARIO 05: DAS TOTENREICH DES LICH-KÖNIGS (FINALE)
  // -----------------------------------------------------------------------
  {
    num: "05",
    roof: "Szenario 05 • Das Finale",
    title: "Das Totenreich des Lich-Königs",
    subtitle: "Der Entscheidungskampf auf dem ewigen Eis von Mor-Malakor",
    coverImg: "Dark_fantasy_cover_frozen_necropolis_citadel_in_a_glacial_was_74f61499-c6bc-4d57-a4d3-7dfacbc78418_1.png",
    tile: TILES.frozen,
    rooms: [
      {
        num: 1,
        title: "Zone 1 — Die Gletscher-Spalte",
        flavor: "Durch das Tor der Zitadelle tretet ihr in das eisige Herz des Ödlands. Eisiger Blizzard zerrt an euren Mänteln. Der Boden besteht aus tiefblauem Gletschereis. Auf der Eisbrücke stehen unbarmherzige Frostwächter...",
        cols: 4, rows: 4,
        doorNorth: true, doorSouth: false,
        sections: [
          {
            title: "1. Start auf dem ewigen Eis & Frostwache",
            content: `<p>Die Helden betreten die gefrorene Einöde:</p>
            <ul>
              <li><strong>Start:</strong> Helden auf <code>A1 bis D1</code>.</li>
              <li><strong>Frostwächter (Feld C3):</strong> 1× Skelett-Scharfschütze (LP 4, VT 6, Frostbogen 2 Schaden). Sucht Deckung hinter Eisspitzen!</li>
              <li><strong>Glatteis-Mechanik:</strong> Wer auf blankem Eis rennt, muss <code>GES (SG 5)</code> bestehen oder rutscht 1 Feld weiter!</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Gletscherspalten",
            content: `<ul>
              <li><strong style="color:#dc2626;">Bodenlose Eisspalte (Rot auf B2 & C2):</strong> Sturz führt zu 3 Schaden & Bewegung stoppt.</li>
              <li><strong style="color:#d97706;">Zackige Eisspitzen (Gelb auf A3 & D3):</strong> 2 BP pro Feld.</li>
            </ul>`
          },
          {
            title: "3. Übergang zur Seelenbrücke (B4/C4)",
            content: `<p>Gefrorene Eisbrücke. Überqueren erfordert Vorsicht: <code>GES (SG 5)</code> oder <code>KRA (SG 5)</code>. Lärm zieht Ereigniskarte!</p>`
          }
        ],
        props: [
          { file: furnitureMap.ice_pillar, left: '12.5%', top: '37.5%', width: '20%', height: '22%', zIndex: 8 },
          { file: furnitureMap.ice_pillar, left: '87.5%', top: '37.5%', width: '20%', height: '22%', zIndex: 8 }
        ],
        tracings: `
          <rect x="104" y="204" width="192" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="4" y="104" width="92" height="92" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="4" y="104" width="92" height="92" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="304" y="104" width="92" height="92" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="304" y="104" width="92" height="92" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 2,
        title: "Zone 2 — Die Seelenbrücke",
        flavor: "Eine Brücke aus blau schimmerndem Seeleneis führt über den Abgrund. In eisernen Käfigen glimmen gepeinigte Geister, deren Klagelieder euch das Blut in den Adern gefrieren lassen...",
        cols: 6, rows: 4,
        doorNorth: true, doorSouth: true,
        sections: [
          {
            title: "1. Begegnungs-Deck & Seelenqual",
            content: `<p>Ziehe 1 Karte vom Begegnungsdeck! Monster der Zone [V] auf <code>B3, E3</code>; Schützen [H] auf <code>C4, D4</code>.</p>
            <ul>
              <li><strong>Seelenqual:</strong> Am Rundenende muss jeder Held <code>VER (SG 5)</code> bestehen oder erleidet 1 Erschöpfung durch das Geistergeheul.</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Seelenkäfige",
            content: `<ul>
              <li><strong style="color:#dc2626;">Abgrundkanten (Rot auf A2 & F2):</strong> Bodenloser Sturz.</li>
              <li><strong style="color:#d97706;">Gefrorene Eisschollen (Gelb auf C2–D2):</strong> 2 BP pro Feld.</li>
            </ul>`
          },
          {
            title: "3. Tor zum Vorhof der Nekropole (C4/D4)",
            content: `<p>Mit Frost überzogenes Gittertor. Aufbrechen mit <code>KRA (SG 7)</code> oder Magiebannung <code>VER (SG 7)</code>.</p>`
          }
        ],
        props: [
          { file: furnitureMap.soul_cage, left: '8.3%', top: '62.5%', width: '16%', height: '20%', zIndex: 9 },
          { file: furnitureMap.soul_cage, left: '91.6%', top: '62.5%', width: '16%', height: '20%', zIndex: 9 },
          { file: furnitureMap.ice_pillar, left: '50%', top: '12.5%', width: '18%', height: '22%', zIndex: 8 }
        ],
        tracings: `
          <rect x="4" y="204" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="504" y="204" width="92" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="204" y="204" width="192" height="92" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="204" y="204" width="192" height="92" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 3,
        title: "Zone 3 — Der Pfad der Monolithen",
        flavor: "Riesige Obelisken aus pechschwarzem Obsidian ragen in den Himmel. Hier vollzieht der Kult die Opferungen, um den Frostatem des Lich-Königs über die ganze Welt zu tragen!",
        cols: 6, rows: 6,
        doorNorth: true, doorSouth: true,
        sections: [
          {
            title: "1. Begegnungs-Deck & Frosthauch",
            content: `<p>Ziehe 1 Karte vom Begegnungsdeck! Platziere Monster auf <code>B4, E4</code>; Nekromanten auf <code>C5, D5</code>.</p>
            <ul>
              <li><strong>Rasten:</strong> Wer hier rastet, muss sofort 1 Ereigniskarte ziehen!</li>
            </ul>`
          },
          {
            title: "2. Taktisches Gelände & Obsidian-Säulen",
            content: `<ul>
              <li><strong style="color:#dc2626;">2× Obsidian-Monolithen (Rot auf B3 & E3):</strong> Unpassierbar, blockieren arkanen Frostwind.</li>
              <li><strong style="color:#d97706;">Gletscher-Spaltenfeld (Gelb auf C3–D3):</strong> 2 BP pro Feld.</li>
            </ul>`
          },
          {
            title: "3. Das gefrorene Runentor zum Frostthron (C6/D6)",
            content: `<p>Das gigantische Portal zu Malakors Thron. Magiebannung <code>VER (SG 8)</code> oder brutale Kraftanstrengung <code>KRA (SG 8)</code>.</p>`
          }
        ],
        props: [
          { file: furnitureMap.ice_pillar, left: '25%', top: '58.3%', width: '18%', height: '22%', zIndex: 9 },
          { file: furnitureMap.ice_pillar, left: '75%', top: '58.3%', width: '18%', height: '22%', zIndex: 9 },
          { file: furnitureMap.arcane_portal, left: '50%', top: '58.3%', width: '26%', height: '22%', zIndex: 8 }
        ],
        tracings: `
          <rect x="105" y="305" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="405" y="305" width="90" height="90" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          <rect x="204" y="304" width="192" height="92" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="204" y="304" width="192" height="92" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
        `
      },
      {
        num: 4,
        title: "Zone 4 — Der Thron von Mor-Malakor",
        flavor: "Ihr steht im gewaltigen Thronsaal des ewigen Eises. Vor euch erstreckt sich ein schneidendes Gletscherfeld, an dessen Ende der Obsidianthron des Lich-Königs aufragt. Drei uralte Feuerschalen lodern in blauem Totenfeuer – sie speisen Malakors Seelenrüstung!",
        cols: 6, rows: 6,
        doorNorth: false, doorSouth: false,
        isFoldOut: true,
        sections: [
          {
            title: "1. Endboss: Lich-König Malakor (★★★★)",
            content: `<div class="stat-block">
              <div class="stat-title"><span>👑 Lich-König Malakor (Kampagnen-Endboss)</span><span>Pos: Spalte E, Reihe 11–12 (E11–E12)</span></div>
              <div class="stat-badges">LP: 18 | VT: 8 | RÜSTUNG: 3 (Sinkt durch Feuer!) | BEW: 3 | INI: 5 (2 Aktionen/Runde)</div>
              <p style="margin: 0; font-size: 8pt; line-height: 1.3;">
                <strong>Frosthauch-Aura:</strong> Zu Rundenbeginn erleidet jeder Held im Raum 1 Kälteschaden (ignoriert Rüstung!), außer er steht an einer brennenden Feuerschale.<br>
                <strong>Seelenschlag:</strong> Fernkampf 4 Kälteschaden + 1 Erschöpfung (Reichweite 8).
              </p>
            </div>
            <p style="margin-top: 1.5mm; font-size: 8pt;">
              <strong>Feste Lich-Garde (Längs-Map Spalten A–F × Reihen 1–12):</strong><br>
              • <strong>Gletscher-Wächter (C2 & C5):</strong> 2× Frost-Skelettkrieger versperren den Weg zu den ersten Schalen.<br>
              • <strong>Schreckens-Schatten (D8 & C10):</strong> 2× spektrale Schatten flankieren den Thronaufgang (können durch Gletscherspalten schweben!).
            </p>`
          },
          {
            title: "2. Die drei Feuerschalen & Rüstungssenkung",
            content: `<ul>
              <li><strong>Basis-Rüstung:</strong> Malakor startet mit <strong>Rüstung 3</strong> (Schadensreduktion um 3).</li>
              <li><strong>Feuerschale entzünden (Felder B2, E5 & E10):</strong> Ein Held auf einem Nachbarfeld kann 1 Aktion aufwenden:
                <ul>
                  <li>Mit <strong>Fackel</strong> oder <strong>Feuerzauber</strong>: Automatisch ohne Probe!</li>
                  <li>Mit <strong>Feuerstein & Zunder</strong>: Probe <code>GES (SG 4)</code>.</li>
                  <li><em>Alternativ:</em> <strong>1 LP opfern</strong> (an Funken verbrennen), um sofort ohne Wurf zu entzünden!</li>
                </ul>
              </li>
              <li><strong>Brennend-Marker:</strong> Legt einen <strong>Brennend-Holz-Token (🔥)</strong> auf die Schale! <strong>Jede brennende Schale senkt Malakors Rüstung dauerhaft um 1</strong> (3 $\rightarrow$ 2 $\rightarrow$ 1 $\rightarrow$ 0) und schützt vor der Frosthauch-Aura!</li>
              <li><strong style="color:#dc2626;">Der Frostthron (Rot auf E11/E12):</strong> Malakors Sitz der Macht.</li>
            </ul>`
          },
          {
            title: "3. Epischer Kampagnensieg!",
            content: `<ul>
              <li><strong>Sieg:</strong> Sind Malakors LP auf 0 gesenkt, zerfällt sein Körper zu Eisstaub! Das unnatürliche Totenfeuer erlischt.</li>
              <li>👉 <em>Blättert um zum Epilog und zur Kampagnen-Abrechnung!</em></li>
            </ul>`
          }
        ],
        props: [
          { file: furnitureMap.brazier, left: '25%', top: '33.3%', width: '18%', height: '18%', zIndex: 8 },
          { file: furnitureMap.brazier, left: '75%', top: '80%', width: '18%', height: '18%', zIndex: 8 },
          { file: furnitureMap.ice_pillar, left: '50%', top: '50%', width: '20%', height: '22%', zIndex: 8 }
        ],
        tracings: `
          <rect x="204" y="204" width="192" height="92" fill="url(#amberHatch)" opacity="0.4" />
          <rect x="204" y="204" width="192" height="92" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6,4" />
        `,
        foldout: {
          cols: 6, rows: 6, startRowNum: 7,
          props: [
            { file: furnitureMap.throne, left: '83.3%', top: '8.3%', width: '28%', height: '22%', zIndex: 9 },
            { file: furnitureMap.brazier, left: '50%', top: '80%', width: '18%', height: '18%', zIndex: 8 },
            { file: furnitureMap.ice_pillar, left: '20%', top: '33.3%', width: '20%', height: '22%', zIndex: 8 }
          ],
          tracings: `
            <rect x="404" y="4" width="192" height="92" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-dasharray="6,4" />
          `
        }
      }
    ]
  }
];

// =========================================================================
// HTML-KOMPILIERUNG DES GESAMTEN BUCHS
// =========================================================================

function buildFullAdventureBook() {
  console.log('Starte Kompilierung des vollständigen Kampagnen-Abenteuerbuchs...');
  let pagesHtml = '';
  let sheetIndex = 0; // 0-based: gerade = Vorderseite (FRONT), ungerade = Rückseite (BACK)
  let pageNum = 0;

  function emitBlankBackIfNeeded(reason) {
    if (sheetIndex % 2 === 1) {
      pagesHtml += `
<!-- Duplex-Ausgleichsseite (${reason}) -->
<div class="a4-sheet">
  <div class="square-page"></div>
  <div class="cut-off-zone"></div>
</div>
      `;
      sheetIndex++;
    }
  }

  function emitBlankFrontIfNeeded(reason) {
    if (sheetIndex % 2 === 0) {
      pagesHtml += `
<!-- Duplex-Ausgleichsseite Vorderseite (${reason}) -->
<div class="a4-sheet">
  <div class="square-page"></div>
  <div class="cut-off-zone"></div>
</div>
      `;
      sheetIndex++;
    }
  }

  // 1. FRONT-COVER: Gesamt-Kampagne (FRONT)
  pagesHtml += renderCinematicCoverPage({
    roof: "Kampagnen-Abenteuerbuch",
    title: "Chroniken des Nördlichen Ödlands",
    subtitle: "Die vollständige Kampagne in fünf epischen Szenarien",
    imageFile: "Dark_fantasy_panoramic_cover_scene_viewed_from_a_high_rocky_c_0462d2aa-0f7e-45bd-bc16-e07adac81786_2.png",
    note: "Front-Cover des gesamten Kampagnenbuchs im Cinematic Option 2 Look.",
    pageNumber: ++pageNum
  });
  sheetIndex++;

  // 2. KAMPAGNEN-EINFÜHRUNG (BACK / Rückseite des Covers)
  pagesHtml += `
<div class="a4-sheet">
  <div class="square-page">
    <div>
      <div class="page-header-badge">Kampagnen-Einführung</div>
      <h1>Die Chroniken des Nördlichen Ödlands</h1>

      <div class="story-flavor">
        „Am Rande des zivilisierten Kaisertums Valdor gähnt die frostige Ödnis. Ein finsterer Schatten hat sich über die Grabhügel gelegt, 
        und dunkle Kulte graben nach Relikten einer vergangenen Schreckenszeit. Nur vier Helden wagen es, dem eisigen Hauch zu trotzen...“
      </div>

      <div class="scenario-section">
        <h2>Die Kampagnen-Struktur</h2>
        <p>Dieses Abenteuerbuch begleitet eure vier Helden durch <strong>fünf zusammenhängende Szenarien</strong>:</p>
        <ul>
          <li><strong>Szenario 01: Die verfluchte Krypta von Dun-Karr</strong></li>
          <li><strong>Szenario 02: Hinterhalt im Nebelmoor</strong></li>
          <li><strong>Szenario 03: Die versunkene Zisterne von Valdor</strong></li>
          <li><strong>Szenario 04: Die belagerte Felsen-Zitadelle</strong></li>
          <li><strong>Szenario 05: Das Totenreich des Lich-Königs</strong></li>
        </ul>
      </div>

      <div class="scenario-section">
        <h2>Regeln am Spieltisch</h2>
        <ul>
          <li><strong>Kalender-Bindung (Oben):</strong> Im Modus <em>Beidseitig / Kurze Kante wenden</em> drucken. Nach dem Umblättern liegen oben die Regeln und unten der Kampfplan!</li>
          <li><strong>Taktisches Farb-Tracing:</strong> 
            <span style="color:#dc2626; font-weight:bold;">Rot</span> = Unpassierbar / Sichtblocker | 
            <span style="color:#d97706; font-weight:bold;">Gelb</span> = Schwieriges Gelände (2 BP) | 
            <span style="color:#2563eb; font-weight:bold;">Blau</span> = Wasser / Flüssigkeit (2 BP).
          </li>
          <li><strong>Gemeinsame Gruppenkasse (Team Purse):</strong> Sämtliches gefundenes Gold fließt in den gemeinsamen Pool der 4 Helden für den Markt zwischen den Szenarien.</li>
          <li><strong>Ausrüstungs-Progression:</strong> Nach jedem Szenario öffnet der Schattenbazar mit 4 neuen Marktkarten!</li>
        </ul>
      </div>
    </div>
    <div class="page-number">${++pageNum}</div>
  </div>

  <div class="cut-off-zone"></div>
</div>
  `;
  sheetIndex++;

  // 3. SZENARIEN 1 BIS 5 DURCHLAUFEN
  scenariosData.forEach(sc => {
    // Sicherstellen, dass jedes Szenario-Titelblatt auf einer Vorderseite (FRONT) startet
    emitBlankBackIfNeeded(`Vor Szenario ${sc.num}`);

    // A. Szenario-Titelblatt (FRONT)
    pagesHtml += renderCinematicCoverPage({
      roof: sc.roof,
      title: sc.title,
      subtitle: sc.subtitle,
      imageFile: sc.coverImg,
      note: `Titelblatt für ${sc.roof}.`,
      pageNumber: ++pageNum
    });
    sheetIndex++;

    // B. Die 4 Räume des Szenarios
    sc.rooms.forEach(r => {
      // Sicherstellen, dass jede Raum-Textseite auf einer Rückseite (BACK -> oben beim Umblättern) liegt
      emitBlankFrontIfNeeded(`Vor Textseite ${r.title}`);

      // Rückseite (BACK): Text
      pagesHtml += renderScenarioTextPage({
        campaignHeader: `${sc.roof} • ${sc.title}`,
        roomTitle: r.title,
        storyFlavor: `„${r.flavor}“`,
        sections: r.sections,
        cutOffInstruction: `Im Modus „Beidseitiger Druck (Kurze Kante)“ drucken. Auf der nächsten Vorderseite liegt Kampfplan ${r.num}.`,
        pageNumber: ++pageNum
      });
      sheetIndex++;

      // Vorderseite (FRONT): Map (Hauptkachel oben, Zeilen 1 bis 6, Spalten A bis F)
      const svgCode = makeSvgOverlay(r.cols, r.rows, r.tracings, r.doorNorth, r.doorSouth, r.extraInnerWalls, 1, true);
      pagesHtml += renderScenarioMapPage({
        roomName: r.title,
        cols: r.cols,
        rows: r.rows,
        tileFile: r.tile || sc.tile,
        props: r.props,
        svgOverlay: svgCode,
        mapNote: `Exakt auf ${r.cols} × ${r.rows} Felder zugeschnitten.`,
        seamless: r.isFoldOut ? 'seamless-top' : '',
        pageNumber: ++pageNum
      });
      sheetIndex++;

      // Optionaler Ausklapp-Flügel (Untere Kachel Zeilen 7 bis 12, Spalten A bis F, mit 15mm Klebelasche oben)
      // WICHTIG: showColLetters = false, da die Spaltenbuchstaben A-F bereits auf der oberen Hauptkarte stehen!
      if (r.isFoldOut && r.foldout) {
        // Rückseite der Hauptkarte leer lassen, damit der Ausklapp-Flügel direkt dahinter auf einer eigenen Vorderseite liegt
        emitBlankBackIfNeeded(`Rückseite Hauptkarte ${r.title}`);

        const foldoutSvg = makeSvgOverlay(r.foldout.cols, r.foldout.rows, r.foldout.tracings, false, false, '', 7, false);
        pagesHtml += renderScenarioFoldOutPage({
          roomName: `${r.title} (Ausklapp-Flügel)`,
          cols: r.foldout.cols,
          rows: r.foldout.rows,
          tileFile: r.tile || sc.tile,
          props: r.foldout.props,
          svgOverlay: foldoutSvg,
          seamless: 'seamless-bottom',
          pageNumber: ++pageNum
        });
        sheetIndex++;

        // Duplex-Ausgleichsseite: Vollständig blanke Rückseite direkt hinter dem Ausklapp-Flügel
        emitBlankBackIfNeeded(`Rückseite Ausklapp-Flügel ${r.title}`);
      }
    });

    // C. Szenario-Abschlussseite (Sieg & Vorbereitung für nächstes Szenario, falls vorhanden)
    if (sc.victory) {
      pagesHtml += `
<div class="a4-sheet">
  <div class="square-page">
    <div>
      <div class="page-header-badge">${sc.roof} • Abschluss & Schattenbazar</div>
      <h1>${sc.victory.title}</h1>

      <div class="story-flavor">
        ${sc.victory.lore}
      </div>

      <div class="scenario-section">
        <h2>Sieg-Belohnung & Gruppenkasse</h2>
        <p><strong>Ehrensold:</strong> ${sc.victory.gold}</p>
      </div>

      <div class="scenario-section">
        <h2>Der Schattenbazar öffnet seine Tore</h2>
        <p>${sc.victory.market}</p>
        <ul>
          <li><strong>Einkaufen:</strong> Helden können Karten zum aufgedruckten Goldpreis erwerben.</li>
          <li><strong>Verkaufen:</strong> Gefundene Ausrüstung kann für die Hälfte des Goldwerts (abgerundet) verkauft werden.</li>
          <li><strong>Rast & Erholung:</strong> Alle Helden regenerieren ihre Lebenspunkte vollständig vor dem nächsten Szenario!</li>
        </ul>
      </div>

      <div class="scenario-section">
        <h2>Ausblick</h2>
        <p>${sc.victory.next}</p>
      </div>
    </div>
    <div class="page-number">${++pageNum}</div>
  </div>

  <div class="cut-off-zone"></div>
</div>
      `;
      sheetIndex++;
    }
  });

  // 4. KAMPAGNEN-EPILOG & SIEG-ABRECHNUNG (Finaler Abschlussbogen)
  pagesHtml += `
<div class="a4-sheet">
  <div class="square-page">
    <div>
      <div class="page-header-badge">Epilog & Kampagnen-Abschluss</div>
      <h1>Der Triumph über die Finsternis</h1>

      <div class="story-flavor">
        „Der letzte Schrei des Lich-Königs verhallt im peitschenden Schneesturm, als sein Körper zu glitzerndem Eisstaub zerbirst. 
        Die finsteren Runen verblassen von den Wänden, und das unnatürliche Totenfeuer erlischt. Die Sonne bricht durch die Wolkendecke 
        und taucht das Nördliche Ödland in goldenes Morgenlicht...“
      </div>

      <div class="scenario-section">
        <h2>Epische Auswertung & Heldenruhm</h2>
        <p>Ihr habt alle fünf Prüfungen der Kampagne bestanden und das Kaiserreich vor dem ewigen Winter gerettet:</p>
        <ul>
          <li><strong>Der Nordland-Berserker:</strong> Trägt nun die legendäre Klinge von Dun-Karr und wird in den Hallen des Nordens besungen.</li>
          <li><strong>Die Elfische Kriegstänzerin:</strong> Hat die uralten Baumwurzeln gereinigt und kehrt als Meisterin nach Sylvanheim zurück.</li>
          <li><strong>Die Kaiserliche Magiegelehrte:</strong> Bringt die verbotenen Folianten zur Akademie und wird zur Erzmagierin ernannt.</li>
          <li><strong>Der Goblin-Halsabschneider:</strong> Besitzt nun mehr Gold als der kaiserliche Schatzmeister und genießt die feinsten Tavernen.</li>
        </ul>
      </div>

      <div class="scenario-section">
        <h2>Endabrechnung & Fortführung</h2>
        <ul>
          <li><strong>Abschluss-Gold:</strong> <strong>30 Goldstücke</strong> kaiserlicher Ehrensold fließen in eure Gruppenkasse!</li>
          <li><strong>Optionaler Heldenruhm (Fortsetzungs-Kampagne):</strong> Wer möchte, notiert Ausrüstung, Waffen und Titel auf den Heldenbögen, um in einer künftigen Kampagne direkt damit anzutreten. Alternativ könnt ihr jederzeit mit frischer Basis-Startausrüstung in ein neues Abenteuer starten!</li>
        </ul>
      </div>
    </div>
    <div class="page-number">${++pageNum}</div>
  </div>

  <div class="cut-off-zone"></div>
</div>
  `;
  sheetIndex++;

  // Gesamtes HTML zusammensetzen
  const fullHtml = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<title>Chroniken des Nördlichen Ödlands — Das Große Kampagnen-Abenteuerbuch</title>
<style>
${getGameBookCSS()}
</style>
</head>
<body>
${pagesHtml}
</body>
</html>`;

  const outPath = path.join(PRINTABLES_DIR, 'gamebook_full_campaign_adventures.html');
  fs.writeFileSync(outPath, fullHtml, 'utf8');
  console.log('Erfolgreich generiert:', outPath, '(Größe:', fs.statSync(outPath).size, 'Bytes)');
  return outPath;
}

buildFullAdventureBook();
