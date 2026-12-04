/**
 * generate_svg_tokens.js
 * Erzeugt saubere, lasergerechte Vektor-SVGs (20 mm Durchmesser für Tokens):
 * - Standard-Farbcodierung für Laser-Software (LightBurn / xTool / Glowforge / K40):
 *   - SCHWARZ (#000000) = RASTER-GRAVUR / ENGRAVE
 *   - BLAU (#0000ff)    = VEKTOR-MARKIERUNG / SCORE (feine Linien)
 *   - ROT (#ff0000)     = SCHNITTKANTE / CUT (0.1 mm Konturlinie, 20 mm Kreis)
 * 
 * Beinhaltet:
 * 1. Einzelne SVG-Dateien pro Token (20x20 mm Viewbox)
 * 2. Einen kompletten A4-Laserschnittbogen (210 x 297 mm) mit allen 74 Tokens
 * 3. Eine interaktive HTML-Vorschau für den Browser
 */

const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '..', 'printables', 'wooden_tokens_svg');
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// -------------------------------------------------------------
// Vektor-Symbole (Reine Pfade / Geometrie, zentriert auf 100x100 Viewbox)
// -------------------------------------------------------------
const ICONS = {
  // 1. Tür-Tokens
  door_axe: {
    name: 'Tür — Axt (Morsch / KRA)',
    category: 'door',
    svg: `
      <!-- Gespaltener Balken -->
      <path d="M 22 75 L 78 75 L 75 83 L 25 83 Z" fill="#000" />
      <path d="M 47 75 L 50 63 L 53 75 Z" fill="#fff" />
      <!-- Axtstiel -->
      <path d="M 47 22 L 53 20 L 51 78 L 47 78 Z" fill="#000" />
      <!-- Axtblatt (Doppelblatt-Axt) -->
      <path d="M 45 28 C 35 25 24 35 20 48 C 30 46 42 42 45 38 Z" fill="#000" />
      <path d="M 55 28 C 65 25 76 35 80 48 C 70 46 58 42 55 38 Z" fill="#000" />
      <circle cx="50" cy="33" r="3.5" fill="#fff" />
    `
  },
  door_key: {
    name: 'Tür — Schlüssel (Schloss / LIS)',
    category: 'door',
    svg: `
      <!-- Schlüsselbart & Schaft diagonal -->
      <path d="M 32 32 L 68 68 L 65 71 L 29 35 Z" fill="#000" />
      <!-- Bart-Zacken -->
      <path d="M 64 64 L 74 54 L 71 51 L 61 61 Z" fill="#000" />
      <path d="M 57 57 L 64 50 L 61 47 L 54 54 Z" fill="#000" />
      <!-- Schlüsselreite (Verzierter Ring) -->
      <circle cx="28" cy="28" r="14" fill="none" stroke="#000" stroke-width="5" />
      <circle cx="28" cy="28" r="5" fill="#000" />
    `
  },
  door_rune: {
    name: 'Tür — Rune (Arkanes Siegel / VER)',
    category: 'door',
    svg: `
      <!-- Älteres Futhark / Magische Siegelglyphe -->
      <line x1="50" y1="18" x2="50" y2="82" stroke="#000" stroke-width="6" stroke-linecap="round" />
      <line x1="50" y1="32" x2="74" y2="46" stroke="#000" stroke-width="5.5" stroke-linecap="round" />
      <line x1="50" y1="46" x2="74" y2="60" stroke="#000" stroke-width="5.5" stroke-linecap="round" />
      <line x1="50" y1="32" x2="26" y2="46" stroke="#000" stroke-width="5.5" stroke-linecap="round" />
      <circle cx="50" cy="18" r="4" fill="#000" />
      <circle cx="26" cy="46" r="3" fill="#000" />
      <circle cx="74" cy="46" r="3" fill="#000" />
      <circle cx="74" cy="60" r="3" fill="#000" />
      <circle cx="50" cy="50" r="32" fill="none" stroke="#000" stroke-width="2" stroke-dasharray="6,4" />
    `
  },
  door_trap: {
    name: 'Tür — Falle (Auge / GES)',
    category: 'door',
    svg: `
      <!-- Heraldic Watchful Eye with Trap Blade -->
      <path d="M 18 50 Q 50 20 82 50 Q 50 80 18 50 Z" fill="none" stroke="#000" stroke-width="5" />
      <circle cx="50" cy="50" r="14" fill="#000" />
      <circle cx="50" cy="50" r="5" fill="#fff" />
      <!-- Spikes / Wimpern -->
      <line x1="50" y1="15" x2="50" y2="25" stroke="#000" stroke-width="4" stroke-linecap="round" />
      <line x1="32" y1="20" x2="36" y2="29" stroke="#000" stroke-width="4" stroke-linecap="round" />
      <line x1="68" y1="20" x2="64" y2="29" stroke="#000" stroke-width="4" stroke-linecap="round" />
    `
  },
  door_open: {
    name: 'Tür — Offen (Frei passierbar)',
    category: 'door',
    svg: `
      <!-- Torbogen -->
      <path d="M 22 82 L 22 45 A 28 28 0 0 1 78 45 L 78 82" fill="none" stroke="#000" stroke-width="5" />
      <!-- Offener Türflügel (Perspektive schräg nach innen) -->
      <path d="M 24 80 L 24 45 A 26 26 0 0 1 50 24 L 56 34 L 56 75 L 24 80 Z" fill="#000" />
      <line x1="24" y1="80" x2="76" y2="80" stroke="#000" stroke-width="4" />
      <circle cx="50" cy="54" r="2.5" fill="#fff" />
    `
  },
  door_back: {
    name: 'Tür-Rückseite (Universeller Deckel)',
    category: 'door',
    svg: `
      <!-- Archaisches Wappenschild -->
      <path d="M 32 24 L 68 24 C 68 50 64 68 50 78 C 36 68 32 50 32 24 Z" fill="none" stroke="#000" stroke-width="4.5" />
      <circle cx="50" cy="42" r="6" fill="#000" />
      <polygon points="48,45 52,45 54,58 46,58" fill="#000" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="#000" stroke-width="2" stroke-dasharray="4,3" />
    `
  },

  // 2. Initiative-Tokens
  init_berserker: {
    name: 'Initiative — Berserker',
    category: 'hero',
    svg: `
      <!-- Gekreuzte Barbarenäxte -->
      <path d="M 26 74 L 74 26 L 69 21 L 21 69 Z" fill="#000" />
      <path d="M 74 74 L 26 26 L 21 31 L 69 79 Z" fill="#000" />
      <path d="M 20 22 C 16 32 26 38 34 32 C 30 26 30 20 20 22 Z" fill="#000" />
      <path d="M 80 22 C 84 32 74 38 66 32 C 70 26 70 20 80 22 Z" fill="#000" />
      <!-- Bär-Zähne / Knochenkranz -->
      <circle cx="50" cy="50" r="8" fill="#000" />
      <circle cx="50" cy="50" r="4" fill="#fff" />
    `
  },
  init_dancer: {
    name: 'Initiative — Kriegstänzerin',
    category: 'hero',
    svg: `
      <!-- Zwillings-Krummklingen geschwungen -->
      <path d="M 28 75 C 24 50 36 30 50 20 C 44 38 42 55 48 72 Z" fill="#000" />
      <path d="M 72 75 C 76 50 64 30 50 20 C 56 38 58 55 52 72 Z" fill="#000" />
      <circle cx="50" cy="74" r="5" fill="#000" />
      <circle cx="50" cy="74" r="2" fill="#fff" />
    `
  },
  init_rogue: {
    name: 'Initiative — Halsabschneider',
    category: 'hero',
    svg: `
      <!-- Gezinkter Meucheldolch & Schleichmaske -->
      <path d="M 50 16 L 56 46 L 64 50 L 50 84 L 46 84 L 36 50 L 44 46 Z" fill="#000" />
      <line x1="32" y1="48" x2="68" y2="48" stroke="#000" stroke-width="5" stroke-linecap="round" />
      <circle cx="50" cy="32" r="3" fill="#fff" />
    `
  },
  init_mage: {
    name: 'Initiative — Magiegelehrte',
    category: 'hero',
    svg: `
      <!-- Arkaner Zauberstab & Magische Mondsichel -->
      <line x1="50" y1="28" x2="50" y2="84" stroke="#000" stroke-width="5" stroke-linecap="round" />
      <path d="M 50 14 A 16 16 0 1 1 50 46 A 12 12 0 1 0 50 14 Z" fill="#000" />
      <circle cx="50" cy="30" r="4.5" fill="#000" />
    `
  },
  init_monster: {
    name: 'Initiative — Monster (Standard/Elite)',
    category: 'monster',
    svg: `
      <!-- Gehörnter Dämonenschädel -->
      <path d="M 32 38 C 30 20 18 18 16 18 C 18 30 28 42 34 46 Z" fill="#000" />
      <path d="M 68 38 C 70 20 82 18 84 18 C 82 30 72 42 66 46 Z" fill="#000" />
      <path d="M 30 44 C 30 32 70 32 70 44 C 70 56 64 68 58 76 L 42 76 C 36 68 30 56 30 44 Z" fill="#000" />
      <!-- Augenhöhlen -->
      <circle cx="42" cy="50" r="4.5" fill="#fff" />
      <circle cx="58" cy="50" r="4.5" fill="#fff" />
      <polygon points="48,60 52,60 50,66" fill="#fff" />
    `
  },

  // 3. Schadensmarker (Ø 10 mm / 20 mm skalierbar)
  token_damage: {
    name: 'Schadensmarker (Blutstropfen)',
    category: 'damage',
    svg: `
      <!-- Stilisierter gotischer Blutstropfen mit Herzriss -->
      <path d="M 50 16 C 50 16 24 48 24 64 A 26 26 0 0 0 76 64 C 76 48 50 16 50 16 Z" fill="#000" />
      <path d="M 47 42 L 53 48 L 48 56 L 54 68 L 49 74" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" />
    `
  },

  // 4. Zustände
  status_fire: {
    name: 'Zustand — Brennend (Feuer)',
    category: 'condition',
    svg: `
      <!-- Wilde züngelnde Flammen -->
      <path d="M 50 15 C 55 30 68 38 68 54 C 68 70 56 82 46 82 C 34 82 26 72 26 58 C 26 44 36 34 42 28 C 42 38 46 44 50 44 C 54 44 52 32 50 15 Z" fill="#000" />
      <path d="M 48 54 C 52 60 56 64 56 70 C 56 76 50 78 46 78 C 40 78 38 72 40 66 C 42 60 46 58 48 54 Z" fill="#fff" />
    `
  },
  status_poison: {
    name: 'Zustand — Vergiftet (Toxisch)',
    category: 'condition',
    svg: `
      <!-- Gift-Kolben & Blubberbläschen -->
      <path d="M 44 20 L 56 20 L 56 34 L 72 66 C 76 74 70 82 60 82 L 40 82 C 30 82 24 74 28 66 L 44 34 Z" fill="none" stroke="#000" stroke-width="5" />
      <path d="M 33 64 L 67 64 L 60 78 L 40 78 Z" fill="#000" />
      <circle cx="46" cy="50" r="4" fill="#000" />
      <circle cx="56" cy="44" r="3" fill="#000" />
      <circle cx="48" cy="71" r="2.5" fill="#fff" />
    `
  },
  status_slow: {
    name: 'Zustand — Verlangsamt (Spinnennetz)',
    category: 'condition',
    svg: `
      <!-- Spinnennetz-Segmente -->
      <line x1="50" y1="16" x2="50" y2="84" stroke="#000" stroke-width="3" />
      <line x1="16" y1="50" x2="84" y2="50" stroke="#000" stroke-width="3" />
      <line x1="26" y1="26" x2="74" y2="74" stroke="#000" stroke-width="3" />
      <line x1="74" y1="26" x2="26" y2="74" stroke="#000" stroke-width="3" />
      <circle cx="50" cy="50" r="14" fill="none" stroke="#000" stroke-width="3" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="#000" stroke-width="3" />
      <!-- Spinne in der Mitte -->
      <ellipse cx="50" cy="50" rx="4" ry="5.5" fill="#000" />
    `
  },
  status_stealth: {
    name: 'Zustand — Verborgen (Schatten / Maske)',
    category: 'condition',
    svg: `
      <!-- Kapuze & leere Maske -->
      <path d="M 50 16 C 30 24 20 45 22 75 C 32 78 42 75 50 78 C 58 75 68 78 78 75 C 80 45 70 24 50 16 Z" fill="#000" />
      <!-- Dunkle Augenschlitze -->
      <polygon points="34,46 44,50 36,54" fill="#fff" />
      <polygon points="66,46 56,50 64,54" fill="#fff" />
    `
  },

  // 5. Interaktions-Props
  prop_lever: {
    name: 'Interaktion — Bodenhebel / Winde',
    category: 'prop',
    svg: `
      <!-- Mechanischer Sockel -->
      <rect x="22" y="68" width="56" height="14" rx="2" fill="#000" />
      <circle cx="36" cy="75" r="2" fill="#fff" />
      <circle cx="64" cy="75" r="2" fill="#fff" />
      <!-- Hebelstange schräg -->
      <path d="M 46 70 L 66 26 L 73 29 L 52 72 Z" fill="#000" />
      <circle cx="70" cy="26" r="7" fill="#000" />
      <circle cx="70" cy="26" r="3" fill="#fff" />
    `
  },
  prop_passage: {
    name: 'Interaktion — Mauerdurchbruch / Geheimgang',
    category: 'prop',
    svg: `
      <!-- Geborstene Steinmauer -->
      <rect x="20" y="24" width="22" height="12" fill="#000" />
      <rect x="58" y="24" width="22" height="12" fill="#000" />
      <rect x="20" y="40" width="16" height="12" fill="#000" />
      <rect x="64" y="40" width="16" height="12" fill="#000" />
      <rect x="20" y="56" width="20" height="12" fill="#000" />
      <rect x="60" y="56" width="20" height="12" fill="#000" />
      <rect x="20" y="72" width="60" height="10" fill="#000" />
      <!-- Finstere Öffnung -->
      <path d="M 38 72 L 38 42 C 38 32 62 32 62 42 L 62 72 Z" fill="#000" />
    `
  },
  prop_chicken: {
    name: 'Interaktion — Chaos-Huhn (Zauber)',
    category: 'prop',
    svg: `
      <!-- Flatterndes Huhn -->
      <ellipse cx="52" cy="54" rx="16" ry="12" fill="#000" />
      <circle cx="34" cy="40" r="7" fill="#000" />
      <polygon points="26,38 20,41 27,44" fill="#000" /> <!-- Schnabel -->
      <path d="M 34 32 C 36 28 40 32 38 35 Z" fill="#000" /> <!-- Kamm -->
      <path d="M 66 48 L 78 38 L 72 52 Z" fill="#000" /> <!-- Bürzel -->
      <line x1="46" y1="66" x2="42" y2="78" stroke="#000" stroke-width="3" stroke-linecap="round" />
      <line x1="56" y1="66" x2="54" y2="78" stroke="#000" stroke-width="3" stroke-linecap="round" />
      <circle cx="33" cy="39" r="1.5" fill="#fff" />
    `
  }
};

