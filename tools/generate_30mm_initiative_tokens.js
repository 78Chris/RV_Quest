/**
 * generate_30mm_initiative_tokens.js
 * 
 * Generiert 30 mm runde Holz-Initiative-Tokens für Laser-Gravur & -Schnitt:
 * - 4 Helden mit Portrait & Geschicklichkeits-Modifikator (+GES: +1, +3, +2, +1)
 * - 12 Monster mit Portrait & festem Initiative-Wert (INI: 1 bis 5)
 * 
 * WICHTIG:
 * - Die Originalbilder in MasterArtwork bleiben 100% UNBERÜHRT und unverändert.
 * - Bilder werden via SVG <clipPath> und <image> hochauflösend als Kopf-/Brust-Portrait ausgeschnitten.
 * - Standard Laser-Farben:
 *   - ROT (#ff0000)   = Laserschnitt (Ø 30 mm Außenkante)
 *   - BLAU (#0000ff)  = Vector Score / Zierring (2.0 mm Einzug)
 *   - SCHWARZ (#0000) = Gravur des Charakters & der Initiative-Plakette
 */

const fs = require('fs');
const path = require('path');
const CROPS = require('./token_crops.js');

const WORKSPACE_ROOT = path.resolve(__dirname, '..');
const PRINTABLES_DIR = path.join(WORKSPACE_ROOT, 'printables');
const OUTPUT_DIR = path.join(PRINTABLES_DIR, 'tokens_30mm_initiative');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images_copy');

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
if (!fs.existsSync(IMAGES_DIR)) fs.mkdirSync(IMAGES_DIR, { recursive: true });

// Source Directories
const MONSTER_SRC_DIR = path.join(PRINTABLES_DIR, 'art_assets', 'MasterArtwork', 'Monsters', 'B&W');
const HERO_SRC_DIR = path.join(PRINTABLES_DIR, 'art_assets', 'MasterArtwork', 'Cards', 'Heros', 'B&W');

// Roster definitions with custom crop settings tailored for head & chest framing
const CHARACTERS = [
  // ==========================================
  // 4 HELDEN (Initiative = 1d6 + GES)
  // ==========================================
  {
    id: 'hero_berserker',
    name: 'Nordland-Berserker',
    type: 'hero',
    badgeText: '+1',
    badgeLabel: 'GES',
    srcDir: HERO_SRC_DIR,
    fileFilter: 'northern_berserker',
    crop: CROPS.hero_berserker
  },
  {
    id: 'hero_dancer',
    name: 'Elfische Kriegstänzerin',
    type: 'hero',
    badgeText: '+3',
    badgeLabel: 'GES',
    srcDir: HERO_SRC_DIR,
    fileFilter: 'blade_dancer',
    crop: CROPS.hero_dancer
  },
  {
    id: 'hero_rogue',
    name: 'Goblin-Halsabschneider',
    type: 'hero',
    badgeText: '+2',
    badgeLabel: 'GES',
    srcDir: HERO_SRC_DIR,
    fileFilter: 'goblin_rogue',
    crop: CROPS.hero_rogue
  },
  {
    id: 'hero_mage',
    name: 'Magiegelehrte',
    type: 'hero',
    badgeText: '+1',
    badgeLabel: 'GES',
    srcDir: HERO_SRC_DIR,
    fileFilter: 'female_arcane_scholar_mage',
    crop: CROPS.hero_mage
  },

  // ==========================================
  // 12 MONSTER (Feste Initiative INI: X)
  // ==========================================
  {
    id: 'monster_goblin_scout',
    name: 'Goblin-Späher',
    type: 'monster',
    badgeText: '4',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'goblin_scout_warrior',
    crop: CROPS.monster_goblin_scout
  },
  {
    id: 'monster_goblin_archer',
    name: 'Goblin-Bogenschütze',
    type: 'monster',
    badgeText: '3',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'goblin_archer_crouching',
    crop: CROPS.monster_goblin_archer
  },
  {
    id: 'monster_skeleton_warrior',
    name: 'Skelettkrieger',
    type: 'monster',
    badgeText: '2',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'skeleton_warr',
    crop: CROPS.monster_skeleton_warrior
  },
  {
    id: 'monster_bone_marksman',
    name: 'Skelett-Scharfschütze',
    type: 'monster',
    badgeText: '3',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'skeleton_archer',
    crop: CROPS.monster_bone_marksman
  },
  {
    id: 'monster_giant_spider',
    name: 'Riesenspinne',
    type: 'monster',
    badgeText: '4',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'giant_monstrous_spider',
    crop: CROPS.monster_giant_spider
  },
  {
    id: 'monster_wasteland_worg',
    name: 'Ödland-Worg / Alpha',
    type: 'monster',
    badgeText: '4',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'wasteland_worg',
    crop: CROPS.monster_wasteland_worg
  },
  {
    id: 'monster_crypt_guardian',
    name: 'Grabunhold (Dun-Karr)',
    type: 'monster',
    badgeText: '3',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'colossal_undead_giant_zombie',
    crop: CROPS.monster_crypt_guardian
  },
  {
    id: 'monster_void_cultist',
    name: 'Kultist des Schattens',
    type: 'monster',
    badgeText: '2',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'dark_void_cultist_sorcerer',
    crop: CROPS.monster_void_cultist
  },
  {
    id: 'monster_carrion_ghoul',
    name: 'Moor-Ghul',
    type: 'monster',
    badgeText: '1',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'feral_carrion_ghoul',
    crop: CROPS.monster_carrion_ghoul
  },
  {
    id: 'monster_wight_champion',
    name: 'Todesritter von Mor-Goth',
    type: 'monster',
    badgeText: '3',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'wight_champio',
    crop: CROPS.monster_wight_champion
  },
  {
    id: 'monster_blood_golem',
    name: 'Blutgolem',
    type: 'monster',
    badgeText: '2',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'blood_golem',
    crop: CROPS.monster_blood_golem
  },
  {
    id: 'monster_lich_king',
    name: 'Lich-König Malakor (Boss)',
    type: 'monster',
    badgeText: '5',
    badgeLabel: 'INI',
    srcDir: MONSTER_SRC_DIR,
    fileFilter: 'lich_king_Malakor',
    crop: CROPS.monster_lich_king
  }
];

