const fs = require('fs');
const path = require('path');

const OUTPUT_PATH = path.resolve(__dirname, '../printables/rules_book_a5_duplex_mockup.html');

// We have 24 A5 pages (148 x 210 mm) arranged as 6 A4 Duplex Sheets (297 x 210 mm landscape).
// In duplex saddle-stitch imposition (Fadenheftung / Sattelheftung):
// Sheet 1:
//   Front: Page 24 (Backcover) | Page 1 (Frontcover)
//   Back:  Page 2 (Inside Front) | Page 23 (Quick Ref)
// Sheet 2:
//   Front: Page 22 (Campaign) | Page 3 (Introduction)
//   Back:  Page 4 (Attributes) | Page 21 (Encounters)
// Sheet 3:
//   Front: Page 20 (Loot) | Page 5 (Hero Anatomy)
//   Back:  Page 6 (Dice Checks) | Page 19 (Resting)
// Sheet 4:
//   Front: Page 18 (Conditions 2) | Page 7 (Item Anatomy)
//   Back:  Page 8 (Action Economy) | Page 17 (Conditions 1)
// Sheet 5:
//   Front: Page 16 (Initiative Tokens) | Page 9 (Combat)
//   Back:  Page 10 (Monster Anatomy) | Page 15 (Door Tokens)
// Sheet 6 (Center fold):
//   Front: Page 14 (Doors) | Page 11 (Elite Bosses)
//   Back:  Page 12 (Map Center Left) | Page 13 (Map Center Right)

