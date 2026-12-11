const fs = require('fs');
const path = require('path');
const { processChromaPng } = require('./chroma_processor');

const WORKSPACE_ROOT = path.resolve(__dirname, '..');
const PRINTABLES_DIR = path.join(WORKSPACE_ROOT, 'printables');
const ART_ASSETS_DIR = path.join(PRINTABLES_DIR, 'art_assets');
const MASTER_FURNITURE_DIR = path.join(ART_ASSETS_DIR, 'MasterArtwork', 'Map furniture');
const MASTER_TILES_DIR = path.join(ART_ASSETS_DIR, 'MasterArtwork', 'Map tiles');
const PROCESSED_FURNITURE_DIR = path.join(ART_ASSETS_DIR, 'processed_furniture');

function ensureFurnitureProcessed(filename) {
  const src = path.join(MASTER_FURNITURE_DIR, filename);
  const dest = path.join(PROCESSED_FURNITURE_DIR, filename);
  if (!fs.existsSync(dest) && fs.existsSync(src)) {
    processChromaPng(src, dest);
  }
  return path.relative(PRINTABLES_DIR, dest).replace(/\\/g, '/');
}

function getTileRelativePath(filename) {
  const full = path.join(MASTER_TILES_DIR, filename);
  return path.relative(PRINTABLES_DIR, full).replace(/\\/g, '/');
}

/**
 * CSS-Styles für das gesamte Buch inklusive Cinematic Cover (Option 2)
 */