// 1. Copy source files safely to destination folder with clean normalized names
console.log('Kopiere Ausgangsbilder sicher in Ausgabeverzeichnis...');
CHARACTERS.forEach(char => {
  const files = fs.readdirSync(char.srcDir);
  const match = files.find(f => f.includes(char.fileFilter));
  if (!match) {
    throw new Error(`Konnte Quelldatei für ${char.name} mit Filter ${char.fileFilter} nicht finden!`);
  }
  const srcPath = path.join(char.srcDir, match);
  const ext = path.extname(match);
  const destName = `${char.id}${ext}`;
  const destPath = path.join(IMAGES_DIR, destName);
  
  // Safe copy (preserves original untouched)
  fs.copyFileSync(srcPath, destPath);
  char.copiedFileName = destName;
  char.base64Data = `data:image/png;base64,${fs.readFileSync(destPath).toString('base64')}`;
});

// Helper: Generiert ein Token als SVG-Inhalt (Viewbox 0 0 100 100 für Ø 30 mm)
function generateTokenSvgContent(char, useBase64 = false, clipIdPrefix = 'clip') {
  const imgSrc = useBase64 ? char.base64Data : `images_copy/${char.copiedFileName}`;
  const badgeBorderColor = '#000000';
  const badgeBgColor = '#ffffff';

  return `
  <!-- SCHNITTKANTE (ROT): Ø 30 mm (r = 49 auf 100x100) -->
  <circle cx="50" cy="50" r="49" fill="#ffffff" stroke="#ff0000" stroke-width="0.8" />

  <!-- SCORE-RING (BLAU): 1.8 mm Sicherheitsabstand nach innen (r = 43) -->
  <circle cx="50" cy="50" r="43" fill="none" stroke="#0000ff" stroke-width="0.6" stroke-dasharray="8,3" />

  <!-- GRAVUR-BEREICH (SCHWARZ) MIT KREIS-CLIP -->
  <g clip-path="url(#${clipIdPrefix}-${char.id})">
    <image href="${imgSrc}" x="${char.crop.x}" y="${char.crop.y}" width="${char.crop.width}" height="${char.crop.height}" preserveAspectRatio="xMidYMin slice" />
  </g>

  <!-- INITIATIVE-PLAKETTE AM UNTEREN RAND -->
  <g transform="translate(50, 77)">
    <!-- Weißer Hintergrund zur Abdeckung des Portraits -->
    <circle cx="0" cy="0" r="14.5" fill="${badgeBgColor}" stroke="${badgeBorderColor}" stroke-width="2" />
    <circle cx="0" cy="0" r="12" fill="none" stroke="#0000ff" stroke-width="0.5" />
    
    <!-- Mini-Label oben (GES / INI) -->
    <text x="0" y="-5" font-family="'Cinzel', 'Georgia', serif" font-size="4.2" font-weight="bold" text-anchor="middle" fill="#555555" letter-spacing="0.5">${char.badgeLabel}</text>
    
    <!-- Große Initiative-Zahl zentriert -->
    <text x="0" y="7" font-family="'Cinzel', 'Georgia', serif" font-size="12" font-weight="900" text-anchor="middle" fill="#000000">${char.badgeText}</text>
  </g>
  `;
}