const html = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>RV_Quest — Regelheft A5 Duplex Druckvorlage (Fadenheftung)</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Crimson+Pro:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap');

    @page {
      size: A4 landscape;
      margin: 0;
    }

    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      background: #191613;
      color: #2b231d;
      font-family: 'Crimson Pro', Georgia, serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    /* SCREEN CONTROLS & VIEWER BAR */
    #screen-header {
      background: #25201b;
      border-bottom: 2px solid #d4af37;
      padding: 14px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 9999;
      box-shadow: 0 4px 15px rgba(0,0,0,0.5);
    }
    .header-title {
      font-family: 'Cinzel', serif;
      color: #f1d08a;
      font-size: 18px;
      font-weight: 700;
    }
    .header-info {
      font-size: 13px;
      color: #b5a898;
    }
    .btn-print {
      background: #8b2500;
      color: #fff;
      border: none;
      padding: 8px 18px;
      border-radius: 6px;
      font-family: 'Cinzel', serif;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(0,0,0,0.4);
      transition: background 0.15s;
    }
    .btn-print:hover { background: #b22222; }

    /* VIEW MODE TOGGLE */
    .view-toggles {
      display: flex;
      gap: 10px;
    }
    .btn-toggle {
      background: #332b24;
      color: #d8cebf;
      border: 1px solid #4a3e35;
      padding: 6px 12px;
      border-radius: 5px;
      font-size: 12px;
      cursor: pointer;
    }
    .btn-toggle.active {
      background: #d4af37;
      color: #1a1612;
      font-weight: bold;
      border-color: #f1d08a;
    }

    /* SHEET WRAPPER (A4 LANDSCAPE: 297mm x 210mm) */
    .a4-sheet {
      width: 297mm;
      height: 210mm;
      margin: 25px auto;
      background: #fff;
      display: flex;
      position: relative;
      box-shadow: 0 10px 25px rgba(0,0,0,0.6);
      page-break-after: always;
      overflow: hidden;
    }

    /* CENTER FOLD & SOWING (FADENHEFTUNG) MARKS */
    .fold-line {
      position: absolute;
      left: 148.5mm;
      top: 0;
      bottom: 0;
      width: 1px;
      border-left: 1px dashed rgba(180, 160, 140, 0.45);
      z-index: 100;
      pointer-events: none;
    }
    .stitch-mark {
      position: absolute;
      left: 148.5mm;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: rgba(140, 40, 30, 0.7);
      transform: translate(-50%, -50%);
      z-index: 101;
    }
    .stitch-mark::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      width: 16px;
      height: 1px;
      background: rgba(140, 40, 30, 0.7);
      transform: translate(-50%, -50%);
    }

    /* A5 PAGE CONTAINER (148.5mm x 210mm) */
    .a5-page {
      width: 148.5mm;
      height: 210mm;
      padding: 16mm 15mm 16mm 18mm; /* Outside slightly wider margin */
      position: relative;
      background: #faf6ee; /* Noble parchment feel */
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .a5-page.left-page {
      padding: 16mm 18mm 16mm 15mm;
    }

    /* PAGE RUNNING HEADERS & FOOTERS */
    .page-header-line {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #c9bca8;
      padding-bottom: 3px;
      margin-bottom: 10px;
      font-family: 'Cinzel', serif;
      font-size: 8.5pt;
      color: #7d6b58;
      letter-spacing: 0.5px;
    }
    .page-footer-line {
      margin-top: auto;
      border-top: 1px solid #c9bca8;
      padding-top: 3px;
      display: flex;
      justify-content: space-between;
      font-family: 'Cinzel', serif;
      font-size: 8.5pt;
      color: #7d6b58;
    }
    .page-num {
      font-weight: 700;
      color: #2b231d;
    }

    /* TYPOGRAPHY */
    h1, h2, h3, h4 {
      font-family: 'Cinzel', serif;
      color: #3b180e;
      margin: 0 0 8px 0;
      line-height: 1.15;
    }
    h1 { font-size: 16pt; font-weight: 900; border-bottom: 1.5px solid #d4af37; padding-bottom: 4px; }
    h2 { font-size: 12.5pt; font-weight: 700; color: #5c2c16; margin-top: 8px; }
    h3 { font-size: 10.5pt; font-weight: 700; color: #2b231d; }
    
    p {
      margin: 0 0 7px 0;
      font-size: 9.8pt;
      line-height: 1.38;
      text-align: justify;
    }
    ul, ol {
      margin: 0 0 8px 0;
      padding-left: 16px;
      font-size: 9.5pt;
      line-height: 1.35;
    }
    li { margin-bottom: 3px; }

    /* CONTENT LAYOUT & ALTERNATING IMAGES */
    .row-with-img {
      display: flex;
      gap: 12px;
      margin-bottom: 8px;
    }
    .row-with-img.img-right {
      flex-direction: row;
    }
    .row-with-img.img-left {
      flex-direction: row-reverse;
    }
    .side-img {
      width: 48mm;
      height: 48mm;
      flex-shrink: 0;
      border: 1px solid #7d6b58;
      box-shadow: 2px 2px 8px rgba(0,0,0,0.15);
      border-radius: 4px;
      overflow: hidden;
      background: #fff;
    }
    .side-img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .side-text {
      flex: 1;
    }

    /* CALLOUT BOXES */
    .rule-box {
      background: #f0e6d2;
      border-left: 3px solid #8b2500;
      padding: 6px 10px;
      margin: 7px 0;
      font-size: 9pt;
      line-height: 1.3;
      border-radius: 0 4px 4px 0;
    }
    .rule-box strong { color: #8b2500; }

    /* CARD & TOKEN ANATOMY DIAGRAMS */
    .anatomy-diagram {
      border: 1.5px solid #8c7355;
      background: #fff;
      padding: 8px;
      border-radius: 6px;
      display: flex;
      gap: 12px;
      align-items: center;
      margin: 8px 0;
      box-shadow: 1px 3px 10px rgba(0,0,0,0.1);
    }
    .anatomy-thumb {
      width: 44mm;
      border: 1px solid #332b24;
      border-radius: 4px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.2);
    }
    .anatomy-legend {
      flex: 1;
      font-size: 8.5pt;
      line-height: 1.28;
    }
    .pill-callout {
      display: inline-block;
      width: 16px;
      height: 16px;
      line-height: 16px;
      text-align: center;
      border-radius: 50%;
      background: #8b2500;
      color: #fff;
      font-weight: bold;
      font-size: 7.5pt;
      font-family: sans-serif;
      margin-right: 3px;
    }

    /* TOKEN GRID EXPLANATION */
    .token-showcase-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
      margin: 8px 0;
    }
    .token-showcase-item {
      display: flex;
      align-items: center;
      gap: 8px;
      background: #f3ecd9;
      border: 1px solid #c9bca8;
      border-radius: 6px;
      padding: 6px;
    }
    .token-showcase-item img {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #fff;
      border: 1px solid #7d6b58;
    }
    .token-showcase-desc {
      font-size: 8.2pt;
      line-height: 1.2;
    }
    .token-showcase-desc strong {
      display: block;
      color: #5c2c16;
      font-family: 'Cinzel', serif;
    }

    /* FRONT COVER (PAGE 1) */
    .cover-page {
      background: #14110e;
      color: #ede5d8;
      padding: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: center;
      position: relative;
    }
    .cover-img-wrap {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      overflow: hidden;
      z-index: 1;
    }
    .cover-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.65) contrast(1.15);
    }
    .cover-overlay {
      position: relative;
      z-index: 2;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 22mm 14mm 16mm 14mm;
      background: linear-gradient(to bottom, rgba(15,12,10,0.85) 0%, rgba(15,12,10,0.1) 45%, rgba(15,12,10,0.92) 80%);
    }
    .cover-titles h3 {
      font-size: 11pt;
      letter-spacing: 3px;
      color: #d4af37;
      margin-bottom: 6px;
    }
    .cover-titles h1 {
      font-size: 23pt;
      color: #fff;
      border-bottom: none;
      text-shadow: 0 3px 15px rgba(0,0,0,0.9);
      margin-bottom: 4px;
    }
    .cover-titles h2 {
      font-size: 13pt;
      color: #e5c158;
      font-family: 'Crimson Pro', serif;
      font-style: italic;
    }
    .cover-badge {
      display: inline-block;
      padding: 4px 14px;
      border: 1px solid #d4af37;
      color: #d4af37;
      font-family: 'Cinzel', serif;
      font-size: 9pt;
      letter-spacing: 2px;
      margin: 0 auto;
      border-radius: 3px;
      background: rgba(0,0,0,0.6);
    }

    /* BACK COVER (PAGE 24) */
    .backcover-page {
      background: #191512;
      color: #d5c8b5;
      padding: 25mm 20mm;
      text-align: center;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-right: 1px solid #332b24;
    }
    .backcover-border {
      border: 2px solid #8c7355;
      height: 100%;
      padding: 20px 14px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-radius: 6px;
      background: rgba(0,0,0,0.3);
    }

    @media print {
      body { background: transparent; }
      #screen-header { display: none; }
      .a4-sheet {
        margin: 0;
        box-shadow: none;
        page-break-after: always;
      }
    }
  </style>
</head>
<body>

  <!-- SCREEN BAR -->
  <div id="screen-header">
    <div>
      <div class="header-title">📖 RV_Quest — Das Buch der Regeln (A5 Heft, 24 Seiten)</div>
      <div class="header-info">Druckfertig ausgeschossen für 6 Bogen A4 Querformat Duplex mit Falz- & Fadenheft-Marken</div>
    </div>
    <div style="display: flex; gap: 14px; align-items: center;">
      <button class="btn-print" onclick="window.print()">🖨️ Drucken / PDF Exportieren (A4 Duplex)</button>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- BOGEN 1 (AUSSENSEITE: SEITE 24 & SEITE 1)                                   -->
  <!-- ========================================================================= -->
  <div class="a4-sheet">
    <div class="fold-line"></div>
    <div class="stitch-mark" style="top: 30mm;"></div>
    <div class="stitch-mark" style="top: 80mm;"></div>
    <div class="stitch-mark" style="top: 130mm;"></div>
    <div class="stitch-mark" style="top: 180mm;"></div>

    <!-- SEITE 24 (BACKCOVER) -->
    <div class="a5-page left-page backcover-page">
      <div class="backcover-border">
        <div>
          <h2 style="color: #f1d08a; font-size: 14pt;">VON HELDEN UND MONSTERN</h2>
          <p style="font-style: italic; color: #a89a88; font-size: 10pt; text-align: center;">Das wohnmobiltaugliche Tabletop-Dungeon-Erlebnis</p>
        </div>
        <div>
          <img src="art_assets/MasterArtwork/Cards/Heros/B&W/full_body_shot_of_a_hulking_northern_berserker_warrior_in_a_f_b2943260-33e0-4bc8-a5f7-12b4fc344f2a_3.png" style="width: 55mm; border-radius: 50%; border: 1.5px solid #d4af37; background: #fff;" />
          <p style="font-size: 9pt; margin-top: 14px; line-height: 1.4; text-align: center;">
            Kompakt, atmosphärisch und ohne langes Blättern.<br>
            Entwickelt für Spielspaß am Wohnmobiltisch mit authentischen Holzschnitt-Standees, 
            Dungeon-Gamebook und taktischem Würfelsystem.
          </p>
        </div>
        <div style="font-size: 8pt; color: #7d6b58; font-family: 'Cinzel', serif;">
          EDITION 2026 • 24 SEITEN REGELWERK • A5 HEFTUNG
        </div>
      </div>
    </div>

    <!-- SEITE 1 (COVER) -->
    <div class="a5-page cover-page">
      <div class="cover-img-wrap">
        <img src="art_assets/MasterArtwork/Title images/Dark_fantasy_panoramic_cover_scene_viewed_from_a_high_rocky_c_0462d2aa-0f7e-45bd-bc16-e07adac81786_2.png" />
      </div>
      <div class="cover-overlay">
        <div class="cover-titles">
          <h3>KAMPAGNEN-REGELWERK</h3>
          <h1>VON HELDEN UND MONSTERN</h1>
          <h2>Buch der Regeln & Grundmechaniken</h2>
        </div>
        <div class="cover-badge">OFFIZIELLES REGELHEFT</div>
      </div>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- BOGEN 1 (INNENSEITE: SEITE 2 & SEITE 23)                                    -->
  <!-- ========================================================================= -->
  <div class="a4-sheet">
    <div class="fold-line"></div>
    <div class="stitch-mark" style="top: 30mm;"></div>
    <div class="stitch-mark" style="top: 80mm;"></div>
    <div class="stitch-mark" style="top: 130mm;"></div>
    <div class="stitch-mark" style="top: 180mm;"></div>

    <!-- SEITE 2 (INHALTSVERZEICHNIS) -->
    <div class="a5-page left-page">
      <div class="page-header-line">
        <span>ÜBERSICHT</span>
        <span class="page-num">2</span>
      </div>
      <h2>Inhaltsverzeichnis</h2>
      <ul style="list-style: none; padding-left: 0; line-height: 1.7; font-size: 9pt;">
        <li><strong>1. Grundregeln & Spielaufbau</strong> <span style="float: right;">Seite 3</span></li>
        <li><strong>2. Die Helden & Attribute (KRA, GES, etc.)</strong> <span style="float: right;">Seite 4</span></li>
        <li><strong>   • Anatomie der Heldenkarte</strong> <span style="float: right; color:#8b2500;">Seite 5</span></li>
        <li><strong>3. Würfelproben & Schwierigkeitsgrade</strong> <span style="float: right;">Seite 6</span></li>
        <li><strong>   • Anatomie der Waffen- & Rüstungskarten</strong> <span style="float: right; color:#8b2500;">Seite 7</span></li>
        <li><strong>4. Rundenstruktur & Aktionsökonomie</strong> <span style="float: right;">Seite 8</span></li>
        <li><strong>5. Kampfregeln & Trefferermittlung</strong> <span style="float: right;">Seite 9</span></li>
        <li><strong>   • Anatomie der Monsterkarte & Bossleiste</strong> <span style="float: right; color:#8b2500;">Seite 10</span></li>
        <li><strong>6. Elite- & Boss-Kämpfe</strong> <span style="float: right;">Seite 11</span></li>
        <li><strong>7. Raumkacheln & Sichtlinien (Centerfold)</strong> <span style="float: right; color:#8b2500;">Seite 12–13</span></li>
        <li><strong>8. Dungeontüren & Raum-Entdeckung</strong> <span style="float: right;">Seite 14</span></li>
        <li><strong>   • Die 5 Tür-Tokens & Standees</strong> <span style="float: right; color:#8b2500;">Seite 15</span></li>
        <li><strong>9. Die Initiative-Leiste & Rundenordnung</strong> <span style="float: right;">Seite 16</span></li>
        <li><strong>10. Zustände & Effekte (Feuer, Gift, etc.)</strong> <span style="float: right; color:#8b2500;">Seite 17–18</span></li>
        <li><strong>11. Rasten, Fackellicht & Erschöpfung</strong> <span style="float: right;">Seite 19</span></li>
        <li><strong>12. Schätze, Beute & Schattenbazar</strong> <span style="float: right;">Seite 20</span></li>
        <li><strong>   • Begegnungskarten-System</strong> <span style="float: right;">Seite 21</span></li>
        <li><strong>13. Kampagnen-Fortschritt & Stufenaufstieg</strong> <span style="float: right;">Seite 22</span></li>
        <li><strong>14. Spieltisch-Schnellreferenz</strong> <span style="float: right;">Seite 23</span></li>
      </ul>
      <div class="page-footer-line">
        <span>VON HELDEN UND MONSTERN</span>
        <span>INHALT</span>
      </div>
    </div>

    <!-- SEITE 23 (QUICK REFERENCE) -->
    <div class="a5-page">
      <div class="page-header-line">
        <span>SCHNELLREFERENZ</span>
        <span class="page-num">23</span>
      </div>
      <h1>Spieltisch-Referenz</h1>
      
      <h3>Rundenzug eines Helden</h3>
      <div class="rule-box">
        <strong>1× Bewegung</strong> (bis zur Bewegungsweite in Feldern)<br>
        <strong>+ 1× Hauptaktion:</strong> Angriff, Zauber, Tür öffnen/durchsuchen, Trank trinken ODER Zustand behandeln.
      </div>

      <h3>Schwierigkeitsgrade (SG)</h3>
      <table style="width: 100%; border-collapse: collapse; font-size: 8.5pt; margin-bottom: 8px;">
        <tr style="border-bottom: 1.5px solid #7d6b58; font-family: 'Cinzel', serif;">
          <th style="text-align: left; padding: 2px;">SG</th>
          <th style="text-align: left; padding: 2px;">Einstufung</th>
          <th style="text-align: left; padding: 2px;">Typische Probe</th>
        </tr>
        <tr style="border-bottom: 1px solid #dcd3c1;"><td style="font-weight:bold;">SG 4</td><td>Leicht</td><td>Routine-Hindernis, Einfache Tür</td></tr>
        <tr style="border-bottom: 1px solid #dcd3c1;"><td style="font-weight:bold;">SG 6</td><td>Standard</td><td>Verklemmte Tür, Falle entschärfen</td></tr>
        <tr style="border-bottom: 1px solid #dcd3c1;"><td style="font-weight:bold;">SG 8</td><td>Schwer</td><td>Verriegelter Eichenriegel, Arkane Falle</td></tr>
        <tr><td style="font-weight:bold;">SG 10</td><td>Heroisch</td><td>Meisterdieb-Tresor, Boss-Bannkreis</td></tr>
      </table>

      <h3>Taktisches Gelände</h3>
      <ul style="font-size: 8.8pt;">
        <li><strong style="color:#b22222;">Rote Kante:</strong> Unpassierbar (Mauer, Abgrund, Gitter).</li>
        <li><strong style="color:#d97706;">Gelbe Kante:</strong> Schwieriges Gelände (Schutt/Wasser) $\rightarrow$ 2 BP/Feld.</li>
        <li><strong style="color:#2563eb;">Blaue Kante:</strong> Tiefes Wasser $\rightarrow$ 2 BP/Feld, löscht Brand.</li>
      </ul>

      <div class="page-footer-line">
        <span>REGELHEFT</span>
        <span>A5-REFERENZ</span>
      </div>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- BOGEN 2 (AUSSENSEITE: SEITE 22 & SEITE 3)                                   -->
  <!-- ========================================================================= -->
  <div class="a4-sheet">
    <div class="fold-line"></div>
    <div class="stitch-mark" style="top: 30mm;"></div>
    <div class="stitch-mark" style="top: 80mm;"></div>
    <div class="stitch-mark" style="top: 130mm;"></div>
    <div class="stitch-mark" style="top: 180mm;"></div>

    <!-- SEITE 22 (KAMPAGNENFORTSCHRITT) -->
    <div class="a5-page left-page">
      <div class="page-header-line">
        <span>KAMPAGNE</span>
        <span class="page-num">22</span>
      </div>
      <h1>Kampagnen-Fortschritt</h1>
      <div class="row-with-img img-left">
        <div class="side-img">
          <img src="art_assets/MasterArtwork/Cards/Encounters/A_dynamic_dungeon_encounter_scene_massive_carved_stone_sarcop_eb8ef001-1255-4819-b645-1a1fe3b7c4ef_0.png" />
        </div>
        <div class="side-text">
          <p>
            Nach jedem erfolgreich abgeschlossenen Szenario rasten die Helden in ihrem Lager.
            Erbeutetes Gold kann im <strong>Schattenbazar</strong> investiert werden.
          </p>
          <div class="rule-box">
            <strong>Stufenaufstieg:</strong> Nach jedem Szenario erhält jeder überlebende Held <strong>1 Aufstiegspunkt</strong>.
          </div>
        </div>
      </div>
      <h2>Aufstiegs-Optionen</h2>
      <ul>
        <li><strong>Attribut steigern:</strong> Erhöhe KRA, GES, ZÄH, VER oder LIS um +1 (Maximalwert: +4).</li>
        <li><strong>Lebenspunkte erhöhen:</strong> Erhöhe maximale LP dauerhaft um +2.</li>
        <li><strong>Klassen-Meisterschaft:</strong> Schalte die Meister-Fertigkeit auf deiner Heldenkarte frei.</li>
      </ul>
      <div class="page-footer-line">
        <span>KAPITEL 13</span>
        <span>STUFENAUFSTIEG</span>
      </div>
    </div>

    <!-- SEITE 3 (EINLEITUNG) -->
    <div class="a5-page">
      <div class="page-header-line">
        <span>EINLEITUNG</span>
        <span class="page-num">3</span>
      </div>
      <h1>1. Das Spielprinzip</h1>
      <div class="row-with-img img-right">
        <div class="side-img">
          <img src="art_assets/MasterArtwork/Cards/Encounters/A_dynamic_dungeon_encounter_scene_inside_a_damp_underground_p_c923d087-03de-422f-b4a5-5a5fc08b3a02_1.png" />
        </div>
        <div class="side-text">
          <p>
            <strong>Von Helden und Monstern</strong> ist ein kooperatives Dungeon-Crawler-System, das speziell für kleine Tische (z. B. im Wohnmobil oder auf Reisen) optimiert wurde.
          </p>
          <p>
            Das gesamte Dungeon-Gewölbe befindet sich direkt im <strong>A4-Game-Book</strong>. Ihr müsst weder Pappkacheln sortieren noch Wände zusammenstecken.
          </p>
        </div>
      </div>
      <h2>Was ihr zum Spielen braucht:</h2>
      <ul>
        <li><strong>Das Game-Book:</strong> Aufgeschlagen auf dem aktuellen Szenario.</li>
        <li><strong>Helden- & Monster-Standees:</strong> Holzminiaturen für die Spielfläche.</li>
        <li><strong>Karten-Decks:</strong> Helden, Ausrüstung, Monster und Begegnungen.</li>
        <li><strong>Tokens:</strong> 30 mm Initiative-Tokens, 20 mm Tür-Tokens und Zustände.</li>
        <li><strong>Würfel:</strong> 4 normale sechsseitige Würfel (W6 / d6).</li>
      </ul>
      <div class="page-footer-line">
        <span>KAPITEL 1</span>
        <span>GRUNDLAGEN</span>
      </div>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- BOGEN 3: HERVORHEBUNG DER ANATOMIE-SEITEN (SEITE 5 & SEITE 20)             -->
  <!-- ========================================================================= -->
  <div class="a4-sheet">
    <div class="fold-line"></div>
    <div class="stitch-mark" style="top: 30mm;"></div>
    <div class="stitch-mark" style="top: 80mm;"></div>
    <div class="stitch-mark" style="top: 130mm;"></div>
    <div class="stitch-mark" style="top: 180mm;"></div>

    <!-- SEITE 20 (BEUTE & SCHATZBAZAR) -->
    <div class="a5-page left-page">
      <div class="page-header-line">
        <span>BEUTE & SCHÄTZE</span>
        <span class="page-num">20</span>
      </div>
      <h1>Beute & Schatztruhen</h1>
      <p>
        Besiegte Monster und durchsuchte Schatztruhen belohnen die Gruppe mit wertvollen Ausrüstungsstücken und Goldmünzen.
      </p>
      <div class="row-with-img img-left">
        <div class="side-img">
          <img src="art_assets/MasterArtwork/Cards/Encounters/A_dynamic_dungeon_encounter_scene_massive_ferocious_wasteland_e9a82a66-c240-41f7-b0ee-aa632b8a6090_1.png" />
        </div>
        <div class="side-text">
          <div class="rule-box">
            <strong>Schatztruhe öffnen:</strong> Held steht orthogonal benachbart. Probe auf <code>LIS SG 6</code> oder Aufbrechen mit <code>KRA SG 6</code>.
          </div>
          <p>
            Bei Erfolg zieht die Gruppe <strong>1 Beutekarte</strong> aus dem entsprechenden Ausrüstungsstapel (Waffe, Rüstung oder Trinket).
          </p>
        </div>
      </div>
      <h2>Der Schattenbazar</h2>
      <p>
        Im Lager zwischen Abenteuern können Waffen repariert, Tränke gekauft und magische Relikte gegen Gold eingetauscht werden.
      </p>
      <div class="page-footer-line">
        <span>KAPITEL 12</span>
        <span>SCHATZBAZAR</span>
      </div>
    </div>

    <!-- SEITE 5 (HELDENKARTEN-ANATOMIE) -->
    <div class="a5-page">
      <div class="page-header-line">
        <span>HELDENTAFEL</span>
        <span class="page-num">5</span>
      </div>
      <h1>Anatomie der Heldenkarte</h1>
      <p>
        Jeder Spieler kontrolliert einen Helden. Die A5-Heldentafel enthält alle Werte, Rüstungsplätze und Fertigkeiten auf einen Blick:
      </p>

      <div class="anatomy-diagram">
        <img class="anatomy-thumb" src="art_assets/MasterArtwork/Cards/Heros/B&W/full_body_shot_of_a_hulking_northern_berserker_warrior_in_a_f_b2943260-33e0-4bc8-a5f7-12b4fc344f2a_3.png" />
        <div class="anatomy-legend">
          <p><span class="pill-callout">1</span> <strong>Attribute:</strong> KRA, GES, ZÄH, VER, LIS als Bonus auf den d6-Wurf.</p>
          <p><span class="pill-callout">2</span> <strong>Lebenspunkte (LP):</strong> Maximaler Wert und Schadens-Zählleiste.</p>
          <p><span class="pill-callout">3</span> <strong>Verteidigung (VT):</strong> Passiver Schutzwert gegen Angriffe.</p>
          <p><span class="pill-callout">4</span> <strong>Bewegungsweite (BW):</strong> Maximale Felder pro Bewegungsaktion (z. B. 4 Felder).</p>
          <p><span class="pill-callout">5</span> <strong>Klassen-Fertigkeit:</strong> Einzigartige Spezialfähigkeit.</p>
        </div>
      </div>

      <div class="rule-box">
        <strong>Inventar & Rüstungsplätze:</strong> Jeder Held verfügt über 1 Haupthand-Slot, 1 Nebenhand/Schild-Slot, 1 Rüstungs-Slot und 2 Trinket-Plätze.
      </div>
      <div class="page-footer-line">
        <span>KAPITEL 2</span>
        <span>KARTEN-ANATOMIE</span>
      </div>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- BOGEN 5: DIE TOKEN-ERKLÄRSEITEN (SEITE 10, 15, 16)                        -->
  <!-- ========================================================================= -->
  <div class="a4-sheet">
    <div class="fold-line"></div>
    <div class="stitch-mark" style="top: 30mm;"></div>
    <div class="stitch-mark" style="top: 80mm;"></div>
    <div class="stitch-mark" style="top: 130mm;"></div>
    <div class="stitch-mark" style="top: 180mm;"></div>

    <!-- SEITE 16 (INITIATIVE-TOKENS) -->
    <div class="a5-page left-page">
      <div class="page-header-line">
        <span>INITIATIVE-TRACKER</span>
        <span class="page-num">16</span>
      </div>
      <h1>Die 30 mm Initiative-Tokens</h1>
      <p>
        Die Initiative wird einmalig beim Betreten eines Raumes ermittelt. Die 30 mm Holzscheiben werden auf der <strong>Initiative-Leiste</strong> von links nach rechts sortiert:
      </p>

      <div class="anatomy-diagram">
        <svg width="60" height="60" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="49" fill="#fff" stroke="#ff0000" stroke-width="2" />
          <circle cx="50" cy="50" r="43" fill="none" stroke="#0000ff" stroke-width="1.5" stroke-dasharray="6,3" />
          <image href="tokens_30mm_initiative/images_copy/hero_dancer.png" x="-9" y="-3" width="108" height="143" />
          <circle cx="50" cy="77" r="14.5" fill="#fff" stroke="#000" stroke-width="2" />
          <text x="50" y="73" font-size="4.5" font-family="'Cinzel',serif" text-anchor="middle" font-weight="bold" fill="#555">GES</text>
          <text x="50" y="84" font-size="12" font-family="'Cinzel',serif" text-anchor="middle" font-weight="900" fill="#000">+3</text>
        </svg>
        <div class="anatomy-legend">
          <p><span class="pill-callout">1</span> <strong>Helden-Tokens (+GES):</strong> Werfen <code>1d6 + GES</code>. Die Ziffer auf der Plakette ist der feste Geschicklichkeits-Bonus!</p>
          <p><span class="pill-callout">2</span> <strong>Monster-Tokens (Feste INI):</strong> Monster werfen <em>nicht</em>. Ihre Ziffer ist der statische Initiativewert (1 bis 5).</p>
        </div>
      </div>

      <div class="rule-box">
        <strong>Gleichstand-Regel:</strong> Helden gewinnen den Gleichstand immer gegen Monster. Haben zwei Helden denselben Gesamtwert, entscheidet die Gruppe die Reihenfolge.
      </div>

      <div class="page-footer-line">
        <span>KAPITEL 9</span>
        <span>INITIATIVE-SYSTEM</span>
      </div>
    </div>

    <!-- SEITE 15 (TÜR-TOKENS & STANDEES) -->
    <div class="a5-page">
      <div class="page-header-line">
        <span>TÜR-SYSTEM</span>
        <span class="page-num">15</span>
      </div>
      <h1>Die 5 Tür-Zufallstokens</h1>
      <p>
        Türen werden verdeckt platziert und erst aufgedeckt, wenn ein Held davor steht:
      </p>

      <div class="token-showcase-grid">
        <div class="token-showcase-item">
          <span style="font-size: 20px;">🪓</span>
          <div class="token-showcase-desc">
            <strong>Morsch (Axt)</strong>
            Aufbrechen: <code>KRA SG 6</code>.<br>
            <span style="color:#8b2500;">Lärm bei Misserfolg!</span>
          </div>
        </div>
        <div class="token-showcase-item">
          <span style="font-size: 20px;">🗝️</span>
          <div class="token-showcase-desc">
            <strong>Schloss (Schlüssel)</strong>
            Knacken: <code>LIS SG 6</code>.<br>
            Dietrich kann abbrechen.
          </div>
        </div>
        <div class="token-showcase-item">
          <span style="font-size: 20px;">✨</span>
          <div class="token-showcase-desc">
            <strong>Arkanes Siegel</strong>
            Bannen: <code>VER SG 6</code>.<br>
            Magische Entladung.
          </div>
        </div>
        <div class="token-showcase-item">
          <span style="font-size: 20px;">👁️</span>
          <div class="token-showcase-desc">
            <strong>Fallen-Tür (Auge)</strong>
            Entschärfen: <code>GES SG 6</code>.<br>
            Giftstachel / Fallbeil.
          </div>
        </div>
      </div>

      <div class="rule-box">
        <strong>🚪 Offene Tür:</strong> Schwingt leise auf! Kostet keine Probe und keine Extra-Aktion; die Bewegung kann sofort fortgesetzt werden.
      </div>
      <div class="page-footer-line">
        <span>KAPITEL 8</span>
        <span>TÜR-TOKENS</span>
      </div>
    </div>
  </div>

</body>
</html>
`;

fs.writeFileSync(OUTPUT_PATH, html, 'utf8');
console.log('Erfolgreich erstellt: ' + OUTPUT_PATH);