function getGameBookCSS() {
  return `
  @import url('https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,500;0,700;1,400&family=Cinzel:wght@700;900&family=Cinzel+Decorative:wght@700&display=swap');

  @page {
    size: 210mm 297mm;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  body {
    margin: 0;
    padding: 0;
    font-family: 'Cinzel', 'Georgia', 'Times New Roman', serif;
    background-color: #1a1a1a;
    color: #1a1612;
  }
  .a4-sheet {
    width: 210mm;
    height: 297mm;
    page-break-after: always;
    background: #fbf8f1;
    position: relative;
    overflow: hidden;
    margin: 0 auto 30px auto;
    box-shadow: 0 6px 24px rgba(0,0,0,0.6);
  }
  @media print {
    body { background: none; }
    .a4-sheet { margin: 0; box-shadow: none; }
  }
  .square-page {
    width: 210mm;
    height: 210mm;
    position: relative;
    padding: 12mm 15mm;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .square-page.map-page {
    padding: 15mm;
    justify-content: center;
    align-items: center;
  }

  /* Cover-Seite (Cinematic Option 2) */
  .cover-page {
    width: 210mm;
    height: 210mm;
    position: relative;
    overflow: hidden;
    background-color: #1a1614;
  }
  .cover-bg {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background-size: cover;
    background-position: center;
    filter: brightness(0.96) contrast(1.08);
  }
  .cinematic-overlay-container {
    position: absolute;
    top: 0; left: 0;
    width: 100%;
    padding-top: 14mm;
    padding-bottom: 26mm;
    z-index: 10;
    text-align: center;
    background: linear-gradient(180deg, rgba(8, 6, 5, 0.88) 0%, rgba(8, 6, 5, 0.5) 55%, rgba(8, 6, 5, 0) 100%);
  }
  .cinematic-roof {
    font-family: 'Cinzel', serif;
    font-size: 8pt;
    font-weight: 700;
    color: #d4af37;
    letter-spacing: 3.5px;
    text-transform: uppercase;
    text-shadow: 0 2px 6px rgba(0,0,0,0.9), 0 0 10px rgba(212, 175, 55, 0.35);
    margin-bottom: 2mm;
  }
  .cinematic-title {
    font-family: 'Cinzel', serif;
    font-size: 16pt;
    font-weight: 900;
    color: #ffffff;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    margin: 0 14mm;
    line-height: 1.22;
    text-shadow: 0 3px 10px rgba(0,0,0,0.95), 0 0 20px rgba(0,0,0,0.9);
  }
  .cinematic-subtitle {
    font-family: 'Alegreya', 'Georgia', serif;
    font-size: 10pt;
    font-style: italic;
    color: #f1dfc5;
    margin-top: 2.5mm;
    letter-spacing: 0.8px;
    text-shadow: 0 2px 6px rgba(0,0,0,0.9);
  }

  .cut-off-zone {
    position: absolute;
    top: 210mm;
    left: 0;
    width: 210mm;
    height: 87mm;
    border-top: 1.5px dashed #8b7355;
    background: transparent;
    pointer-events: none;
  }
  .map-container {
    position: relative;
    border: 3px solid #2d241c;
    box-shadow: 0 8px 24px rgba(0,0,0,0.55);
    background-color: #2b2723;
    overflow: hidden;
  }
  /* Nahtlose Rand-Anpassung für vertikale Doppel-Maps (Hauptkarte oben, Flügel unten angehängt) */
  .map-container.seamless-top {
    border-bottom: none !important;
    box-shadow: 0 6px 18px rgba(0,0,0,0.4) !important;
  }
  .map-container.seamless-bottom {
    border-top: none !important;
    box-shadow: 0 6px 18px rgba(0,0,0,0.4) !important;
  }
  /* Klebe- & Ausrichtungsmarken im weißen Druckerrand (vollständig außerhalb von Map & Wrapper) */
  .join-marker-top {
    position: absolute;
    bottom: 4mm;
    left: 50%;
    transform: translateX(-50%);
    background: #fbf8f1;
    border: 1.5px solid #8c2d19;
    color: #8c2d19;
    padding: 2.5px 8px;
    font-size: 7.5pt;
    font-weight: bold;
    border-radius: 3px;
    letter-spacing: 0.5px;
    pointer-events: none;
    z-index: 25;
    white-space: nowrap;
    box-shadow: 0 1px 4px rgba(0,0,0,0.15);
  }
  .join-marker-bottom {
    position: absolute;
    top: 4mm;
    left: 50%;
    transform: translateX(-50%);
    background: #fbf8f1;
    border: 1.5px solid #8c2d19;
    color: #8c2d19;
    padding: 2.5px 8px;
    font-size: 7.5pt;
    font-weight: bold;
    border-radius: 3px;
    letter-spacing: 0.5px;
    pointer-events: none;
    z-index: 25;
    white-space: nowrap;
    box-shadow: 0 1px 4px rgba(0,0,0,0.15);
  }
  /* Ausklapp-Kartenflügel (Fold-Out Flap nach unten) - ZENTRIERT mit sicherem Druckerrand */
  .square-page.map-page.foldout-page {
    padding: 15mm !important;
    justify-content: center !important;
    align-items: center !important;
  }
  .foldout-wrapper {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .tape-hinge-guide {
    position: absolute;
    top: -16mm; /* Liegt direkt oberhalb der oberen Außenkante des 180mm Rasters */
    left: 0;
    width: 100%;
    height: 15mm;
    border: 1.5px dashed #8c2d19;
    border-bottom: 2px solid #8c2d19;
    background: rgba(140, 45, 25, 0.08);
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    text-align: center;
    color: #8c2d19;
    font-size: 6.8pt;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.8px;
  }
  .map-viewport {
    position: relative;
    width: 100%;
    height: 100%;
  }
  .map-tile-bg {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background-size: cover;
    background-position: center;
    filter: brightness(0.95) contrast(1.1);
  }
  .props-layer {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    pointer-events: none;
  }
  .prop-artwork {
    position: absolute;
    filter: drop-shadow(0 5px 8px rgba(0,0,0,0.85));
  }
  .prop-artwork img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }
  .tactical-svg {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    pointer-events: none;
  }
  .page-header-badge {
    font-family: 'Segoe UI', sans-serif;
    font-size: 8.5pt;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: #8c2d19;
    font-weight: bold;
    margin-bottom: 2mm;
  }
  h1 {
    margin: 0 0 2mm 0;
    font-size: 15.5pt;
    line-height: 1.2;
    color: #241a10;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    border-bottom: 2px solid #8c2d19;
    padding-bottom: 1.5mm;
  }
  .story-flavor {
    font-style: italic;
    font-size: 8.8pt;
    line-height: 1.35;
    color: #4a3828;
    background: rgba(140, 45, 25, 0.05);
    border-left: 3px solid #8c2d19;
    padding: 2.2mm 3.2mm;
    margin-bottom: 3mm;
  }
  h2 {
    font-size: 10pt;
    margin: 0 0 1.2mm 0;
    color: #5c1d11;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    border-bottom: 1px solid #d4c5b2;
    padding-bottom: 0.6mm;
  }
  .scenario-section {
    margin-bottom: 3.8mm;
  }
  p, ul {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    font-size: 8.6pt;
    line-height: 1.42;
    color: #2b221a;
    margin: 0 0 1.8mm 0;
  }
  ul {
    padding-left: 5mm;
    margin-bottom: 1.8mm;
  }
  li {
    margin-bottom: 1.1mm;
  }
  code {
    background: #eadecc;
    padding: 1px 4px;
    border-radius: 3px;
    font-weight: bold;
    font-size: 8.5pt;
    color: #5c1d11;
  }
  .legend-box {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2mm;
    background: #ede3d1;
    border: 1px solid #c9b79c;
    border-radius: 4px;
    padding: 2mm 2.5mm;
    margin-top: auto;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    font-size: 7.5pt;
  }
  .legend-item {
    display: flex;
    align-items: center;
    gap: 1.8mm;
  }
  .legend-color {
    width: 13px;
    height: 13px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .impassable-legend {
    background: rgba(220, 38, 38, 0.35);
    border: 2px solid #dc2626;
  }
  .amber-legend {
    background: rgba(217, 119, 6, 0.35);
    border: 2px solid #d97706;
  }
  .water-legend {
    background: rgba(37, 99, 235, 0.35);
    border: 2px solid #2563eb;
  }
  .wall-legend {
    background: #3a322d;
    border: 2px solid #1a1614;
  }
  .page-number {
    position: absolute;
    bottom: 3.5mm;
    right: 6mm;
    font-family: 'Cinzel', serif;
    font-size: 9pt;
    font-weight: 700;
    color: rgba(43, 35, 29, 0.65);
    z-index: 50;
    pointer-events: none;
  }
  .cover-page .page-number {
    color: rgba(241, 208, 138, 0.85);
    text-shadow: 0 1px 4px rgba(0,0,0,0.9);
  }
  `;
}