// 2. Einzel-SVGs exportieren (Ø 30 mm, skalierbar)
console.log('Erzeuge einzelne 30 mm SVGs...');
CHARACTERS.forEach(char => {
  const singleSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="30mm" height="30mm" viewBox="0 0 100 100">
  <defs>
    <clipPath id="clip-${char.id}">
      <circle cx="50" cy="50" r="43" />
    </clipPath>
  </defs>
  ${generateTokenSvgContent(char, true, 'clip')}
</svg>
`;
  fs.writeFileSync(path.join(OUTPUT_DIR, `token_30mm_${char.id}.svg`), singleSvg, 'utf8');
});

// 3. A4 Laserschnitt-Bogen erzeugen (210 x 297 mm)
// Alle 16 Initiative-Tokens (4 Helden + 12 Monster)
// 30 mm Tokens mit 6 mm Stegabstand = 36 mm Raster (4 Spalten x 4 Zeilen = 144 x 144 mm)
console.log('Erzeuge A4-Laserschnittbogen für LightBurn / Lasercutter...');
const COLS = 4;
const STEP_MM = 38;
const START_X_MM = 48; // (210 - 3 * 38) / 2 = 48 mm
const START_Y_MM = 65; // rand oben

let sheetDefs = '';
let sheetTokens = '';

CHARACTERS.forEach((char, idx) => {
  const col = idx % COLS;
  const row = Math.floor(idx / COLS);
  const cxMm = START_X_MM + col * STEP_MM;
  const cyMm = START_Y_MM + row * STEP_MM;

  sheetDefs += `
    <clipPath id="sheet-clip-${char.id}">
      <circle cx="50" cy="50" r="43" />
    </clipPath>
  `;

  sheetTokens += `
    <!-- ${char.name} (30 mm) -->
    <g transform="translate(${cxMm - 15}, ${cyMm - 15}) scale(0.3)">
      <!-- SCHNITT (Rot) -->
      <circle cx="50" cy="50" r="49" fill="#ffffff" stroke="#ff0000" stroke-width="0.8" />
      <!-- SCORE (Blau) -->
      <circle cx="50" cy="50" r="43" fill="none" stroke="#0000ff" stroke-width="0.6" stroke-dasharray="8,3" />
      <!-- BILDGRAVUR -->
      <g clip-path="url(#sheet-clip-${char.id})">
        <image href="${char.base64Data}" x="${char.crop.x}" y="${char.crop.y}" width="${char.crop.width}" height="${char.crop.height}" preserveAspectRatio="xMidYMin slice" />
      </g>
      <!-- PLAKETTE -->
      <g transform="translate(50, 77)">
        <circle cx="0" cy="0" r="14.5" fill="#ffffff" stroke="#000000" stroke-width="2" />
        <circle cx="0" cy="0" r="12" fill="none" stroke="#0000ff" stroke-width="0.5" />
        <text x="0" y="-5" font-family="'Cinzel', 'Georgia', serif" font-size="4.2" font-weight="bold" text-anchor="middle" fill="#555555">${char.badgeLabel}</text>
        <text x="0" y="7" font-family="'Cinzel', 'Georgia', serif" font-size="12" font-weight="900" text-anchor="middle" fill="#000000">${char.badgeText}</text>
      </g>
      <!-- BESCHRIFTUNG UNTER DEM TOKEN FÜR LASER-ORIENTIERUNG -->
      <text x="50" y="108" font-family="sans-serif" font-size="6" text-anchor="middle" fill="#0000ff">${char.name}</text>
    </g>
  `;
});

const A4_SHEET_SVG = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 210 297">
  <!--
    RV_QUEST — 16x INITIATIVE-TOKENS (Ø 30 mm)
    4x Helden (+GES Modifikator) & 12x Monster (Statische INI 1 bis 5)
    Farbcodierung für Laser-Software:
      - ROT (#ff0000):   Vektor CUT (Laserschnitt Ø 30 mm)
      - BLAU (#0000ff):  Vektor SCORE (Zierlinie & Text)
      - SCHWARZ (#0000): Raster ENGRAVE (Portrait-Holzschnitt)
  -->
  <defs>
    ${sheetDefs}
  </defs>

  <rect x="0" y="0" width="210" height="297" fill="#ffffff" stroke="#cccccc" stroke-width="0.2" stroke-dasharray="2,2" />

  <!-- Header -->
  <text x="105" y="24" font-family="'Cinzel', 'Georgia', serif" font-size="5" font-weight="bold" text-anchor="middle" fill="#000000">RV_QUEST — 16× INITIATIVE-TOKENS (Ø 30 mm)</text>
  <text x="105" y="31" font-family="sans-serif" font-size="3" text-anchor="middle" fill="#0000ff">ROT = Laserschnitt (Ø 30 mm) | SCHWARZ = Portrait-Gravur | BLAU = Score-Ring</text>
  <text x="105" y="37" font-family="sans-serif" font-size="2.6" text-anchor="middle" fill="#555555">Helden: +GES-Bonus auf d6-Wurf | Monster: Feste Initiative für Rundenleiste</text>

  <!-- Tokens Grid -->
  ${sheetTokens}
</svg>
`;

fs.writeFileSync(path.join(OUTPUT_DIR, 'RV_Quest_Initiative_Tokens_30mm_A4_LaserSheet.svg'), A4_SHEET_SVG, 'utf8');

// 4. Interaktive HTML-Galerie für Browser-Inspektion
console.log('Erzeuge interaktive HTML-Galerie...');
let cardsHtml = '';
CHARACTERS.forEach(char => {
  cardsHtml += `
    <div class="token-card ${char.type}">
      <div class="svg-container">
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <defs>
            <clipPath id="html-clip-${char.id}">
              <circle cx="50" cy="50" r="43" />
            </clipPath>
          </defs>
          ${generateTokenSvgContent(char, true, 'html-clip')}
        </svg>
      </div>
      <div class="token-name">${char.name}</div>
      <div class="token-meta">
        <span class="badge-${char.type}">${char.type === 'hero' ? 'HELD' : 'MONSTER'}</span>
        <span class="badge-stat">${char.badgeLabel}: ${char.badgeText}</span>
      </div>
      <a class="btn-dl" href="token_30mm_${char.id}.svg" download>⬇ SVG herunterladen</a>
    </div>
  `;
});

const HTML_GALLERY = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>RV_Quest — 30 mm Initiative-Tokens (Holz)</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&display=swap');
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #171412;
      color: #ede5d8;
      margin: 0;
      padding: 30px 40px;
    }
    h1 {
      font-family: 'Cinzel', serif;
      color: #f1d08a;
      margin: 0 0 8px 0;
      font-size: 24pt;
    }
    p {
      color: #a89f91;
      max-width: 860px;
      line-height: 1.5;
    }
    .laser-legend {
      display: inline-flex;
      gap: 15px;
      background: #24201c;
      padding: 10px 18px;
      border-radius: 6px;
      border: 1px solid #3d352e;
      margin: 15px 0 25px 0;
      font-size: 11pt;
    }
    .legend-item { display: flex; align-items: center; gap: 8px; }
    .color-box { width: 14px; height: 14px; border-radius: 3px; }
    .box-cut { background: #ff0000; }
    .box-score { background: #0000ff; }
    .box-engrave { background: #ffffff; border: 1px solid #777; }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
      gap: 22px;
      margin-top: 20px;
    }
    .token-card {
      background: #201c18;
      border: 1px solid #3a322b;
      border-radius: 12px;
      padding: 18px 14px 14px 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: transform 0.15s ease, border-color 0.15s ease;
    }
    .token-card:hover {
      transform: translateY(-3px);
      border-color: #8c7355;
    }
    .token-card.hero {
      border-top: 3px solid #d4af37;
    }
    .token-card.monster {
      border-top: 3px solid #8b0000;
    }
    .svg-container {
      width: 140px;
      height: 140px;
      border-radius: 50%;
      background: #ede3d1;
      box-shadow: 0 6px 16px rgba(0,0,0,0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      margin-bottom: 12px;
    }
    .token-name {
      font-family: 'Cinzel', serif;
      font-size: 11pt;
      font-weight: 700;
      color: #f7ecd7;
      text-align: center;
      min-height: 28px;
      margin-bottom: 6px;
    }
    .token-meta {
      display: flex;
      gap: 8px;
      align-items: center;
      margin-bottom: 12px;
    }
    .badge-hero {
      background: #5c4415;
      color: #ffd700;
      padding: 2px 7px;
      border-radius: 4px;
      font-size: 8.5pt;
      font-weight: bold;
    }
    .badge-monster {
      background: #541717;
      color: #ff9999;
      padding: 2px 7px;
      border-radius: 4px;
      font-size: 8.5pt;
      font-weight: bold;
    }
    .badge-stat {
      background: #2d2620;
      color: #d1c7b8;
      padding: 2px 7px;
      border-radius: 4px;
      font-size: 8.5pt;
      border: 1px solid #4a3e34;
      font-weight: bold;
    }
    .btn-dl {
      display: inline-block;
      width: 100%;
      box-sizing: border-box;
      text-align: center;
      padding: 6px 0;
      background: #2c251f;
      color: #c4b5a0;
      border: 1px solid #473a2f;
      border-radius: 6px;
      text-decoration: none;
      font-size: 9pt;
      transition: background 0.15s, color 0.15s;
    }
    .btn-dl:hover {
      background: #473a2f;
      color: #ffffff;
    }
    .btn-sheet {
      display: inline-block;
      margin-top: 15px;
      padding: 10px 22px;
      background: #992222;
      color: #fff;
      text-decoration: none;
      font-weight: bold;
      border-radius: 6px;
      font-size: 11pt;
    }
    .btn-sheet:hover {
      background: #b52b2b;
    }
  </style>
</head>
<body>
  <h1>RV_Quest — 30 mm Initiative-Tokens (Holz)</h1>
  <p>
    Runde Holz-Tokens (Ø 30 mm) für die Initiative-Leiste oder Tisch-Reihenfolge.
    Erzeugt aus den hochauflösenden Schwarz-Weiß-Standee-Grafiken mit Kopf- und Brustfokus sowie Initiative-Werten.
  </p>

  <div class="laser-legend">
    <div class="legend-item"><div class="color-box box-cut"></div> <span><strong>Rot:</strong> Laserschnitt (Ø 30 mm Außenrand)</span></div>
    <div class="legend-item"><div class="color-box box-score"></div> <span><strong>Blau:</strong> Vektor-Score (Zierring & Text)</span></div>
    <div class="legend-item"><div class="color-box box-engrave"></div> <span><strong>Schwarz:</strong> Raster-Gravur (Portrait)</span></div>
  </div>

  <div>
    <a class="btn-sheet" href="RV_Quest_Initiative_Tokens_30mm_A4_LaserSheet.svg" download>⬇ Vollständigen A4-Laserschnittbogen herunterladen</a>
  </div>

  <div class="grid">
    ${cardsHtml}
  </div>
</body>
</html>
`;

fs.writeFileSync(path.join(OUTPUT_DIR, 'index.html'), HTML_GALLERY, 'utf8');

console.log('Erfolgreich abgeschlossen!');
console.log(`Ausgabeordner: ${OUTPUT_DIR}`);
console.log('- 16x Einzel-SVGs');
console.log('- 1x A4-Laserschnittbogen (RV_Quest_Initiative_Tokens_30mm_A4_LaserSheet.svg)');
console.log('- 1x Interaktive HTML-Galerie (index.html)');