// -------------------------------------------------------------
// Funktion: Einzelnes Token-SVG generieren (20 mm Durchmesser)
// -------------------------------------------------------------
function makeSingleTokenSvg(key, def) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="20mm" height="20mm" viewBox="0 0 100 100">
  <!-- METADATEN: ${def.name} -->
  <!-- ROT (#ff0000) = Laserschnitt (20 mm Außenkontur) -->
  <circle cx="50" cy="50" r="48.5" fill="#ffffff" stroke="#ff0000" stroke-width="1" />
  
  <!-- BLAU (#0000ff) = Score / Gravur-Rahmen (1.5 mm Sicherheitsabstand nach innen) -->
  <circle cx="50" cy="50" r="43" fill="none" stroke="#0000ff" stroke-width="0.8" />
  
  <!-- SCHWARZ (#000000) = Laser-Gravur (Engrave) -->
  <g id="engrave-layer">
    ${def.svg.trim()}
  </g>
</svg>
`;
}

// 1. Alle Einzel-SVGs exportieren
console.log('Erzeuge einzelne 20 mm SVGs...');
for (const [key, def] of Object.entries(ICONS)) {
  const filePath = path.join(OUTPUT_DIR, `token_${key}.svg`);
  fs.writeFileSync(filePath, makeSingleTokenSvg(key, def), 'utf8');
}

// -------------------------------------------------------------
// 2. Kompletten A4 Laserschnitt-Bogen erzeugen (210 x 297 mm)
// Alle 74 Tokens auf 3 mm Birkensperrholz
// -------------------------------------------------------------
console.log('Erzeuge A4-Laserschnittbogen...');

// Mengenverteilung laut Regelwerk
const TOKEN_MANIFEST = [
  // Türen (16 Stk)
  { key: 'door_axe', count: 3 },
  { key: 'door_key', count: 3 },
  { key: 'door_rune', count: 3 },
  { key: 'door_trap', count: 3 },
  { key: 'door_open', count: 4 },

  // Helden-Initiative (4 Stk)
  { key: 'init_berserker', count: 1 },
  { key: 'init_dancer', count: 1 },
  { key: 'init_rogue', count: 1 },
  { key: 'init_mage', count: 1 },

  // Monster-Initiative (5 Stk)
  { key: 'init_monster', count: 5 },

  // Schadensmarker (25 Stk)
  { key: 'token_damage', count: 25 },

  // Zustände (16 Stk)
  { key: 'status_fire', count: 6 },
  { key: 'status_poison', count: 4 },
  { key: 'status_slow', count: 4 },
  { key: 'status_stealth', count: 2 },

  // Props (7 Stk)
  { key: 'prop_lever', count: 4 },
  { key: 'prop_passage', count: 2 },
  { key: 'prop_chicken', count: 1 }
];

// Grid-Layout: A4 = 210 x 297 mm
// Jedes Token: 20 mm + 3 mm Steg/Abstand = 23 mm Raster
// 8 Spalten (8 * 23 = 184 mm < 210 mm)
// 10 Zeilen (10 * 23 = 230 mm < 297 mm)
const COLS = 8;
const STEP_MM = 24; // 24 mm Abstand von Mitte zu Mitte
const MARGIN_X_MM = 21; // (210 - 7 * 24) / 2 = 21 mm
const MARGIN_Y_MM = 25; // Rand oben

let a4SvgTokens = '';
let currentIdx = 0;

TOKEN_MANIFEST.forEach(item => {
  const def = ICONS[item.key];
  for (let c = 0; c < item.count; c++) {
    const col = currentIdx % COLS;
    const row = Math.floor(currentIdx / COLS);
    const cxMm = MARGIN_X_MM + col * STEP_MM;
    const cyMm = MARGIN_Y_MM + row * STEP_MM;

    a4SvgTokens += `
    <!-- Token ${currentIdx + 1}: ${def.name} -->
    <g transform="translate(${cxMm - 10}, ${cyMm - 10}) scale(0.2)">
      <!-- SCHNITT (Rot) -->
      <circle cx="50" cy="50" r="49" fill="#ffffff" stroke="#ff0000" stroke-width="1.2" />
      <!-- SCORE (Blau) -->
      <circle cx="50" cy="50" r="43" fill="none" stroke="#0000ff" stroke-width="0.8" />
      <!-- GRAVUR (Schwarz) -->
      <g>
        ${def.svg.trim()}
      </g>
    </g>`;

    currentIdx++;
  }
});

const A4_LASER_SHEET_SVG = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 210 297">
  <!--
    RV_QUEST — KOMPLETTER LASERSCHNITT-BOGEN FÜR HOLZ-TOKENS (20 mm)
    Gesamtanzahl: ${currentIdx} Tokens auf 3 mm Birkensperrholz
    Farbregeln für Laser-Software (LightBurn / LaserGRBL / xTool):
      - ROT (#ff0000)   = Vector CUT (Schneiden mit Druckluft)
      - BLAU (#0000ff)  = Vector SCORE (schnelle Zierlinie)
      - SCHWARZ (#0000) = Raster ENGRAVE (Flächengravur)
  -->
  <rect x="0" y="0" width="210" height="297" fill="#ffffff" stroke="#999999" stroke-width="0.2" stroke-dasharray="2,2" />

  <!-- Info-Kopfzeile (Lasermarkierung) -->
  <text x="105" y="14" font-family="sans-serif" font-size="4" font-weight="bold" text-anchor="middle" fill="#000000">RV_QUEST — 74x HOLZ-TOKENS &amp; MARKER (Ø 20 mm, 3 mm SPERRHOLZ)</text>
  <text x="105" y="19" font-family="sans-serif" font-size="2.6" text-anchor="middle" fill="#0000ff">ROT = Schnittlinie (Cut) | SCHWARZ = Gravur (Engrave) | BLAU = Ringmarkierung (Score)</text>

  <!-- Tokens Raster -->
  ${a4SvgTokens}
</svg>
`;

fs.writeFileSync(path.join(OUTPUT_DIR, 'RV_Quest_Complete_Tokens_A4_LaserSheet.svg'), A4_LASER_SHEET_SVG, 'utf8');

// -------------------------------------------------------------
// 3. Interaktive HTML-Vorschau generieren
// -------------------------------------------------------------
console.log('Erzeuge interaktive HTML-Vorschau...');

let cardsHtml = '';
for (const [key, def] of Object.entries(ICONS)) {
  cardsHtml += `
    <div class="token-card">
      <div class="svg-wrapper">
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <circle cx="50" cy="50" r="48.5" fill="#fcfaf2" stroke="#dc2626" stroke-width="2" />
          <circle cx="50" cy="50" r="43" fill="none" stroke="#2563eb" stroke-width="1.2" />
          ${def.svg.trim()}
        </svg>
      </div>
      <div class="token-title">${def.name}</div>
      <div class="token-badge badge-${def.category}">${def.category.toUpperCase()}</div>
      <a class="download-link" href="token_${key}.svg" download>⬇ SVG herunterladen</a>
    </div>
  `;
}

const HTML_PREVIEW = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>RV_Quest — 20 mm Holz-Tokens (SVG Vektorgrafiken)</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: #181512;
      color: #f3ece1;
      margin: 0;
      padding: 30px;
    }
    h1 {
      margin-top: 0;
      color: #f1d08a;
      font-size: 24pt;
    }
    p {
      color: #bbb;
      line-height: 1.5;
      max-width: 900px;
    }
    .laser-legend {
      display: flex;
      gap: 20px;
      background: #25201b;
      padding: 15px 20px;
      border-radius: 8px;
      margin-bottom: 30px;
      border: 1px solid #443a32;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 10pt;
    }
    .color-pill {
      width: 20px;
      height: 12px;
      border-radius: 3px;
    }
    .btn-sheet {
      display: inline-block;
      background: #8c2d19;
      color: white;
      text-decoration: none;
      padding: 12px 24px;
      border-radius: 6px;
      font-weight: bold;
      margin-bottom: 35px;
      transition: background 0.2s;
    }
    .btn-sheet:hover {
      background: #b91c1c;
    }
    .token-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 24px;
    }
    .token-card {
      background: #25201b;
      border: 1px solid #3c332b;
      border-radius: 10px;
      padding: 20px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: transform 0.15s, border-color 0.15s;
    }
    .token-card:hover {
      transform: translateY(-3px);
      border-color: #f1d08a;
    }
    .svg-wrapper {
      width: 110px;
      height: 110px;
      background: #fff;
      border-radius: 50%;
      box-shadow: 0 4px 14px rgba(0,0,0,0.5);
      margin-bottom: 15px;
      padding: 8px;
      box-sizing: border-box;
    }
    .token-title {
      font-size: 11pt;
      font-weight: bold;
      color: #fff;
      min-height: 40px;
      margin-bottom: 8px;
    }
    .token-badge {
      display: inline-block;
      font-size: 7.5pt;
      font-weight: 700;
      letter-spacing: 0.8px;
      padding: 3px 8px;
      border-radius: 12px;
      margin-bottom: 12px;
    }
    .badge-door { background: #3b2818; color: #f1d08a; border: 1px solid #784d28; }
    .badge-hero { background: #1e3a5f; color: #93c5fd; border: 1px solid #2563eb; }
    .badge-monster { background: #4c1d24; color: #fca5a5; border: 1px solid #b91c1c; }
    .badge-damage { background: #5a1a1a; color: #f87171; border: 1px solid #dc2626; }
    .badge-condition { background: #451a03; color: #fcd34d; border: 1px solid #d97706; }
    .badge-prop { background: #1c3829; color: #86efac; border: 1px solid #16a34a; }
    .download-link {
      font-size: 8.5pt;
      color: #f1d08a;
      text-decoration: none;
      padding: 6px 12px;
      border: 1px solid #5a4b3d;
      border-radius: 4px;
      transition: background 0.15s;
    }
    .download-link:hover {
      background: #3b322a;
    }
  </style>
</head>
<body>

  <h1>🪵 RV_Quest — 20 mm Holz-Tokens (Vektor-SVGs)</h1>
  <p>
    Alle 74 benötigten Holz-Tokens für Wohnmobil-Tabletop im präzisen <strong>20 mm Vektor-Format</strong>.
    Vollständig vorkonfiguriert für Laser-Software (LightBurn, xTool Creative Space, Glowforge, LaserGRBL).
  </p>

  <div class="laser-legend">
    <div class="legend-item">
      <div class="color-pill" style="background: #dc2626;"></div>
      <span><strong>ROT (#ff0000):</strong> Vektor-Schnittkante (Cut) Ø 20 mm</span>
    </div>
    <div class="legend-item">
      <div class="color-pill" style="background: #2563eb;"></div>
      <span><strong>BLAU (#0000ff):</strong> Vektor-Anriss (Score / Innenring)</span>
    </div>
    <div class="legend-item">
      <div class="color-pill" style="background: #000000; border: 1px solid #666;"></div>
      <span><strong>SCHWARZ (#000000):</strong> Raster-Flächengravur (Engrave)</span>
    </div>
  </div>

  <a class="btn-sheet" href="RV_Quest_Complete_Tokens_A4_LaserSheet.svg" download>
    🚀 Kompletten A4-Laserschnittbogen herunterladen (74 Tokens)
  </a>

  <div class="token-grid">
    ${cardsHtml}
  </div>

</body>
</html>
`;

fs.writeFileSync(path.join(OUTPUT_DIR, 'index.html'), HTML_PREVIEW, 'utf8');

console.log('Fertig! Alle SVGs und der A4 Bogen liegen in: ' + OUTPUT_DIR);