/**
 * Erzeugt eine dynamische Cover-Seite im freigegebenen Cinematic Gold Look (Option 2)
 */
function renderCinematicCoverPage(data) {
  let imageRel = data.imageFile;
  if (!imageRel.includes('/') && !imageRel.includes('\\')) {
    imageRel = 'art_assets/MasterArtwork/Title images/' + data.imageFile;
  }
  imageRel = imageRel.replace(/\\/g, '/');

  return `
<div class="a4-sheet">
  <div class="cover-page">
    <div class="cover-bg" style="background-image: url('${imageRel}');"></div>
    <div class="cinematic-overlay-container">
      ${data.roof ? `<div class="cinematic-roof">${data.roof}</div>` : ''}
      <h1 class="cinematic-title">${data.title}</h1>
      ${data.subtitle ? `<div class="cinematic-subtitle">${data.subtitle}</div>` : ''}
    </div>
    ${data.pageNumber ? `<div class="page-number">${data.pageNumber}</div>` : ''}
  </div>
  <div class="cut-off-zone"></div>
</div>
  `;
}

/**
 * Erzeugt eine Standard-Textseite (Vorderseite eines Bogens)
 */
function renderScenarioTextPage(data) {
  let sectionsHtml = '';
  data.sections.forEach(sec => {
    sectionsHtml += `
      <div class="scenario-section">
        <h2>${sec.title}</h2>
        ${sec.content}
      </div>
    `;
  });

  const legendHtml = data.hideLegend ? '' : `
    <div class="legend-box">
      <div class="legend-item"><div class="legend-color impassable-legend"></div><span><strong>Rot:</strong> Wand/Block</span></div>
      <div class="legend-item"><div class="legend-color amber-legend"></div><span><strong>Gelb:</strong> Schutt (2 BP)</span></div>
      <div class="legend-item"><div class="legend-color water-legend"></div><span><strong>Blau:</strong> Wasser (2 BP)</span></div>
      <div class="legend-item"><div class="legend-color wall-legend"></div><span><strong>Dunkel:</strong> Mauer</span></div>
    </div>
  `;

  return `
<div class="a4-sheet">
  <div class="square-page">
    <div>
      <div class="page-header-badge">${data.campaignHeader || 'Szenario'}</div>
      <h1>${data.roomTitle}</h1>

      <div class="story-flavor">
        ${data.storyFlavor}
      </div>

      ${sectionsHtml}
    </div>

    ${legendHtml}
    ${data.pageNumber ? `<div class="page-number">${data.pageNumber}</div>` : ''}
  </div>

  <div class="cut-off-zone"></div>
</div>
  `;
}

/**
 * Erzeugt eine maßgeschneiderte Map-Seite (Rückseite eines Bogens)
 */
function renderScenarioMapPage(data) {
  const containerW = data.cols * 30; // 30 mm pro Rasterfeld
  const containerH = data.rows * 30;
  const extraClass = data.seamless ? ` ${data.seamless}` : '';
  const joinMarker = data.seamless === 'seamless-top' ? `<div class="join-marker-top">👇 Untere Kante mit Ausklapp-Flügel [A] verbinden</div>` : '';
  
  let propsHtml = '';
  (data.props || []).forEach(p => {
    const processedRel = ensureFurnitureProcessed(p.file);
    propsHtml += `
      <div class="prop-artwork" style="left: ${p.left}; top: ${p.top}; width: ${p.width}; height: ${p.height}; transform: translate(-50%, -50%); z-index: ${p.zIndex || 8};">
        <img src="${processedRel}" alt="${p.alt || 'Möbel'}">
      </div>
    `;
  });

  const tileRel = getTileRelativePath(data.tileFile);

  return `
<div class="a4-sheet">
  <div class="square-page map-page">
    ${joinMarker}
    <div class="map-container${extraClass}" style="width: ${containerW}mm; height: ${containerH}mm;">
      <div class="map-viewport">
        <div class="map-tile-bg" style="background-image: url('${tileRel}');"></div>
        <div class="props-layer">
          ${propsHtml}
        </div>
        ${data.svgOverlay}
      </div>
    </div>
    ${data.pageNumber ? `<div class="page-number">${data.pageNumber}</div>` : ''}
  </div>

  <div class="cut-off-zone"></div>
</div>
  `;
}

/**
 * Erzeugt einen Ausklapp-Kartenflügel (Fold-Out Flap nach unten mit Buchbinder-Tape Klebelasche)
 */
function renderScenarioFoldOutPage(data) {
  const containerW = data.cols * 30; // 30 mm pro Rasterfeld (z.B. 6 Spalten = 180 mm)
  const containerH = data.rows * 30;
  const extraClass = data.seamless ? ` ${data.seamless}` : ' seamless-bottom';
  const joinMarker = `<div class="join-marker-bottom">👆 Obere Kante hier an Hauptkarte [A] anfügen</div>`;
  
  let propsHtml = '';
  (data.props || []).forEach(p => {
    const processedRel = ensureFurnitureProcessed(p.file);
    propsHtml += `
      <div class="prop-artwork" style="left: ${p.left}; top: ${p.top}; width: ${p.width}; height: ${p.height}; transform: translate(-50%, -50%); z-index: ${p.zIndex || 8};">
        <img src="${processedRel}" alt="${p.alt || 'Möbel'}">
      </div>
    `;
  });

  const tileRel = getTileRelativePath(data.tileFile);

  return `
<div class="a4-sheet">
  <div class="square-page map-page foldout-page">
    ${joinMarker}
    <div class="foldout-wrapper">
      <div class="tape-hinge-guide">
        ✂ 15 mm Klebelasche für Buchbinder-Tape (Hier obere Kante anfügen)
      </div>
      <div class="map-container${extraClass}" style="width: ${containerW}mm; height: ${containerH}mm;">
        <div class="map-viewport">
          <div class="map-tile-bg" style="background-image: url('${tileRel}');"></div>
          <div class="props-layer">
            ${propsHtml}
          </div>
          ${data.svgOverlay}
        </div>
      </div>
    </div>
    ${data.pageNumber ? `<div class="page-number">${data.pageNumber}</div>` : ''}
  </div>

  <div class="cut-off-zone"></div>
</div>
  `;
}

module.exports = {
  getGameBookCSS,
  renderCinematicCoverPage,
  renderScenarioTextPage,
  renderScenarioMapPage,
  renderScenarioFoldOutPage,
  ensureFurnitureProcessed,
  getTileRelativePath
};
