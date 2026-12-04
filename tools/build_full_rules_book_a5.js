/**
 * build_full_rules_book_a5.js
 * 
 * Generiert das vollständige 24-seitige A5 Regelheft (ausgeschossen auf 6x A4 Duplex Bögen):
 * - Ausgewogene, dichte Seitenausnutzung (kein halbleerer Raum mehr!).
 * - Echte CSS-Float Umfließung:
 *   - Linke Seiten (gerade Nummern): Bild OBEN LINKS (float: left) mit Textumfluss
 *   - Rechte Seiten (ungerade Nummern): Bild UNTEN RECHTS (float: right) mit Textumfluss
 * - Wunderschönes, stilvolles Inhaltsverzeichnis (TOC) auf Seite 2 mit Gliederung, Schmucklinien und Seitenzahlen.
 * - Fußzeile: "SEITE X" statt "KAPITEL X".
 * - Konkrete Midjourney-Prompts für alle Farb-Illustrationen.
 */

const fs = require('fs');
const path = require('path');

const OUTPUT_HTML = path.resolve(__dirname, '../printables/rules_book_a5_full.html');
const PROMPTS_MD = path.resolve(__dirname, '../printables/RULEBOOK_ILLUSTRATION_PROMPTS.md');
const ART_BASE_REL = 'art_assets/MasterArtwork/Rule%20book';
const ART_DIR_FS = path.resolve(__dirname, '../printables/art_assets/MasterArtwork/Rule book');

// Definition of all 24 pages with full, rich rules content to fill A5 pages comfortably
const PAGES = [
  // ==========================================
  // SEITE 1: TITELBILD (COVER)
  // ==========================================
  {
    num: 1,
    type: 'cover',
    title: 'VON HELDEN UND MONSTERN',
    subtitle: 'Das A4-Abenteuerbuch Kampagnensystem — Buch der Regeln',
    imgFile: 'epic_panoramic_dark_fantasy_book_cover_scene_of_exactly_four__e721a969-1dd0-482c-88a1-b58b445b25a7_3.png',
    prompt: '/imagine prompt: panoramic epic dark fantasy dungeon entrance scene, four heroic fantasy adventurers standing on a stone cliff overlooking a colossal subterranean dungeon portal bathed in warm torchlight, heavy carved granite archway, ancient ruins, hand-colored medieval woodcut style, bold clean black outlines, flat vibrant rich cell colors, atmospheric cinematic fantasy lighting, dramatic clouds and torch embers, retro dark fantasy aesthetic --ar 3:4 --v 6.1 --no text, watermarks, frames'
  },

  // ==========================================
  // SEITE 2: INHALTSVERZEICHNIS (TOC)
  // ==========================================
  {
    num: 2,
    type: 'toc',
    title: 'Inhaltsverzeichnis',
    runningHeader: 'ÜBERSICHT & INHALT',
    imgLayout: 'float-left',
    imgWidth: '68mm',
    imgHeight: '51mm',
    imgFile: 'atmospheric_scene_of_bearded_barbarian_warrior_and_human_fema_a0ca97b4-60b3-4738-bf90-0365b27c4146_2.png',
    prompt: 'atmospheric scene of an armored barbarian warrior and an attractive female human arcane mage with long black hair studying an ancient glowing illuminated parchment map in dim torchlight',
    imageDesc: 'Farbige Szene: Berserker und schwarzhaarige Magierin studieren im Fackelschein eine uralte leuchtende Pergamentkarte.',
    content: `
      <p style="font-style: italic; color: #5c2c16; margin-bottom: 5px; font-size: 9.2pt; line-height: 1.38; text-align: left;">
        Ein kompakter Leitfaden durch die Gewölbe, Kammern und Gefahren von <em>Von Helden und Monstern</em>.
      </p>
      <p style="font-size: 8.8pt; color: #4a3e35; line-height: 1.35; text-align: left; margin-bottom: 6px;">
        Alle Grundregeln, Proben, Kampfabläufe und Zustände sind hier übersichtlich gebündelt — ideal zum schnellen Nachschlagen direkt am Spieltisch.
      </p>

      <div class="toc-container" style="clear: both; padding-top: 2px;">
        <div class="toc-group" style="margin-bottom: 3px;">
          <div class="toc-group-title" style="font-size: 8.8pt;">TEIL I: GRUNDLAGEN & CHARAKTERE</div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">1. Das Spielprinzip & Spielmaterial</span><span class="toc-dots"></span><span class="toc-page">Seite 3</span></div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">2. Die fünf Attribute & Grundwerte</span><span class="toc-dots"></span><span class="toc-page">Seite 4</span></div>
          <div class="toc-row toc-sub" style="font-size: 8.7pt; line-height: 1.28;"><span class="toc-title">★ Heldentafel & Karten-Anatomie</span><span class="toc-dots"></span><span class="toc-page">Seite 5</span></div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">3. Würfelproben, Schwierigkeit & Probenmechanik</span><span class="toc-dots"></span><span class="toc-page">Seite 6</span></div>
          <div class="toc-row toc-sub" style="font-size: 8.7pt; line-height: 1.28;"><span class="toc-title">★ Ausrüstungskarten-Anatomie (Waffen & Rüstung)</span><span class="toc-dots"></span><span class="toc-page">Seite 7</span></div>
        </div>

        <div class="toc-group" style="margin-bottom: 3px;">
          <div class="toc-group-title" style="font-size: 8.8pt;">TEIL II: RUNDENABLAUF & KAMPF</div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">4. Rundenstruktur, Aktionen &amp; Magie</span><span class="toc-dots"></span><span class="toc-page">Seite 8</span></div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">5. Kampfregeln, Treffer & Monsterkampf</span><span class="toc-dots"></span><span class="toc-page">Seite 9</span></div>
          <div class="toc-row toc-sub" style="font-size: 8.7pt; line-height: 1.28;"><span class="toc-title">★ Monsterkarten-Anatomie & Verhaltensleiste</span><span class="toc-dots"></span><span class="toc-page">Seite 10</span></div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">6. Elitefeinde & Boss-Phasen</span><span class="toc-dots"></span><span class="toc-page">Seite 11</span></div>
          <div class="toc-row toc-sub" style="font-size: 8.7pt; line-height: 1.28;"><span class="toc-title">★ Taktischer Raumplan & Sichtlinien (Centerfold)</span><span class="toc-dots"></span><span class="toc-page">Seite 12–13</span></div>
        </div>

        <div class="toc-group" style="margin-bottom: 3px;">
          <div class="toc-group-title" style="font-size: 8.8pt;">TEIL III: ERKUNDUNG, SYSTEME & ZUSTÄNDE</div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">7. Dungeontüren & Nebel des Krieges</span><span class="toc-dots"></span><span class="toc-page">Seite 14</span></div>
          <div class="toc-row toc-sub" style="font-size: 8.7pt; line-height: 1.28;"><span class="toc-title">★ Die 5 Tür-Tokens & Standees im Detail</span><span class="toc-dots"></span><span class="toc-page">Seite 15</span></div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">8. Die Initiative-Leiste (Holz-Tracker)</span><span class="toc-dots"></span><span class="toc-page">Seite 16</span></div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">9. Zustände I: Brennend & Vergiftet</span><span class="toc-dots"></span><span class="toc-page">Seite 17</span></div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">10. Zustände II: Verlangsamt, Verborgen & Betäubt</span><span class="toc-dots"></span><span class="toc-page">Seite 18</span></div>
        </div>

        <div class="toc-group" style="margin-bottom: 0;">
          <div class="toc-group-title" style="font-size: 8.8pt;">TEIL IV: KAMPAGNE & ANHANG</div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">11. Kurze Rast, Fackellicht & Erschöpfung</span><span class="toc-dots"></span><span class="toc-page">Seite 19</span></div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">12. Beute, Schätze & der Schattenbazar</span><span class="toc-dots"></span><span class="toc-page">Seite 20</span></div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">13. Begegnungskarten & Event-System</span><span class="toc-dots"></span><span class="toc-page">Seite 21</span></div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">14. Kampagnenfortschritt & Narben</span><span class="toc-dots"></span><span class="toc-page">Seite 22</span></div>
          <div class="toc-row" style="font-size: 8.9pt; line-height: 1.3;"><span class="toc-title">15. Spieltisch-Schnellreferenz (Tabellen & SG)</span><span class="toc-dots"></span><span class="toc-page">Seite 23</span></div>
        </div>
      </div>
    `
  },

  // ==========================================
  // SEITE 3: DAS SPIELPRINZIP & SPIELMATERIAL
  // ==========================================
  {
    num: 3,
    type: 'content',
    title: '1. Das Spielprinzip',
    runningHeader: 'GRUNDLAGEN',
    imgFile: 'exactly_four_heroes_party_entering_dark_mossy_dungeon_hall_to_79e8ec53-2c23-475c-bacc-2e8b5a913e00_2.png',
    prompt: 'four diverse fantasy heroes entering a dark mossy dungeon hall with drawn weapons: male barbarian, blonde female elven blade dancer, sneaky male goblin rogue, female human mage with raven black hair holding a flaming torch',
    imageDesc: 'Farbige Szene: Die vier Helden (u. a. blonde Elfen-Kriegstänzerin & schwarzhaarige Magierin) betreten eine Halle.',
    content: `
      <p><strong>Von Helden und Monstern</strong> ist ein kooperatives Dungeon-Crawler-System für 1 bis 4 Spieler, das speziell für kompakte Spielflächen (wie z. B. am Wohnmobiltisch oder unterwegs) entwickelt wurde. Ihr steuert eine Gruppe wackerer Abenteurer, die gemeinsam uralte Grabkammern, feuchte Katakomben und eisige Nekropolen erkunden.</p>
      
      <h2>Das A4 Abenteuerbuch-Prinzip</h2>
      <p>Das Spielfeld muss nicht mühsam aus Dutzenden Pappkacheln zusammengesetzt werden: <strong>Die Gewölbe sind direkt in das Buch gedruckt!</strong> Jede Doppelseite präsentiert links die taktische Raumkarte (kalibriertes 30 mm Raster mit farbigen Hindernis-Markierungen) und rechts die Raumbeschreibung, Begegnungen und Sonderregeln. Sobald eine Tür durchschritten wird, blättert ihr einfach zur nächsten Doppelseite um.</p>

      <h2>Gemeinsam gegen das System</h2>
      <p>Das Spiel benötigt keinen menschlichen Spielleiter (Dungeon Master). Alle Monster, Fallen und Ereignisse agieren nach unmissverständlichen, leicht verständlichen Verhaltensregeln direkt von ihren Karten.</p>

      <h2>Spielmaterial im Überblick</h2>
      <ul>
        <li><strong>Das Abenteuerbuch:</strong> Schauplatz aller 5 Kampagnen-Szenarien.</li>
        <li><strong>Holz-Standees:</strong> 4 Helden, 12 Monster und 1 Tür-Standee für das Raster.</li>
        <li><strong>Karten-Decks:</strong> Heldenkarten (A5), Ausrüstung, Monster, Zauber & Ereignisse.</li>
        <li><strong>Laser-Tokens:</strong> Initiative-Tokens, Tür-Tokens und Zustands-Marker.</li>
        <li><strong>Würfel:</strong> 4 sechsseitige Standardwürfel (d6).</li>
      </ul>

      <div class="rule-box">
        <strong>Ziel eines Szenarios:</strong> Erreicht den Zielraum, bezwingt den dortigen Bossgegner oder erfüllt das Missionsziel, bevor alle Helden fallen oder die Fackeln erlöschen.
      </div>
    `
  },

  // ==========================================
  // SEITE 4: DIE HELDEN & DIE FÜNF ATTRIBUTE
  // ==========================================
  {
    num: 4,
    type: 'content',
    title: '2. Die fünf Attribute',
    runningHeader: 'HELDENWERTE',
    imgFile: 'towering_bearded_barbarian_berserker_in_furs_using_raw_muscle_3099e301-33ba-49d6-bd65-ca4094328ad4_3.png',
    prompt: 'muscular barbarian berserker using a heavy crowbar and raw strength to force open a jammed iron portcullis',
    imageDesc: 'Farbige Szene: Muskelbepackter Berserker stemmt mit purer Kraft ein verrostetes Fallgitter auf.',
    content: `
      <p>Jeder Held besitzt fünf Kernattribute, die seine Talente und körperlichen Fähigkeiten beschreiben. Der Attributswert (von <code>+0</code> bis <code>+3</code>) wird bei jeder entsprechenden Probe direkt auf den Würfelwurf aufgeschlagen:</p>
      
      <ul>
        <li><strong>KRA (Kraft):</strong> Körperliche Stärke, schwere Nahkampfwaffen (Äxte, Kriegshämmer), Türen mit Gewalt eintreten, schwere Felsbrocken und Fallgitter stemmen.</li>
        <li><strong>GES (Geschick):</strong> Akrobatik, Initiative beim Betreten von Räumen, Fernkampfwaffen (Bögen, Wurfmesser), Ausweichen und das rechtzeitige Entdecken von Fallen.</li>
        <li><strong>ZÄH (Zähigkeit):</strong> Konstitution, Gifte und Krankheiten überstehen, lodernden Bränden standhalten, schwere Plattenrüstungen tragen und Zähigkeits-Rettungswürfe.</li>
        <li><strong>VER (Verstand):</strong> Arkane Magie wirken, alte Runen und Bannkreise entziffern, magische Siegel unschädlich machen und mentale Willenskraft.</li>
        <li><strong>LIS (List):</strong> Schlösser mit Dietrichen knacken, lautloses Schleichen, Fallen entschärfen, Hinterhalte legen und Feilschen im Schattenbazar.</li>
      </ul>

      <h2>Lebenspunkte (LP) & Verteidigung (VT)</h2>
      <p><strong>Lebenspunkte (LP):</strong> Gibt an, wie viele Schadenspunkte der Held ertragen kann. Erreicht ein Held 0 LP, bricht er zusammen und ist kampfunfähig.<br>
      <strong>Verteidigung (VT):</strong> Der passive Schutzwert (Basis 4 bis 6 plus Rüstung und Schild). Erreicht ein gegnerischer Angriffswurf mindestens diesen Wert, trifft er den Helden.</p>

      <h2>Bewegungsweite (BW)</h2>
      <p>Gibt an, wie viele Felder sich der Held pro Bewegungsaktion auf dem Spielplan vorwärtsbewegen darf (üblicherweise 4 Felder; die flinke Kriegstänzerin besitzt 5 Felder).</p>
    `
  },

  // ==========================================
  // SEITE 5: HELDENTAFEL-ANATOMIE
  // ==========================================
  {
    num: 5,
    type: 'diagram',
    title: 'Anatomie der Heldentafel',
    runningHeader: 'KARTEN-ANATOMIE',
    imgLayout: 'bottom-center',
    imgWidth: '80mm',
    imgHeight: '60mm',
    imgFile: 'graceful_female_elven_blade_dancer_with_long_blonde_hair_and__d7328aaa-ebf6-4482-b7d4-9f898b58c4e9_2.png',
    prompt: 'graceful female elven blade dancer with long blonde hair and pointed ears leaping dynamically to parry an incoming spear thrust with curved twin scimitars in an ancient crypt',
    imageDesc: 'Farbige Szene: Blonde elfische Kriegstänzerin weicht geschmeidig mit Krummsäbeln einem Speerstoss aus.',
    content: `
      <p>Jeder Spieler führt eine A5-Heldentafel aus stabiler Pappe. Alle spielrelevanten Werte, Modifikatoren und Ausrüstungsplätze sind direkt im Blickfeld angeordnet:</p>
      
      <div class="anatomy-diagram" style="padding: 7px; gap: 10px;">
        <svg width="96" height="134" viewBox="0 0 100 140" style="border: 1.5px solid #7d6b58; background: #fff; border-radius: 4px; flex-shrink:0;">
          <rect x="5" y="5" width="90" height="130" fill="#faf6ee" stroke="#8b2500" stroke-width="1.5"/>
          <text x="50" y="19" font-family="'Cinzel',serif" font-size="7.5" font-weight="bold" text-anchor="middle" fill="#8b2500">HELDENTAFEL</text>
          <rect x="10" y="24" width="80" height="30" fill="#ede5d8" stroke="#7d6b58"/>
          <text x="50" y="42" font-size="6" text-anchor="middle" fill="#555">Porträt & Name</text>
          <rect x="10" y="58" width="80" height="22" fill="#fff" stroke="#c9bca8"/>
          <text x="18" y="72" font-size="5.8" font-weight="bold" fill="#8b2500">KRA</text>
          <text x="34" y="72" font-size="5.8" font-weight="bold" fill="#8b2500">GES</text>
          <text x="50" y="72" font-size="5.8" font-weight="bold" fill="#8b2500">ZÄH</text>
          <text x="66" y="72" font-size="5.8" font-weight="bold" fill="#8b2500">VER</text>
          <text x="82" y="72" font-size="5.8" font-weight="bold" fill="#8b2500">LIS</text>
          <rect x="10" y="84" width="80" height="46" fill="#ede5d8" stroke="#7d6b58"/>
          <text x="50" y="98" font-size="6" font-weight="bold" text-anchor="middle" fill="#333">Ausrüstungs-Slots</text>
          <text x="50" y="112" font-size="5" text-anchor="middle" fill="#666">Waffe • Schild • Rüstung • Trinkets</text>
          <text x="50" y="124" font-size="5" text-anchor="middle" fill="#8b2500">LP-Zählleiste: ① ② ③ ④ ⑤ ⑥ ⑦ ⑧ ⑨ ⑩</text>
        </svg>
        <div class="anatomy-legend" style="font-size: 8.4pt; line-height: 1.28;">
          <p><span class="pill-callout">1</span> <strong>Attribute:</strong> Feste Boni auf alle d6-Würfelwürfe (KRA, GES, ZÄH, VER, LIS).</p>
          <p><span class="pill-callout">2</span> <strong>LP-Zählleiste:</strong> Trackt aktuelle Lebenspunkte mit einem Marker oder Whiteboard-Stift.</p>
          <p><span class="pill-callout">3</span> <strong>Basis-Verteidigung (VT):</strong> Passive Abwehr, ergänzt durch angelegte Schilde und Rüstung.</p>
          <p><span class="pill-callout">4</span> <strong>Bewegungsweite (BW):</strong> Felder, die der Held pro Bewegungsphase zurücklegen darf.</p>
          <p><span class="pill-callout">5</span> <strong>Ausrüstungs-Plätze:</strong> 1 Haupthand (Waffe), 1 Nebenhand (Schild/Dolch), 1 Rüstung, 2 Trinkets.</p>
        </div>
      </div>

      <div class="rule-box">
        <strong>Rucksack-Begrenzung:</strong> Neben der angelegten Ausrüstung kann jeder Held maximal <strong>2 Tränke oder Relikte</strong> im Rucksack transportieren.
      </div>
    `
  },

  // ==========================================
  // SEITE 6: WÜRFELPROBEN & SCHWIERIGKEITSGRADE
  // ==========================================
  {
    num: 6,
    type: 'content',
    title: '3. Proben & Würfelsystem',
    runningHeader: 'WÜRFELSYSTEM',
    imgLayout: 'float-left',
    imgWidth: '64mm',
    imgHeight: '48mm',
    imgFile: 'small_green_goblin_rogue_in_leather_hood_kneeling_carefully_p_8e3f38f8-b179-4060-89b0-78242a0a67d2_0.png',
    prompt: 'cunning hooded goblin rogue kneeling on stone floor carefully disabling a tripwire trap with lockpicks',
    imageDesc: 'Farbige Szene: Goblin-Schurke kniet am Boden und entschärft hochkonzentriert einen Stolperdraht.',
    content: `
      <p>Alle Herausforderungen, Angriffe, Zauber und Rettungswürfe basieren auf einer einheitlichen Kernformel mit einem normalen sechsseitigen Würfel (d6):</p>
      
      <div class="rule-box" style="text-align: center; font-size: 10.5pt; padding: 6px;">
        <strong>Kernformel:</strong> <code>1d6 + Attribut ≥ SG</code>
      </div>
      
      <p>Erreicht oder übertrifft die Summe aus Würfelwurf und Attribut-Bonus den geforderten Schwierigkeitsgrad (SG), ist die Probe gelungen!</p>

      <h2>Die Schwierigkeitsgrade (SG) im Spiel</h2>
      <ul>
        <li><strong>SG 4 (Leicht):</strong> Routineaufgabe — morsche Tür eintreten, Flammen ersticken, seichtes Wasser durchwaten.</li>
        <li><strong>SG 6 (Standard):</strong> Typische Dungeongefahr — Eisenschloss knacken, Bodenfalle entgehen, Wundbrand widerstehen.</li>
        <li><strong>SG 8 (Schwer):</strong> Echte Herausforderung — schweres Eisengitter aufstemmen, arkanes Schutzsiegel bannen.</li>
        <li><strong>SG 10 (Heroisch):</strong> Beinahe unmöglich — Meisterwerk-Tresor öffnen, Todesfluch eines Lich-Königs abschütteln.</li>
      </ul>

      <h2>Vorteil & Nachteil</h2>
      <p>
        <strong>Vorteil:</strong> Bei günstigen Umständen (z. B. Angriff aus dem Schatten) wirfst du <strong>2d6</strong> und zählst das <em>höhere</em> Ergebnis.<br>
        <strong>Nachteil:</strong> Unter widrigen Bedingungen (z. B. Vergiftung oder pechschwarze Dunkelheit) wirfst du <strong>2d6</strong> und wertest das <em>niedrigere</em> Ergebnis!
      </p>

      <div class="rule-box">
        <strong>Kein Patzer bei »1«:</strong> Eine gewürfelte 1 ist lediglich ein normaler Fehlschlag ohne zusätzliche Strafe (Ausnahme: Dietriche brechen lt. Tür-Token).
      </div>
    `
  },

  // ==========================================
  // SEITE 7: AUSRÜSTUNGSKARTEN-ANATOMIE
  // ==========================================
  {
    num: 7,
    type: 'diagram',
    title: 'Ausrüstungs-Anatomie',
    runningHeader: 'KARTEN-ANATOMIE',
    imgLayout: 'bottom-center',
    imgWidth: '80mm',
    imgHeight: '60mm',
    imgFile: 'blonde_elven_blade_dancer_sharpening_curved_scimitar_blade_on_5f1cb567-32d0-49fe-b06c-01bba5cb830f_3.png',
    prompt: 'blonde elven blade dancer sharpening curved scimitar blade on whetstone beside an open weapon chest in warm firelight',
    imageDesc: 'Farbige Szene: Krieger schärft am knisternden Feuer sein Breitschwert vor der Waffentruhe.',
    content: `
      <p>Ausrüstungskarten (Waffen, Rüstungen, Schilde und Trinkets) verleihen euren Helden Kampfkraft, Reichweite und passive Schutzboni:</p>

      <div class="anatomy-diagram" style="padding: 7px; gap: 10px;">
        <svg width="96" height="134" viewBox="0 0 100 140" style="border: 1.5px solid #7d6b58; background: #fff; border-radius: 4px; flex-shrink:0;">
          <rect x="5" y="5" width="90" height="130" fill="#faf6ee" stroke="#332b24" stroke-width="1.5"/>
          <text x="50" y="19" font-family="'Cinzel',serif" font-size="7.5" font-weight="bold" text-anchor="middle" fill="#332b24">BREITSCHWERT</text>
          <rect x="10" y="24" width="80" height="42" fill="#ede5d8" stroke="#7d6b58"/>
          <text x="50" y="47" font-size="6" text-anchor="middle" fill="#555">Waffen-Illustration</text>
          <rect x="10" y="70" width="80" height="24" fill="#fff" stroke="#c9bca8"/>
          <text x="50" y="81" font-size="6.5" font-weight="bold" text-anchor="middle" fill="#8b2500">Angriff: 1d6 + KRA</text>
          <text x="50" y="90" font-size="5" text-anchor="middle" fill="#555">Schaden: 2 Phys / Nahkampf</text>
          <rect x="10" y="98" width="80" height="32" fill="#f0e6d2" stroke="#7d6b58"/>
          <text x="50" y="111" font-size="5.5" font-weight="bold" text-anchor="middle" fill="#333">Merkmal: Wuchtig (+1 gegen Skelette)</text>
          <text x="50" y="123" font-size="5" text-anchor="middle" fill="#666">Wert: 15 Gold • Haupthand</text>
        </svg>
        <div class="anatomy-legend" style="font-size: 8.4pt; line-height: 1.28;">
          <p><span class="pill-callout">1</span> <strong>Kartentyp & Slot:</strong> Haupthand, Zweihandwaffe, Nebenhand oder Rüstung.</p>
          <p><span class="pill-callout">2</span> <strong>Angriffs-Formel:</strong> Zugehöriges Attribut (z. B. <code>+KRA</code> bei Schwertern, <code>+GES</code> bei Bögen).</p>
          <p><span class="pill-callout">3</span> <strong>Schadenswert:</strong> Fester Grundschaden bei erfolgreichem Treffer (z. B. 2 Schaden).</p>
          <p><span class="pill-callout">4</span> <strong>Waffeneigenschaften:</strong> <em>Reichweite</em>, <em>Durchdringend</em>, <em>Parieren</em>, <em>Wuchtig</em>.</p>
          <p><span class="pill-callout">5</span> <strong>Goldwert:</strong> Kauf- und Verkaufspreis bei Händlern im Schattenbazar.</p>
        </div>
      </div>

      <div class="rule-box">
        <strong>Rüstung & Schilde:</strong> Rüstungen erhöhen permanent euren passiven VT-Wert (z. B. Kettenhemd +1 VT). Schilde erlauben einmal pro Runde die Reaktion <em>Schildblock</em> (-1 erlittener Schaden).
      </div>
    `
  },

  // ==========================================
  // SEITE 8: RUNDENSTRUKTUR & AKTIONEN
  // ==========================================
  {
    num: 8,
    type: 'content',
    title: '4. Rundenstruktur, Aktionen &amp; Magie',
    runningHeader: 'AKTIONSÖKONOMIE & MAGIE',
    imgFile: 'dynamic_combat_shot_of_towering_muscular_bearded_barbarian_be_4382dce6-fe1a-4fb4-b9c7-c9716cf5d018_1.png',
    prompt: 'dynamic combat shot of an armored warrior charging forward through dungeon archway with raised waraxe',
    imageDesc: 'Farbige Szene: Sturmangriff eines Helden mit erhobener Streitaxt durch einen Torbogen.',
    content: `
      <p>In seinem Zug hat jeder Charakter genau <strong>1× Bewegung (bis zur BW)</strong> + <strong>1× Hauptaktion</strong> (vor, während oder nach der Bewegung). Ohne Angriff darf er statt der Hauptaktion ein <strong>zweites Mal sprinten</strong>.</p>

      <h2 style="margin-top: 5px;">Die Hauptaktionen</h2>
      <ul style="font-size: 9.6pt; line-height: 1.28;">
        <li><strong>Nah- / Fernkampf:</strong> Angriff auf benachbarten Feind bzw. in freier Sichtlinie.</li>
        <li><strong>Zauber wirken / Goblinzauber:</strong> Spruch der Magiegelehrten oder Fusel-Zauber (s. u.).</li>
        <li><strong>Tür / Gegenstand / Zustand:</strong> Tür öffnen, Trank trinken oder Brand/Netz entfernen.</li>
      </ul>
      <p style="font-size: 9.2pt; margin-bottom: 4px;"><em>Freie Interaktion:</em> Entriegelte Türen aufstoßen oder Fackeln weiterreichen kostet keine Aktion.</p>

      <h2 style="margin-top: 5px;">Arkane Magie (Magiegelehrte)</h2>
      <ul style="font-size: 9.6pt; line-height: 1.28;">
        <li><strong>Vorbereitung:</strong> Wählt zu <strong>Szenariobeginn 3 Spruchkarten</strong> aus dem 6-Karten-Zauberdeck.</li>
        <li><strong>Zaubern:</strong> Füllt <strong>1–2 Boxen</strong> auf ihrer 5er-Erschöpfungsleiste (S. 19) und erfordert einen Wurf <code>1d6 + VER ≥ VT</code> des Ziels oder <code>SG</code> (1× pro Szenario wiederholbar).</li>
      </ul>

      <h2 style="margin-top: 5px;">Goblinzauber (Halsabschneider)</h2>
      <ul style="font-size: 9.6pt; line-height: 1.28;">
        <li><strong>Auslösen:</strong> Trinkt <strong>1 Schluck</strong> aus seiner <em>Flasche Goblin-Fusel</em> (3 Schlucke; füllt <strong>1 Box</strong> auf seiner 3er-Erschöpfungsleiste) und <strong>zieht 1 zufällige Karte</strong> vom <em>Goblinzauber-Deck</em>. Kein Zauberwurf nötig — der Chaoseffekt tritt sofort ein!</li>
        <li><strong>Karten-Würfe:</strong> Bei <em>Funkenregen</em> <code>1d6</code> auf Selbstbrand (bei »1«). Bei <em>Huhn der Verdammnis</em>: <code>1d6</code> Richtung (1=Vorne, 2=Rechts-V., 3=Rechts-H., 4=Hinten, 5=Links-H., 6=Links-V.) + <code>1d6</code> Felder Distanz.</li>
      </ul>
    `
  },

  // ==========================================
  // SEITE 9: KAMPFREGELN & SCHADENSZUTEILUNG
  // ==========================================
  {
    num: 9,
    type: 'content',
    title: '5. Kampf & Treffer',
    runningHeader: 'KAMPFREGELN',
    imgLayout: 'float-right',
    imgWidth: '46mm',
    imgHeight: '34.5mm',
    imgFile: 'fierce_melee_clash_of_barbarian_berserker_shattering_skeleton_078a0bba-9cdd-4bff-a990-791d73ba8d90_1.png',
    prompt: 'fierce melee clash of a warrior swinging sword to shatter the shield of an undead skeleton warrior with flying sparks',
    imageDesc: 'Farbige Szene: Schwerthieb zersplittert das Holzschild eines Skeletts mit funkensprühender Wucht.',
    content: `
      <h2>1. Angriffswurf & Treffer</h2>
      <p>Der Angreifer wählt sein Ziel und würfelt <code>1d6 + Attribut-Bonus</code> (<code>KRA</code> für Nahkampf, <code>GES</code> für Fernkampf). Erreicht das Ergebnis mindestens den <strong>Verteidigungswert (VT)</strong> des Ziels, trifft der Schlag. Eine <strong>natürliche »6«</strong> trifft immer (<strong>Volltreffer</strong>) und verursacht <strong>+1 Bonusschaden</strong>!</p>

      <h2>2. Schaden & Verwundung</h2>
      <p>Jeder Treffer zieht dem Ziel LP in Höhe des Waffenschadens ab. Bei Monstern wird dafür ein <strong>Holz-Schadensmarker</strong> neben die Figur gelegt (oder auf Bosskarten abgestrichen). Erreicht der Schaden die maximalen LP, ist das Monster besiegt.</p>

      <h2>3. Monster-Bewegung & Monsterkampf</h2>
      <p>Monster handeln vollautomatisch nach ihrer <strong>Monsterkarte</strong> (<em>Bewegung 👟 Bew.</em>, Angriffswerte und 3-Schritte-<em>KI-Verhalten</em> — siehe Seite 10):</p>
      <ul>
        <li><strong>Bewegung:</strong> Monster ziehen bis zu ihrer <code>Bew.</code> orthogonal (Schutt/Wasser kostet 2 BP; Große 1×2-Monster passen nicht in 1-Feld-Gänge). Gegner blockieren den Durchgang.</li>
        <li><strong>Monster-Angriff:</strong> Ein Spieler würfelt <code>1d6 + Monster-Bonus</code> gegen den <strong>VT-Wert des Helden</strong>. Bei Erfolg erleidet der Held den Kartenschaden abzüglich Rüstung.</li>
      </ul>

      <h2>Sichtlinie & Deckung</h2>
      <p>Nahkampf erfordert orthogonale Nachbarschaft; Fernkampf benötigt freie Sichtlinie. Deckung durch Hindernisse oder Figuren gewährt <strong>+1 VT</strong>.</p>
    `
  },

  // ==========================================
  // SEITE 10: MONSTERKARTEN-ANATOMIE
  // ==========================================
  {
    num: 10,
    type: 'diagram',
    title: 'Monsterkarten-Anatomie',
    runningHeader: 'KARTEN-ANATOMIE',
    imgLayout: 'bottom-center',
    imgWidth: '76mm',
    imgHeight: '57mm',
    imgFile: 'hooded_skeleton_archer_emerging_from_dark_stone_niche_notchin_0e69b5bc-a155-4810-839e-e3ba8a18c419_1.png',
    prompt: 'hooded skeleton archer emerging from dark stone niche notching a bone arrow',
    imageDesc: 'Farbige Szene: Tödlicher Skelett-Scharfschütze spannt in einer dunklen Wandnische die Sehne.',
    content: `
      <p><strong>Alle Monster-Bewegungs- und Kampfregeln stehen direkt auf den Monsterkarten!</strong> Jeder Gegnertyp agiert nach diesen Werten und seinem festen Verhaltensmuster:</p>

      <div class="anatomy-diagram" style="padding: 7px; gap: 10px;">
        <svg width="96" height="134" viewBox="0 0 100 140" style="border: 1.5px solid #7d6b58; background: #fff; border-radius: 4px; flex-shrink:0;">
          <rect x="5" y="5" width="90" height="130" fill="#f5ede3" stroke="#541717" stroke-width="1.5"/>
          <text x="50" y="18" font-family="'Cinzel',serif" font-size="7.2" font-weight="bold" text-anchor="middle" fill="#541717">SKELETTKRIEGER</text>
          <rect x="10" y="22" width="80" height="32" fill="#ede5d8" stroke="#7d6b58"/>
          <text x="50" y="40" font-size="6" text-anchor="middle" fill="#555">Monster-Artwork</text>
          <rect x="10" y="57" width="80" height="20" fill="#fff" stroke="#c9bca8"/>
          <text x="20" y="70" font-size="5.6" font-weight="bold" fill="#8b2500">INI: 3</text>
          <text x="40" y="70" font-size="5.6" font-weight="bold" fill="#8b2500">LP: 4</text>
          <text x="59" y="70" font-size="5.6" font-weight="bold" fill="#8b2500">VT: 6</text>
          <text x="80" y="70" font-size="5.6" font-weight="bold" fill="#8b2500">BEW: 3</text>
          <rect x="10" y="80" width="80" height="52" fill="#fdfaf6" stroke="#c9bca8"/>
          <text x="50" y="92" font-size="5.5" font-weight="bold" text-anchor="middle" fill="#333">⚔️ KI-Verhalten (1–3):</text>
          <text x="50" y="102" font-size="4.7" text-anchor="middle" fill="#555">1. Ziel &amp; Bewegung (Bew. 3)</text>
          <text x="50" y="111" font-size="4.7" text-anchor="middle" fill="#555">2. Angriff: 1d6 + 2 (2 Schaden)</text>
          <text x="50" y="120" font-size="4.7" text-anchor="middle" fill="#555">3. Sonderregel (z. B. Schildwall)</text>
          <text x="50" y="129" font-size="4.8" font-weight="bold" text-anchor="middle" fill="#8b2500">Beute: 1 Gold</text>
        </svg>
        <div class="anatomy-legend" style="font-size: 8.2pt; line-height: 1.25;">
          <p><span class="pill-callout">1</span> <strong>Feste Initiative (INIT):</strong> Fester Wert (kein Wurf nötig), bestimmt den Platz auf der Leiste.</p>
          <p><span class="pill-callout">2</span> <strong>LP, VT &amp; Bew.:</strong> Lebenspunkte, Verteidigung und genaue Bewegungsweite (Felder pro Zug).</p>
          <p><span class="pill-callout">3</span> <strong>KI-Verhalten (1–3):</strong> Regelt Zielwahl, Bewegungspfad, Angriffsbonus, Schaden und Rückzug direkt auf der Karte.</p>
          <p><span class="pill-callout">4</span> <strong>Sonderregeln:</strong> z. B. <em>Untot</em>, <em>Giftbiss</em>, <em>Rudel-Taktik</em> (bei Bossen: 1D6-Aktions-Matrix auf der Rückseite).</p>
        </div>
      </div>

      <div class="rule-box">
        <strong>Nummerierte Standee-Bases:</strong> Stecke identische Monster (z. B. Skelett 1, 2, 3) in nummerierte Holz-Bases, um den Schaden auf dem Plan jederzeit fehlerfrei zuzuordnen!
      </div>
    `
  },

  // ==========================================
  // SEITE 11: ELITE- & BOSSKÄMPFE
  // ==========================================
  {
    num: 11,
    type: 'content',
    title: '6. Elite- & Boss-Kämpfe',
    runningHeader: 'BOSSKÄMPFE',
    imgLayout: 'bottom-center',
    imgWidth: '76mm',
    imgHeight: '57mm',
    imgFile: 'terrifying_towering_Lich_King_hovering_above_ancient_stone_al_719238ed-1291-4058-ba1e-faeb2ed7cce3_0.png',
    prompt: 'terrifying towering Lich King hovering above ancient stone dais surrounded by swirling green spirit flames confronting adventurers',
    imageDesc: 'Farbige Szene: Der aufragende Lich-König schleudert smaragdgrüne Geisterflammen gegen die Gruppe.',
    content: `
      <h2>Furchterregende Bosse</h2>
      <p>Bossmonster (wie der Lich-König Malakor, der Grabunhold oder der Blutgolem) besitzen <strong>14 bis 18 Lebenspunkte</strong> und folgen mächtigen Sonderregeln:</p>
      
      <ul>
        <li><strong>Laminierte Bosskarte (A5/A6):</strong> Vorderseite mit LP-Leiste &amp; Resistenzen; die Rückseite enthält eine <strong>1D6-Aktions-Matrix</strong>, die Bewegung und Spezialangriffe automatisch steuert.</li>
        <li><strong>Phasen-Wechsel:</strong> Fällt der Boss unter 50 % LP (z. B. Malakor unter 9 LP), wird er rasend! Seine Angriffe werden tödlicher oder er beschwört zusätzliche Diener.</li>
        <li><strong>Gegenreaktionen &amp; Regeneration:</strong> Manche Bosse heilen sich durch Treffer (Blutgolem) oder lösen ab 4+ Schaden pro Runde eine Schockwelle aus.</li>
      </ul>

      <div class="rule-box">
        <strong>Sieg über den Boss:</strong> Fällt der Boss auf 0 LP, zerfällt die nekrotische Energie: Alle verbleibenden Minions dieses Raumes lösen sich sofort in Staub auf!
      </div>
    `
  },

  // ==========================================
  // SEITE 12 & 13: CENTERFOLD — RAUMPLAN & TAKTIK
  // ==========================================
  {
    num: 12,
    type: 'centerfold_left',
    title: '7. Taktischer Raumplan',
    runningHeader: 'CENTERFOLD — RAUMPLAN & TAKTIK',
    imgLayout: 'bottom-center',
    imgWidth: '82mm',
    imgHeight: '61.5mm',
    imgFile: 'party_of_exactly_four_heroes_barbarian_blonde_elf_small_green_569a1304-6cd8-4e69-9408-f5f967e5bd9d_3.png',
    prompt: 'heroes taking defensive combat formation behind ancient carved pillars in a grand subterranean hall',
    imageDesc: 'Farbige Szene: Die Abenteurer gehen hinter massiven Steinsäulen in Gefechtsposition.',
    content: `
      <h2>Das Farbleit-System im Abenteuerbuch</h2>
      <p>Jeder Raum im Abenteuerbuch besitzt ein farblich codiertes 30×30 mm Raster. Ihr müsst keine Wände aufbauen – alle Hindernisse sind fest eingedruckt:</p>
      
      <ul>
        <li><strong style="color:#b22222;">Rote Kanten (Unpassierbar):</strong> Massive Mauern, geschlossene Gitter und Abgründe. Weder passierbar noch durchschießbar – blockieren jede Sichtlinie!</li>
        <li><strong style="color:#d97706;">Gelbe Kanten (Schwieriges Gelände):</strong> Trümmer, Schutt, Spinnweben oder Morast. Jedes Feld kostet <strong>2 Bewegungspunkte (2 BP)</strong> statt 1.</li>
        <li><strong style="color:#2563eb;">Blaue Kanten (Wasserbecken):</strong> Kostet 2 BP beim Durchwaten, <strong>löscht aber automatisch jeden Brandzustand</strong> ohne Probe!</li>
      </ul>

      <div class="rule-box">
        <strong>Standee-Slots:</strong> Gestrichelte Quadrate markieren die exakten Startfelder für Helden und Monster bei Entdeckung.
      </div>
    `
  },
  {
    num: 13,
    type: 'centerfold_right',
    title: 'Sichtlinien & Doppel-Säle',
    runningHeader: 'CENTERFOLD — RAUMPLAN & TAKTIK',
    imgLayout: 'bottom-center',
    imgWidth: '82mm',
    imgHeight: '61.5mm',
    imgFile: 'small_hooded_green_goblin_rogue_peeking_cautiously_around_sto_06feead0-4853-4b63-b8a7-c661a6f75e6d_1.png',
    prompt: 'small hooded green goblin rogue peeking cautiously around stone pillar into torchlit dungeon hall with twin daggers ready',
    imageDesc: 'Farbige Szene: Held späht vorsichtig um eine Wandecke in einen riesigen, von Feuerschalen erhellten Saal.',
    content: `
      <h2>Sichtlinien</h2>
      <p>Für Fernkampfangriffe und Zauber muss eine freie Sichtlinie bestehen (gedachte Linie von Feldmitte zu Feldmitte):</p>
      <ul>
        <li>Schneidet die Linie eine <strong>rote Mauer</strong>, ist der Schuss unmöglich.</li>
        <li>Steht eine andere Figur dazwischen, gewährt sie dem Ziel <strong>Teildeckung (+1 VT)</strong>.</li>
      </ul>

      <h2>Kombinierte Großsäle (Doppel-Kacheln)</h2>
      <p>In Boss-Szenarien (z. B. der <em>Kathedrale der Schatten</em>) werden zwei Raumhälften nahtlos aneinandergelegt (z. B. 6×6 + 6×4 Felder) und bilden ein zusammenhängendes Gewölbe ohne Trennwand.</p>

      <h2>Möbel & Taktische Deckung</h2>
      <p>Feste Objekte wie Sarkophage, Altäre oder Truhen bieten <strong>leichte Deckung (+1 VT)</strong>, wenn die Schusslinie über ihre Ecke verläuft.</p>
    `
  },

  // ==========================================
  // SEITE 14: DUNGEONTÜREN & ERKUNDUNG
  // ==========================================
  {
    num: 14,
    type: 'content',
    title: '8. Dungeontüren & Nebel',
    runningHeader: 'ERKUNDUNG & TÜREN',
    imgLayout: 'bottom-center',
    imgWidth: '94mm',
    imgHeight: '70.5mm',
    imgFile: 'small_cunning_green_goblin_rogue_in_leather_hood_slowly_pushi_687f72d9-f3a4-44e3-a390-9636e8d9888a_2.png',
    prompt: 'hooded rogue carefully pushing open a heavy creaking studded oak door revealing darkness beyond',
    imageDesc: 'Farbige Szene: Schurke stemmt lautlos eine schwere, knarrende Eichentür auf.',
    content: `
      <h2>Der Nebel des Krieges</h2>
      <p>Zu Spielbeginn ist nur der Startraum aufgedeckt. Alle weiteren Räume, Gänge und Katakomben liegen im Verborgenen hinter massiven Holztoren.</p>

      <h2>Ablauf beim Öffnen einer Tür</h2>
      <ol>
        <li>Ein Held zieht auf ein Feld direkt <strong>orthogonal vor die Tür</strong>.</li>
        <li>Das dort verdeckt liegende <strong>Tür-Zufallstoken</strong> wird aufgedeckt.</li>
        <li>Das Token zeigt die Schlosseigenschaft (z. B. <em>Morsch</em>, <em>Eisenschloss</em>, <em>Arkan</em>).</li>
        <li>Der Held wendet seine <strong>Hauptaktion</strong> auf, um die entsprechende Probe abzulegen.</li>
        <li><strong>Erfolg:</strong> Die Tür öffnet sich! Der Tür-Standee wird entfernt, die nächste Buchseite aufgeschlagen und der neue Raum offenbart!</li>
      </ol>

      <div class="rule-box">
        <strong>Lärm-Gefahr:</strong> Misslingt das Aufbrechen einer Tür um 2 oder mehr Punkte (Wurf ≤ 3), scheppert das Holz laut durch die Gänge: Zieht sofort 1 Karte vom Ereignisdeck!
      </div>
    `
  },

  // ==========================================
  // SEITE 15: DIE 5 TÜR-TOKENS & STANDEES
  // ==========================================
  {
    num: 15,
    type: 'tokens',
    title: 'Die 5 Tür-Tokens & Standees',
    runningHeader: 'TÜR-SYSTEM',
    imgLayout: 'bottom-center',
    imgWidth: '80mm',
    imgHeight: '60mm',
    imgFile: 'human_female_mage_with_round_normal_human_ears_long_black_hai_29b7d334-8323-4901-b160-4db1451a8d52_2.png',
    prompt: 'female human imperial mage with long raven black hair in scholar robes touching glowing blue arcane warding runes on an ancient stone portal with her fingertips to dispel them',
    imageDesc: 'Farbige Szene: Weibliche, schwarzhaarige Magiegelehrte bannt mit leuchtenden Fingerspitzen ein arkanes Siegel.',
    content: `
      <p>Die 5 zufälligen Tür-Tokens verlangen das Können unterschiedlicher Helden:</p>

      <div class="token-showcase-grid">
        <div class="token-showcase-item">
          <span style="font-size: 20px;">🪓</span>
          <div class="token-showcase-desc">
            <strong>Morsch (Axt)</strong>
            Aufbrechen: <code>KRA SG 6</code>.<br>
            <span style="color:#8b2500;">Berserker glänzt! Lärm bei Misserfolg.</span>
          </div>
        </div>
        <div class="token-showcase-item">
          <span style="font-size: 20px;">🗝️</span>
          <div class="token-showcase-desc">
            <strong>Schloss (Schlüssel)</strong>
            Knacken: <code>LIS SG 6</code>.<br>
            Halsabschneider. Bei »1« bricht Dietrich!
          </div>
        </div>
        <div class="token-showcase-item">
          <span style="font-size: 20px;">✨</span>
          <div class="token-showcase-desc">
            <strong>Arkanes Siegel</strong>
            Bannen: <code>VER SG 6</code>.<br>
            Magiegelehrte. Misserfolg: Magieschaden.
          </div>
        </div>
        <div class="token-showcase-item">
          <span style="font-size: 20px;">👁️</span>
          <div class="token-showcase-desc">
            <strong>Fallen-Tür (Auge)</strong>
            Entschärfen: <code>GES SG 6</code>.<br>
            Kriegstänzerin entdeckt Falle automatisch!
          </div>
        </div>
      </div>

      <div class="rule-box">
        <strong>🚪 Offene Tür (Angelehnt):</strong> Schwingt leise auf! Kostet keine Probe und keine Extra-Aktion; der Held darf ohne Unterbrechung weiter in den Raum stürmen.
      </div>

      <h2>Der Tür-Standee</h2>
      <p>Solange ein Raum verschlossen ist, steht auf der Türschwelle der große Tür-Standee (Portal im Steinbogen). Er wird erst beiseitegenommen, wenn der Durchgang frei ist.</p>
    `
  },

  // ==========================================
  // SEITE 16: INITIATIVE-TOKENS & LEISTE
  // ==========================================
  {
    num: 16,
    type: 'tokens',
    title: '9. Die Initiative-Leiste',
    runningHeader: 'INITIATIVE-SYSTEM',
    imgLayout: 'bottom-center',
    imgWidth: '78mm',
    imgHeight: '58.5mm',
    imgFile: 'towering_bearded_barbarian_listening_with_ear_pressed_against_7d7cd136-9fea-4010-9948-8f1d2fa7d0be_2.png',
    prompt: 'tense warrior listening with ear pressed against a heavy iron-banded dungeon door with drawn dagger',
    imageDesc: 'Farbige Szene: Held lauscht mit gezücktem Dolch mit dem Ohr an den Eisenbändern eines Tores.',
    content: `
      <h2>Einmalige Ermittlung beim Raum-Betreten</h2>
      <p>Kämpfe werden in <em>Von Helden und Monstern</em> nicht jede Runde neu ausgewürfelt. Die Initiative wird <strong>einmalig beim Betreten eines Raumes mit Feinden</strong> ermittelt:</p>

      <div class="anatomy-diagram">
        <svg width="60" height="60" viewBox="0 0 100 100" style="flex-shrink:0;">
          <circle cx="50" cy="50" r="49" fill="#ede5d8" stroke="#ff0000" stroke-width="2" />
          <circle cx="50" cy="50" r="43" fill="none" stroke="#0000ff" stroke-width="1.5" stroke-dasharray="6,3" />
          <image href="tokens_30mm_initiative/images_copy/hero_berserker.png" x="-13.5" y="-2" width="120" height="159" />
          <circle cx="50" cy="77" r="14.5" fill="#fff" stroke="#000" stroke-width="2" />
          <text x="50" y="73" font-size="4.5" font-family="'Cinzel',serif" text-anchor="middle" font-weight="bold" fill="#555">GES</text>
          <text x="50" y="84" font-size="12" font-family="'Cinzel',serif" text-anchor="middle" font-weight="900" fill="#000">+1</text>
        </svg>
        <div class="anatomy-legend">
          <p><span class="pill-callout">1</span> <strong>Helden würfeln:</strong> <code>1d6 + GES-Bonus</code>. Die Ziffer auf der Plakette ist der feste GES-Bonus (z. B. Kriegstänzerin +3, Berserker +1).</p>
          <p><span class="pill-callout">2</span> <strong>Monster feste INI:</strong> Monster würfeln nicht! Ihre Ziffer ist der statische Initiativewert (z. B. Malakor 5, Worg 4, Skelett 2).</p>
        </div>
      </div>

      <h2>Plättchen in die Leiste stecken</h2>
      <p>Die runden Holzscheiben werden auf der lasergeschnittenen Schiene von <strong>höchstem zu niedrigstem Gesamtwert</strong> von links nach rechts eingeordnet.</p>

      <div class="rule-box">
        <strong>Gleichstand-Regel:</strong> Helden gewinnen jeden Gleichstand gegen Monster! Haben zwei Helden denselben Gesamtwert, entscheidet die Gruppe die Zugreihenfolge.
      </div>
    `
  },

  // ==========================================
  // SEITE 17: ZUSTÄNDE I (FEUER & GIFT)
  // ==========================================
  {
    num: 17,
    type: 'tokens',
    title: '10. Zustände: Feuer & Gift',
    runningHeader: 'ZUSTÄNDE & EFFEKTE',
    imgLayout: 'bottom-center',
    imgWidth: '72mm',
    imgHeight: '54mm',
    imgFile: 'bearded_barbarian_rolling_on_stone_flagstones_to_smother_magi_4184e3ea-d05a-484d-adf0-795cc8b7be0a_0.png',
    prompt: 'armored warrior rolling on damp dungeon flagstones to extinguish licking magical fire on his cloak',
    imageDesc: 'Farbige Szene: Krieger wälzt sich auf feuchten Steinplatten, um magisches Feuer zu ersticken.',
    content: `
      <p>Zustandsmarker werden direkt neben die Standees gelegt oder auf die Heldentafel platziert. Sie wirken fortlaufend, bis sie behandelt werden:</p>

      <h2>🔥 Brennend</h2>
      <p>Feuer frisst sich durch Kleidung und Fell. Zu <strong>Beginn jedes eigenen Zuges</strong> erleidet die Figur automatisch <strong>1 direkten Feuerschaden</strong> (ignoriert jede Rüstung!).</p>
      <ul>
        <li><strong>Aktiv Löschen (Hauptaktion):</strong> Die Figur nutzt ihre Hauptaktion, um die Flammen zu ersticken (Bewegung bleibt erhalten!). Probe: <code>GES SG 4</code>.</li>
        <li><strong>Passiver Rettungswurf:</strong> Am Ende jedes Zuges darf die Figur kostenlos einen Zähigkeitstest ablegen: <code>ZÄH SG 6</code>.</li>
        <li><strong>Wasserbecken:</strong> Das Betreten eines blauen Wasserfeldes löscht das Feuer sofort ohne Probe!</li>
      </ul>

      <h2>☠️ Vergiftet</h2>
      <p>Toxische Sekrete schwächen den Körper. Zu <strong>Beginn jedes Zuges</strong> erleidet die Figur 1 Giftschaden und hat <strong>permanent Nachteil</strong> auf alle Kraft- und Geschickproben!</p>
      <ul>
        <li><strong>Heilung:</strong> Gegengift trinken oder am Rundenende einen Rettungswurf auf <code>ZÄH SG 6</code> bestehen.</li>
      </ul>
    `
  },

  // ==========================================
  // SEITE 18: ZUSTÄNDE II (NETZ, SCHATTEN, BETÄUBT)
  // ==========================================
  {
    num: 18,
    type: 'tokens',
    title: 'Zustände: Netz & Schatten',
    runningHeader: 'ZUSTÄNDE & EFFEKTE',
    imgLayout: 'bottom-center',
    imgWidth: '74mm',
    imgHeight: '55.5mm',
    imgFile: 'monstrous_giant_hairy_spider_descending_from_cavern_ceiling_o_1d9db385-4826-4f17-9b12-8bee3a8d87d8_2.png',
    prompt: 'monstrous giant spider descending from cavern ceiling on sticky webs towards an adventurer',
    imageDesc: 'Farbige Szene: Riesenspinne seilt sich an klebrigen Fäden aus der Decke auf den Helden herab.',
    content: `
      <h2>🕸️ Verlangsamt</h2>
      <p>Klebrige Riesenspinnen-Netze oder eisige Nekromantie hemmen die Schritte. Die Bewegungsweite (BW) wird <strong>halbiert</strong> (z. B. von 4 auf 2 Felder). Kein Sprinten erlaubt!</p>
      <ul>
        <li><strong>Befreien:</strong> Hauptaktion aufwenden: <code>KRA SG 4</code> oder mit Klingenwaffe zerschneiden. Ein benachbarter Gefährte kann beim Zerreißen helfen (Vorteil).</li>
      </ul>

      <h2>👤 Verborgen</h2>
      <p>Der Held verschmilzt mit Dunkelheit und Mauernischen. Er kann von Feinden <strong>weder anvisiert noch angegriffen</strong> werden!</p>
      <ul>
        <li><strong>Tödlicher Hinterhalt:</strong> Der nächste eigene Angriff aus dem Schatten hat <strong>Vorteil und verursacht +1 Bonusschaden</strong>. Nach dem Angriff wird der Schattenmarker entfernt.</li>
      </ul>

      <h2>💫 Betäubt</h2>
      <div class="rule-box">
        <strong>Die Standee-Kippregel:</strong> Für Betäubung wird kein extra Marker benötigt – der Holz-Standee wird einfach <strong>physisch auf die Seite gelegt!</strong> Die Figur verliert in ihrer nächsten Runde Bewegung und Aktion, um wieder aufzustehen.
      </div>
    `
  },

  // ==========================================
  // SEITE 19: RASTEN, FACKELLICHT & ERSCHÖPFUNG
  // ==========================================
  {
    num: 19,
    type: 'content',
    title: '11. Rasten, Licht &amp; Erschöpfung',
    runningHeader: 'RASTEN, LICHT & ERSCHÖPFUNG',
    imgLayout: 'bottom-center',
    imgWidth: '72mm',
    imgHeight: '54mm',
    imgFile: 'peaceful_dungeon_campfire_scene_with_exactly_four_heroes_rest_6a0db9a0-8eb8-4940-90bb-015ad7b7477f_0.png',
    prompt: 'peaceful dark fantasy scene of four heroes resting around a campfire in dungeon alcove: male barbarian, blonde female elf dancer binding wounds, hooded goblin rogue, female human mage with black hair reading scroll',
    imageDesc: 'Farbige Szene: Vier Helden (blonde Elfe, schwarzhaarige Magierin, Berserker, Goblin) rasten am Lagerfeuer.',
    content: `
      <h2>Kurze Rast &amp; Erschöpfung abbauen</h2>
      <p>Nach dem Sieg über alle Feinde eines Raumes sinkt die magische Erschöpfung automatisch um <strong>1 Box</strong>. Bei einer einmaligen <strong>Kurzen Rast</strong> im gesäuberten Raum gilt zusätzlich:</p>
      <ul style="font-size: 9.6pt; line-height: 1.28;">
        <li>Jeder Held heilt <strong>2 LP</strong>; die Magiegelehrte baut <strong>2 Erschöpfung</strong> ab. Danach sofort <strong>1 Ereigniskarte</strong> ziehen!</li>
      </ul>

      <div class="rule-box" style="font-size: 9.3pt; line-height: 1.28;">
        <strong>Erschöpfungsleiste (Magie &amp; Fusel):</strong> <strong>Magiegelehrte (5 Boxen):</strong> 0–2 frei · 3 = Nachteil auf Zauber · 4 = Nachteil auf alle Würfe · 5 = Zaubern gesperrt. <strong>Goblin (3 Boxen):</strong> Bei 3 vollen Boxen kein weiterer Goblinzauber bis zur Erholung (Reset zwischen Szenarien).
      </div>

      <h2>Fackellicht &amp; Brenndauer</h2>
      <p style="font-size: 9.8pt; margin-bottom: 3px;">Start bei Stufe 6; jede neu geöffnete Tür senkt den Stand um 1. Bei <strong>Stufe 0</strong> herrscht Dunkelheit (Nachteil auf Angriffe &amp; Wahrnehmung).</p>
      <div class="rule-box" style="font-size: 9.3pt; line-height: 1.28;">
        <strong>Fackel-Tracker (Hinweis):</strong> Ein separater <strong>Fackel-Marker</strong> oder eine <strong>Fackelkarte mit 6 Ankreuzfeldern</strong> hält die Brenndauer fest.
      </div>
    `
  },

  // ==========================================
  // SEITE 20: BEUTE, SCHÄTZE & SCHATTENBAZAR
  // ==========================================
  {
    num: 20,
    type: 'content',
    title: '12. Schätze & Schattenbazar',
    runningHeader: 'SCHÄTZE & BAZAR',
    imgLayout: 'bottom-center',
    imgWidth: '80mm',
    imgHeight: '60mm',
    imgFile: 'small_green_goblin_rogue_lifting_heavy_iron_lid_of_ancient_du_f5698afa-0953-416c-b5d2-08efc98c5766_1.png',
    prompt: 'adventurer lifting the heavy iron lid of an ancient dungeon treasure chest glowing with gold coins and gems',
    imageDesc: 'Farbige Szene: Abenteurer hebt den schweren Deckel einer Truhe voller Gold und funkelnder Relikte.',
    content: `
      <h2>Schatztruhen im Dungeon</h2>
      <p>Schatztruhen auf dem Plan sind fest verriegelt. Ein benachbarter Held muss eine Hauptaktion aufwenden und <code>LIS SG 6</code> (Dietrich) oder <code>KRA SG 6</code> (Aufbrechen) würfeln.</p>
      
      <div class="rule-box">
        <strong>Beutekarte ziehen:</strong> Bei Erfolg zieht die Gruppe 1 Karte vom Beutestapel (Waffe, Rüstung, Zauberrolle oder Goldbeutel).
      </div>

      <h2>Der Schattenbazar (Zwischen den Szenarien)</h2>
      <p>Im sicheren Lager vor dem nächsten Abenteuer bieten zwielichtige Händler ihre Waren an:</p>
      <ul>
        <li><strong>Heiltrank (5 Gold):</strong> Stellt im Kampf sofort 3 Lebenspunkte wieder her.</li>
        <li><strong>Gegengift (4 Gold):</strong> Entfernt den Vergiftungs-Zustand augenblicklich.</li>
        <li><strong>Waffenschmied (8 Gold):</strong> Verbessere eine Waffe permanent um +1 Grundschaden.</li>
        <li><strong>Verkauf:</strong> Nicht benötigte Ausrüstung kann zum halben aufgedruckten Goldwert verkauft werden.</li>
      </ul>
    `
  },

  // ==========================================
  // SEITE 21: BEGEGNUNGEN & EVENT-SYSTEM
  // ==========================================
  {
    num: 21,
    type: 'content',
    title: '13. Begegnungen & Events',
    runningHeader: 'KARTENDECKS',
    imgLayout: 'bottom-center',
    imgWidth: '90mm',
    imgHeight: '67.5mm',
    imgFile: 'mysterious_cloaked_merchant_trading_potions_from_wooden_stall_f41e1b54-e586-4b12-bea5-58d01b927d2e_0.png',
    prompt: 'heroes encountering a mysterious cloaked merchant trading potions from a wooden stall in dark underground ruins',
    imageDesc: 'Farbige Szene: Die Gruppe trifft in alten Katakomben auf einen verhüllten Schattenhändler.',
    content: `
      <h2>Das Begegnungsdeck</h2>
      <p>In jedem gewöhnlichen Raum, der keinen festen Szenario-Boss enthält, wird beim Betreten <strong>1 Begegnungskarte</strong> gezogen:</p>
      <ul>
        <li>Sie nennt die genaue Feind-Kombination (z. B. <em>2 Skelettkrieger + 1 Goblin-Bogenschütze</em>).</li>
        <li>Sie zeigt die exakten Startkoordinaten im Raum (z. B. <code>A3</code> und <code>D2</code>).</li>
        <li>Sie bestimmt Sonderbedingungen: z. B. <em>Überraschung</em> (Monster schlagen vor der ersten Runde zu) oder <em>Ahnungslos</em> (Helden haben Vorteil in Runde 1).</li>
      </ul>

      <h2>Das Ereignisdeck</h2>
      <p>Wird beim Tür-Aufbrechen Lärm verursacht oder während einer Rast gestört, zieht ihr eine Ereigniskarte. Mögliche Ereignisse sind bröckelnde Stalaktiten, aufsteigendes Giftgas oder ein wandernder Worg!</p>
    `
  },

  // ==========================================
  // SEITE 22: KAMPAGNENFORTSCHRITT & NARBEN
  // ==========================================
  {
    num: 22,
    type: 'content',
    title: '14. Kampagnenfortschritt & Narben',
    runningHeader: 'KAMPAGNE',
    imgLayout: 'top-center',
    imgFile: 'triumphant_party_of_exactly_four_heroes_at_sunrise_towering_b_aea5ffa6-3c6e-4529-acc6-30a5389e9f08_0.png',
    prompt: 'triumphant fantasy party standing victorious at sunrise: barbarian warrior, blonde female elven blade dancer holding twin scimitars, female human mage with black hair raising glowing staff, hooded goblin rogue',
    imageDesc: 'Farbige Szene: Siegreiche Helden (u. a. blonde Elfen-Tänzerin & schwarzhaarige Magierin) im Morgenlicht.',
    content: `
      <h2>Fortschritt durch Ausrüstung</h2>
      <p>Es gibt keine Aufstiegspunkte oder Charakterstufen. Eure Helden werden über die 5 Szenarien ausschließlich durch <strong>erbeutete Schätze, bessere Waffen, Rüstungen, Relikte</strong> und den Handel auf dem <strong>Schattenbazar</strong> mächtiger.</p>

      <h2>Heldentod &amp; 1d6 Narben-Tabelle</h2>
      <p>Ging ein Held während eines Szenarios auf 0 LP zu Boden und wurde bis Szenarioende nicht geheilt (musste vom Feld geschleppt werden), würfelt er <strong>1d6</strong>:</p>
      <table class="ref-table" style="clear: both; margin-top: 4px;">
        <tr><th style="width: 14%;">1d6</th><th style="width: 28%;">Narbe</th><th>Auswirkung auf das nächste Szenario</th></tr>
        <tr><td><strong>1</strong></td><td>Tiefe Fleischwunde</td><td>Startet das nächste Szenario mit <strong>−2 maximalen LP</strong>.</td></tr>
        <tr><td><strong>2</strong></td><td>Verstauchter Knöchel</td><td>Im ersten Raum des nächsten Szenarios <strong>−1 Bewegung</strong>.</td></tr>
        <tr><td><strong>3</strong></td><td>Gebeutelte Rüstung</td><td>Rüstung verliert <strong>1 Rüstungswert</strong> (Reparatur: 2 Gold).</td></tr>
        <tr><td><strong>4–6</strong></td><td>Zäher Hund</td><td>Nur ein paar Schrammen — <strong>keine anhaltenden Nachteile</strong>.</td></tr>
      </table>

      <div class="rule-box" style="margin-top: 6px;">
        <strong>Gemeinsame Kasse:</strong> Erbeutetes Gold wird nach dem Abenteuer gleichmäßig aufgeteilt oder für Heiltränke, Rüstungsreparaturen und bessere Ausrüstung genutzt.
      </div>
    `
  },

  // ==========================================
  // SEITE 23: SPIELTISCH-SCHNELLREFERENZ
  // ==========================================
  {
    num: 23,
    type: 'quickref',
    title: 'Spieltisch-Referenz',
    runningHeader: 'SCHNELLREFERENZ',
    imgLayout: 'bottom-center',
    imgWidth: '64mm',
    imgHeight: '48mm',
    imgFile: 'celebration_scene_of_exactly_four_heroes_raising_wooden_ale_m_28fcb48e-3273-4370-ac76-41ce2ce3fc60_1.png',
    prompt: 'heroic party of four adventurers raising a celebratory toast around a tavern table: barbarian, blonde female elven blade dancer, female human mage with black hair, grinning goblin rogue',
    imageDesc: 'Farbige Szene: Die vier Helden stoßen in der Schänke an (blonde Elfe, schwarzhaarige Magierin, Berserker, Goblin).',
    content: `
      <h3>Rundenzug eines Helden</h3>
      <div class="rule-box">
        <strong>1× Bewegung</strong> (bis zur BW in Feldern)<br>
        <strong>+ 1× Hauptaktion:</strong> Angriff, Zauber, Tür interagieren, Trank trinken ODER Zustand behandeln.
      </div>

      <h3>Schwierigkeitsgrade (SG)</h3>
      <table class="ref-table">
        <tr><th>SG</th><th>Grad</th><th>Typische Spielsituation</th></tr>
        <tr><td><strong>SG 4</strong></td><td>Leicht</td><td>Morsche Holztür eintreten, Feuer löschen</td></tr>
        <tr><td><strong>SG 6</strong></td><td>Standard</td><td>Eisenschloss knacken, Pfeilfalle entgehen</td></tr>
        <tr><td><strong>SG 8</strong></td><td>Schwer</td><td>Verriegelter Eichenriegel, Rune bannen</td></tr>
        <tr><td><strong>SG 10</strong></td><td>Heroisch</td><td>Meister-Schatzkammer, Dämonen-Bannkreis</td></tr>
      </table>

      <h3>Taktisches Gelände im Abenteuerbuch</h3>
      <ul style="font-size: 8.4pt;">
        <li><strong style="color:#b22222;">Rote Kante:</strong> Unpassierbar (Mauer, Abgrund, Gitter). Blockiert Sichtlinie!</li>
        <li><strong style="color:#d97706;">Gelbe Kante:</strong> Schwieriges Gelände (Schutt/Netze) &rarr; kostet 2 BP/Feld.</li>
        <li><strong style="color:#2563eb;">Blaue Kante:</strong> Wasser &rarr; 2 BP/Feld, löscht automatisch Brandzustand!</li>
      </ul>

      <h3>Kern-Zustände auf einen Blick</h3>
      <div style="font-size: 9pt; line-height: 1.35;">
        🔥 <strong>Brennend:</strong> 1 Feuerschaden zu Rundenbeginn. Löschen: GES SG 4.<br>
        ☠️ <strong>Vergiftet:</strong> 1 Schaden + Nachteil auf KRA/GES. Heilung: ZÄH SG 6.<br>
        🕸️ <strong>Verlangsamt:</strong> Halbe Bewegung. Befreien: KRA SG 4.<br>
        👤 <strong>Verborgen:</strong> Kann nicht anvisiert werden; nächster Angriff mit Vorteil.<br>
        💫 <strong>Betäubt:</strong> Standee liegt flach! Aufstehen verbraucht Zug.
      </div>
    `
  },

  // ==========================================
  // SEITE 24: RÜCKSEITE (BACKCOVER)
  // ==========================================
  {
    num: 24,
    type: 'backcover',
    title: 'VON HELDEN UND MONSTERN',
    subtitle: 'Das kompakte Dark-Fantasy Kampagnenspiel',
    imgFile: 'dark_fantasy_book_backcover_illustration_of_exactly_four_hero_e787a3bd-949a-46b1-818b-ee968aa59075_1.png',
    prompt: '/imagine prompt: magnificent ornamental medieval dark fantasy book cover backplate, carved gothic stone arches, central embossed brass medallion of four adventurers silhouettes around campfire, hand-colored woodcut, bold clean black outlines, deep dark leather brown, antique gold and aged bronze colors --ar 3:4 --v 6.1 --no text'
  }
];

// Helper: Prüft Bildexistenz und liefert den HTML-Pfad zurück
function resolveArtSrc(imgFile) {
  if (!imgFile) return null;
  const fullPath = path.join(ART_DIR_FS, imgFile);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Fehlende Regelbuch-Illustration: ${fullPath}`);
  }
  return `${ART_BASE_REL}/${encodeURIComponent(imgFile)}`;
}

// Helper: Escaped Attributwerte sicher für HTML
function escapeAttr(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Helper: Generiert das HTML einer einzelnen A5-Seite (mit echtem CSS-Float oder zentriertem Bild-Layout)
function renderA5Page(page) {
  const isLeftPage = (page.num % 2 === 0);
  const pageClass = isLeftPage ? 'a5-page left-page' : 'a5-page right-page';
  const imgSrc = resolveArtSrc(page.imgFile);
  const safeTitle = escapeAttr(page.title);
  const commentBadge = `<button type="button" class="page-comment-badge" data-badge-page="${page.num}" onclick="openCommentForPage(${page.num})" title="Kommentar zu Seite ${page.num} (${safeTitle}) bearbeiten">💬 Notiz S.${page.num}</button>`;

  if (page.type === 'cover') {
    return `
      <div class="${pageClass} cover-page" id="page-${page.num}" data-page-num="${page.num}" data-page-title="${safeTitle}">
        ${commentBadge}
        <div class="cover-img-wrap">
          <img src="${imgSrc}" alt="${page.title}" style="width:100%; height:100%; object-fit:cover; display:block;" />
        </div>
        <div class="cover-overlay">
          <div class="cover-titles">
            <h3>KAMPAGNEN-REGELWERK</h3>
            <h1>VON HELDEN UND MONSTERN</h1>
            <h2>Buch der Regeln &amp; Grundmechaniken</h2>
          </div>
          <div class="cover-badge">OFFIZIELLES REGELHEFT</div>
        </div>
      </div>
    `;
  }

  if (page.type === 'backcover') {
    return `
      <div class="${pageClass} backcover-page" id="page-${page.num}" data-page-num="${page.num}" data-page-title="${safeTitle}">
        ${commentBadge}
        <div class="cover-img-wrap">
          <img src="${imgSrc}" alt="Rückseite — Vier Helden am Lagerfeuer" style="width:100%; height:100%; object-fit:cover; display:block;" />
        </div>
        <div class="backcover-edition-bottom">EDITION 2026</div>
      </div>
    `;
  }

  const layout = page.imgLayout || (isLeftPage ? 'float-left' : 'float-right');
  const imgW = page.imgWidth || (layout === 'bottom-center' ? '76mm' : '46mm');
  const imgH = page.imgHeight || (layout === 'bottom-center' ? '57mm' : '34.5mm');
  const imgSizeStyle = `width: ${imgW}; height: ${imgH};`;

  if (layout === 'bottom-center' || layout === 'top-center') {
    const isTop = (layout === 'top-center');
    const imgMarkup = `
          <div class="center-img-box${isTop ? ' top-pos' : ''}">
            <img src="${imgSrc}" alt="${page.imageDesc || page.title}" />
          </div>`;
    const bodyMarkup = `
          <div class="flow-body">
            ${page.content}
          </div>`;
    return `
      <div class="${pageClass}" id="page-${page.num}" data-page-num="${page.num}" data-page-title="${safeTitle}">
        ${commentBadge}
        <div class="page-header-line">
          <span>${page.runningHeader || 'VON HELDEN UND MONSTERN'}</span>
          <span class="page-num">Seite ${page.num}</span>
        </div>
        <h1>${page.title}</h1>
        <div class="page-content-flow flow-bottom-center">
          ${isTop ? imgMarkup + bodyMarkup : bodyMarkup + imgMarkup}
        </div>
        <div class="page-footer-line">
          <span>VON HELDEN UND MONSTERN</span>
          <span>SEITE ${page.num}</span>
        </div>
      </div>
    `;
  }

  // Float-Style Image Box:
  // - Linke Seiten (gerade): Oben Links (float: left)
  // - Rechte Seiten (ungerade): Unten Rechts (float-bottom-spacer + float: right, clear: right)
  const floatClass = (layout === 'float-left') ? 'img-float-left' : 'img-float-right';
  const bottomSpacer = (layout === 'float-left') ? '' : '<div class="float-bottom-spacer"></div>';

  const imgBox = `
    ${bottomSpacer}
    <div class="float-img-box ${floatClass}" style="${imgSizeStyle}">
      <img src="${imgSrc}" alt="${page.imageDesc || page.title}" />
    </div>
  `;

  return `
    <div class="${pageClass}" id="page-${page.num}" data-page-num="${page.num}" data-page-title="${safeTitle}">
      ${commentBadge}
      <div class="page-header-line">
        <span>${page.runningHeader || 'VON HELDEN UND MONSTERN'}</span>
        <span class="page-num">Seite ${page.num}</span>
      </div>
      <h1>${page.title}</h1>
      <div class="page-content-flow">
        ${imgBox}
        ${page.content}
      </div>
      <div class="page-footer-line">
        <span>VON HELDEN UND MONSTERN</span>
        <span>SEITE ${page.num}</span>
      </div>
    </div>
  `;
}

// =========================================================================
// IMPOSITION: 6 A4 BÖGEN (Duplex Saddle-Stitch)
// =========================================================================
const SHEETS = [
  { sheetNum: 1, side: 'Vorderseite (Außen)', leftPageNum: 24, rightPageNum: 1 },
  { sheetNum: 1, side: 'Rückseite (Innen)',  leftPageNum: 2,  rightPageNum: 23 },

  { sheetNum: 2, side: 'Vorderseite (Außen)', leftPageNum: 22, rightPageNum: 3 },
  { sheetNum: 2, side: 'Rückseite (Innen)',  leftPageNum: 4,  rightPageNum: 21 },

  { sheetNum: 3, side: 'Vorderseite (Außen)', leftPageNum: 20, rightPageNum: 5 },
  { sheetNum: 3, side: 'Rückseite (Innen)',  leftPageNum: 6,  rightPageNum: 19 },

  { sheetNum: 4, side: 'Vorderseite (Außen)', leftPageNum: 18, rightPageNum: 7 },
  { sheetNum: 4, side: 'Rückseite (Innen)',  leftPageNum: 8,  rightPageNum: 17 },

  { sheetNum: 5, side: 'Vorderseite (Außen)', leftPageNum: 16, rightPageNum: 9 },
  { sheetNum: 5, side: 'Rückseite (Innen)',  leftPageNum: 10, rightPageNum: 15 },

  { sheetNum: 6, side: 'Vorderseite (Außen)', leftPageNum: 14, rightPageNum: 11 },
  { sheetNum: 6, side: 'Rückseite (Innen - Centerfold)', leftPageNum: 12, rightPageNum: 13 }
];

function renderNoteCard(page, sideLabel) {
  const safeTitle = escapeAttr(page.title);
  return `
    <div class="note-card" data-note-card="${page.num}">
      <div class="note-card-header">
        <span class="note-card-title"><strong>Seite ${page.num}</strong> (${sideLabel}) — ${safeTitle}</span>
        <div class="note-card-actions">
          <span class="note-status" data-note-status="${page.num}"></span>
          <button type="button" class="note-clear-btn" onclick="clearPageComment(${page.num})" title="Kommentar für Seite ${page.num} leeren">✕</button>
        </div>
      </div>
      <textarea
        class="note-textarea"
        data-comment-page="${page.num}"
        rows="2"
        placeholder="Notiz / Änderungswunsch zu Seite ${page.num} (${safeTitle})…"
      ></textarea>
    </div>
  `;
}

let sheetsHtml = '';
SHEETS.forEach(s => {
  const leftP = PAGES.find(p => p.num === s.leftPageNum);
  const rightP = PAGES.find(p => p.num === s.rightPageNum);
  const sheetId = `sheet-${s.sheetNum}-${s.side.includes('Vorderseite') ? 'front' : 'back'}`;

  sheetsHtml += `
    <!-- BOGEN ${s.sheetNum} (${s.side}): S. ${s.leftPageNum} & S. ${s.rightPageNum} -->
    <div class="sheet-wrapper" data-sheet-id="${sheetId}">
      <div class="sheet-label-bar">
        <span>Bogen ${s.sheetNum} — ${s.side}</span>
        <span>Links: Seite ${s.leftPageNum} &nbsp;|&nbsp; Rechts: Seite ${s.rightPageNum}</span>
      </div>
      <div class="a4-sheet" id="${sheetId}">
        <div class="fold-line"></div>
        <div class="stitch-mark" style="top: 30mm;"></div>
        <div class="stitch-mark" style="top: 80mm;"></div>
        <div class="stitch-mark" style="top: 130mm;"></div>
        <div class="stitch-mark" style="top: 180mm;"></div>

        ${renderA5Page(leftP)}
        ${renderA5Page(rightP)}
      </div>
      <div class="sheet-notes-bar">
        ${renderNoteCard(leftP, 'Links')}
        ${renderNoteCard(rightP, 'Rechts')}
      </div>
    </div>
  `;
});

const PAGES_META_JSON = JSON.stringify(
  [...PAGES]
    .sort((a, b) => a.num - b.num)
    .map(p => ({ num: p.num, title: p.title, runningHeader: p.runningHeader || '' }))
);

// Prompt Catalog Generation (.md file)
let mdCatalog = `# Midjourney Farb-Prompts für das 24-seitige A5 Regelheft

> **Stil-Vorgabe:** Kräftige saubere schwarze Holzschnitt-Konturen (*bold clean black outlines*), handkoloriert mit flachen, lebendigen Farbfüllungen (*hand-colored woodcut illustration, flat vibrant comic cell shading*), stimmungsvolle Farbpalette im Dark-Fantasy-Retro-Stil, filmisches Kerzen- und Fackellicht (*cinematic lighting*), **randlos freigestellt ohne Text**.  
> **Format:** \`--ar 4:3\` für innere Seiten-Vignetten, \`--ar 3:4\` für Cover/Backcover.  
> **Midjourney Version:** \`--v 6.1\`

---

`;

PAGES.forEach(p => {
  if (p.prompt) {
    mdCatalog += `### Seite ${p.num}: ${p.title}\n`;
    mdCatalog += `* **Platzierung im Heft:** ${p.num % 2 === 0 ? 'Oben Links (Top-Left, float: left)' : 'Unten Rechts (Bottom-Right, float: right)'}\n`;
    mdCatalog += `* **Bildinhalt:** ${p.imageDesc || p.title}\n`;
    mdCatalog += `\`\`\`text\n${p.prompt}\n\`\`\`\n\n`;
  }
});

fs.writeFileSync(PROMPTS_MD, mdCatalog, 'utf8');

// Full HTML Document Template
const FULL_HTML = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>RV_Quest — 24-seitiges A5 Regelheft (Druckvorlage A4 Duplex)</title>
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

    /* SCREEN TOP BAR */
    #screen-header {
      background: #25201b;
      border-bottom: 2px solid #d4af37;
      padding: 12px 24px;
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
      font-size: 16px;
      font-weight: 700;
    }
    .header-info {
      font-size: 12px;
      color: #b5a898;
    }
    .btn-print, .btn-tool {
      background: #8b2500;
      color: #fff;
      border: 1px solid rgba(212, 175, 55, 0.35);
      padding: 8px 14px;
      border-radius: 6px;
      font-family: 'Cinzel', serif;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.15s, border-color 0.15s, transform 0.1s;
      white-space: nowrap;
    }
    .btn-print:hover { background: #b22222; }
    .btn-tool {
      background: #332a22;
      color: #f1d08a;
      border-color: rgba(212, 175, 55, 0.45);
    }
    .btn-tool:hover { background: #46392e; border-color: #d4af37; }
    .btn-tool.active { background: #5a3f18; border-color: #f1d08a; color: #fff; }

    /* SCREEN SHEET WRAPPER & NOTES BAR */
    .sheet-wrapper {
      width: 297mm;
      margin: 26px auto 34px auto;
    }
    .sheet-label-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 4px 10px;
      margin-bottom: 6px;
      font-family: 'Cinzel', serif;
      font-size: 11px;
      color: #cbbba6;
      background: rgba(37, 32, 27, 0.85);
      border: 1px solid #44392f;
      border-radius: 5px;
    }

    /* A4 PRINT SHEET (297 x 210 mm) */
    .a4-sheet {
      width: 297mm;
      height: 210mm;
      margin: 0;
      background: #fff;
      display: flex;
      position: relative;
      box-shadow: 0 10px 25px rgba(0,0,0,0.6);
      page-break-after: always;
      overflow: hidden;
    }

    /* PER-PAGE COMMENT BADGE (SCREEN ONLY) */
    .page-comment-badge {
      position: absolute;
      top: 2.2mm;
      z-index: 25;
      background: rgba(37, 32, 27, 0.86);
      color: #e8dcc8;
      border: 1px solid rgba(212, 175, 55, 0.55);
      border-radius: 4px;
      padding: 2px 7px;
      font-family: 'Crimson Pro', Georgia, serif;
      font-size: 10px;
      font-weight: 700;
      cursor: pointer;
      opacity: 0.72;
      transition: opacity 0.15s, background 0.15s, transform 0.15s;
    }
    .a5-page.left-page .page-comment-badge { left: 12mm; }
    .a5-page.right-page .page-comment-badge { right: 12mm; }
    .a5-page:hover .page-comment-badge,
    .page-comment-badge:focus {
      opacity: 1;
    }
    .page-comment-badge.has-comment {
      opacity: 1;
      background: #8b2500;
      color: #fff3d1;
      border-color: #f1d08a;
      box-shadow: 0 2px 6px rgba(0,0,0,0.35);
    }

    .a5-page.page-flash {
      outline: 3px solid #f1d08a;
      outline-offset: -3px;
    }

    /* SHEET NOTES BAR BELOW EACH A4 SPREAD */
    .sheet-notes-bar {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-top: 8px;
    }
    body.hide-inline-notes .sheet-notes-bar {
      display: none;
    }
    .note-card {
      background: #231e19;
      border: 1px solid #493c31;
      border-radius: 6px;
      padding: 8px 10px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.35);
      transition: border-color 0.15s, background 0.15s;
    }
    .note-card.has-comment {
      border-color: #d4af37;
      background: #2a221a;
    }
    .note-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 5px;
      gap: 8px;
    }
    .note-card-title {
      font-size: 12px;
      color: #f1d08a;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .note-card-actions {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .note-status {
      font-size: 10.5px;
      color: #9bb88c;
    }
    .note-clear-btn {
      background: transparent;
      border: 1px solid #5a4b3d;
      color: #b5a898;
      border-radius: 4px;
      font-size: 10px;
      padding: 1px 5px;
      cursor: pointer;
    }
    .note-clear-btn:hover {
      background: #6b221a;
      border-color: #c86455;
      color: #fff;
    }
    .note-textarea {
      width: 100%;
      min-height: 46px;
      resize: vertical;
      background: #171310;
      color: #f2e8d8;
      border: 1px solid #44392f;
      border-radius: 4px;
      padding: 6px 8px;
      font-family: 'Crimson Pro', Georgia, serif;
      font-size: 13px;
      line-height: 1.35;
    }
    .note-textarea:focus {
      outline: none;
      border-color: #d4af37;
    }

    /* COMMENTS OVERVIEW DRAWER */
    #drawer-backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.55);
      z-index: 10000;
    }
    #drawer-backdrop.open { display: block; }
    #comments-drawer {
      position: fixed;
      top: 0;
      right: -460px;
      width: 440px;
      max-width: 95vw;
      height: 100vh;
      background: #1e1a16;
      border-left: 2px solid #d4af37;
      z-index: 10001;
      display: flex;
      flex-direction: column;
      box-shadow: -8px 0 30px rgba(0,0,0,0.7);
      transition: right 0.2s ease;
    }
    #comments-drawer.open { right: 0; }
    .drawer-header {
      padding: 14px 16px;
      background: #25201b;
      border-bottom: 1px solid #44392f;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .drawer-title {
      font-family: 'Cinzel', serif;
      color: #f1d08a;
      font-size: 14px;
      font-weight: 700;
    }
    .drawer-toolbar {
      padding: 10px 16px;
      background: #211c17;
      border-bottom: 1px solid #382f27;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
      justify-content: space-between;
    }
    .drawer-btn {
      background: #332a22;
      color: #e8dcc8;
      border: 1px solid #594a3c;
      border-radius: 4px;
      padding: 4px 9px;
      font-size: 11.5px;
      cursor: pointer;
    }
    .drawer-btn:hover { background: #473a2f; border-color: #d4af37; }
    .drawer-btn.active { background: #8b2500; border-color: #f1d08a; color: #fff; }
    .drawer-btn.danger:hover { background: #7b1e16; border-color: #e07060; }
    .drawer-list {
      flex: 1;
      overflow-y: auto;
      padding: 12px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .drawer-item {
      background: #26201b;
      border: 1px solid #44392f;
      border-radius: 6px;
      padding: 8px 10px;
    }
    .drawer-item.has-comment {
      border-color: #d4af37;
    }
    .drawer-item-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
      gap: 8px;
    }
    .drawer-item-title {
      font-size: 12.5px;
      color: #f1d08a;
      font-weight: 700;
    }
    .drawer-jump-btn {
      background: #3a3026;
      color: #f1d08a;
      border: 1px solid #6b5844;
      border-radius: 4px;
      font-size: 11px;
      padding: 2px 7px;
      cursor: pointer;
    }
    .drawer-jump-btn:hover { background: #544333; }
    .drawer-footer {
      padding: 10px 16px;
      background: #25201b;
      border-top: 1px solid #44392f;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      justify-content: space-between;
    }
    #toast-msg {
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: #2d241c;
      color: #f1d08a;
      border: 1px solid #d4af37;
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 13px;
      z-index: 10002;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s;
      box-shadow: 0 6px 20px rgba(0,0,0,0.6);
    }
    #toast-msg.visible { opacity: 1; }

    /* CENTER FOLD & SOWING MARKS */
    .fold-line {
      position: absolute;
      left: 148.5mm;
      top: 0;
      bottom: 0;
      width: 1px;
      border-left: 1px dashed rgba(160, 140, 120, 0.3);
      z-index: 100;
      pointer-events: none;
    }
    .stitch-mark {
      position: absolute;
      left: 148.5mm;
      width: 2.5px;
      height: 2.5px;
      border-radius: 50%;
      background: rgba(70, 58, 46, 0.55);
      transform: translate(-50%, -50%);
      z-index: 101;
      pointer-events: none;
    }
    .stitch-mark::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      width: 6px;
      height: 0.6px;
      background: rgba(70, 58, 46, 0.45);
      transform: translate(-50%, -50%);
    }

    /* A5 PAGE (148.5 x 210 mm) */
    .a5-page {
      width: 148.5mm;
      height: 210mm;
      padding: 10mm 12mm 10mm 14mm;
      position: relative;
      background: #faf6ee;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .a5-page.left-page {
      padding: 10mm 14mm 10mm 12mm;
    }

    /* RUNNING HEADERS & FOOTERS */
    .page-header-line {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #c9bca8;
      padding-bottom: 2px;
      margin-bottom: 5px;
      font-family: 'Cinzel', serif;
      font-size: 8.8pt;\n      color: #7d6b58;
      letter-spacing: 0.5px;
    }
    .page-footer-line {
      margin-top: auto;
      border-top: 1px solid #c9bca8;
      padding-top: 2px;
      display: flex;
      justify-content: space-between;
      font-family: 'Cinzel', serif;
      font-size: 8.5pt;\n      color: #7d6b58;
    }
    .page-num {
      font-weight: 700;
      color: #2b231d;
    }

    /* TYPOGRAPHY */
    h1, h2, h3, h4 {
      font-family: 'Cinzel', serif;
      color: #3b180e;
      margin: 0 0 5px 0;
      line-height: 1.15;
    }
    h1 { font-size: 16pt; font-weight: 900; border-bottom: 2px solid #d4af37; padding-bottom: 3px; margin: 0 0 6px 0; }
    h2 { font-size: 13pt; font-weight: 700; color: #5c2c16; margin: 8px 0 4px 0; }
    h3 { font-size: 11.5pt; font-weight: 700; color: #2b231d; margin: 5px 0 2px 0; }
    
    p {
      margin: 0 0 5px 0;
      font-size: 11pt;\n      line-height: 1.38;
      text-align: justify;
    }
    ul, ol {
      margin: 0 0 5px 0;
      padding-left: 14px;
      font-size: 10.5pt;\n      line-height: 1.35;
    }
    li { margin-bottom: 2px; }

    /* CONTENT FLOW WITH CSS FLOAT OR CENTERED BOTTOM IMAGE */
    .page-content-flow {
      flex: 1;
      display: block; /* Normal block flow for float wrapping! */
      min-height: 0;
    }
    .page-content-flow.flow-bottom-center {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .flow-body {
      display: block;
      flex: 0 0 auto;
    }
    .center-img-box {
      flex: 1 1 0;
      min-height: 28mm;
      max-height: 88mm;
      max-width: 100%;
      aspect-ratio: 4 / 3;
      width: auto;
      margin: 6px auto 2px auto;
      border: 1.5px solid #8c7355;
      background: #1a1612;
      box-shadow: 2px 3px 8px rgba(0,0,0,0.24);
      border-radius: 5px;
      overflow: hidden;
    }
    .center-img-box.top-pos {
      margin: 2px auto 8px auto;
    }
    .center-img-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    /* FLOAT IMAGE BOXES (4:3 Illustrationen) */
    .float-img-box {
      width: 46mm;
      height: 34.5mm;
      border: 1.5px solid #8c7355;
      background: #1a1612;
      box-shadow: 2px 3px 7px rgba(0,0,0,0.22);
      border-radius: 4px;
      overflow: hidden;
    }
    .float-img-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .img-float-left {
      float: left;
      margin: 2px 10px 6px 0;
    }
    .float-bottom-spacer {
      float: right;
      width: 0;
      height: 125mm;
    }
    .img-float-right {
      float: right;
      clear: right;
      margin: 6px 0 0 10px;
    }

    /* TOC STYLING (block container so rows wrap naturally beside Top-Left float) */
    .toc-container {
      display: block;
      margin-top: 4px;
    }
    .toc-group {
      margin-bottom: 5px;
    }
    .toc-group-title {
      font-family: 'Cinzel', serif;
      font-size: 9.5pt;\n      font-weight: bold;\n      color: #8b2500;
      border-bottom: 1px solid #d4af37;
      padding-bottom: 1px;
      margin-bottom: 3px;
    }
    .toc-row {
      display: flex;
      align-items: baseline;
      font-size: 9.8pt;\n      line-height: 1.45;
    }
    .toc-row.toc-sub {
      padding-left: 8px;
      color: #4a3e35;
      font-style: italic;
    }
    .toc-title {
      flex-shrink: 0;
    }
    .toc-dots {
      flex: 1;
      border-bottom: 1px dotted #b8aa98;
      margin: 0 4px;
      height: 1px;
    }
    .toc-page {
      flex-shrink: 0;
      font-family: 'Cinzel', serif;
      font-weight: bold;
      color: #2b231d;
    }

    /* RULE BOXES */
    .rule-box {
      background: #f0e6d2;
      border-left: 3px solid #8b2500;
      padding: 4px 7px;
      margin: 4px 0;
      font-size: 10.2pt;\n      line-height: 1.32;
      border-radius: 0 3px 3px 0;
    }
    .rule-box strong { color: #8b2500; }

    /* ANATOMY DIAGRAMS */
    .anatomy-diagram {
      border: 1px solid #8c7355;
      background: #fff;
      padding: 5px;
      border-radius: 4px;
      display: flex;
      gap: 8px;
      align-items: center;
      margin: 4px 0;
      box-shadow: 1px 2px 5px rgba(0,0,0,0.06);
    }
    .anatomy-legend {
      flex: 1;
      font-size: 7.8pt;
      line-height: 1.22;
    }
    .anatomy-legend p {
      margin: 0 0 2px 0;
      text-align: left;
    }
    .pill-callout {
      display: inline-block;
      width: 13px;
      height: 13px;
      line-height: 13px;
      text-align: center;
      border-radius: 50%;
      background: #8b2500;
      color: #fff;
      font-weight: bold;
      font-size: 6.8pt;
      font-family: sans-serif;
      margin-right: 2px;
    }

    /* TOKEN SHOWCASE */
    .token-showcase-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 5px;
      margin: 4px 0;
    }
    .token-showcase-item {
      display: flex;
      align-items: center;
      gap: 5px;
      background: #f3ecd9;
      border: 1px solid #c9bca8;
      border-radius: 4px;
      padding: 3px 5px;
    }
    .token-showcase-desc {
      font-size: 7.5pt;
      line-height: 1.15;
    }
    .token-showcase-desc strong {
      display: block;
      color: #5c2c16;
      font-family: 'Cinzel', serif;
    }

    /* REFERENCE TABLE */
    .ref-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.8pt;
      margin: 4px 0;
    }
    .ref-table th {
      text-align: left;
      border-bottom: 1.5px solid #7d6b58;
      font-family: 'Cinzel', serif;
      padding: 1px 2px;
    }
    .ref-table td {
      padding: 2px;
      border-bottom: 1px solid #dcd3c1;
    }

    /* COVER & BACKCOVER */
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
    .cover-overlay {
      position: relative;
      z-index: 2;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 16mm 12mm 12mm 12mm;
      background: linear-gradient(to bottom, rgba(15,12,10,0.82) 0%, rgba(15,12,10,0) 32%, rgba(15,12,10,0) 70%, rgba(15,12,10,0.88) 94%);
    }
    .cover-titles h3 { font-size: 10pt; letter-spacing: 2px; color: #d4af37; margin-bottom: 4px; text-shadow: 0 2px 5px #000; }
    .cover-titles h1 { font-size: 20pt; color: #fff; border-bottom: none; margin-bottom: 3px; text-shadow: 0 2px 8px #000; }
    .cover-titles h2 { font-size: 11pt; color: #e5c158; font-style: italic; text-shadow: 0 2px 5px #000; }
    .cover-badge {
      display: inline-block;
      padding: 4px 14px;
      border: 1px solid #d4af37;
      color: #d4af37;
      font-family: 'Cinzel', serif;
      font-size: 8.5pt;
      letter-spacing: 2px;
      margin: 0 auto;
      border-radius: 3px;
      background: rgba(0,0,0,0.72);
    }

    .backcover-page {
      background: #14110e;
      color: #d5c8b5;
      padding: 0;
      text-align: center;
      position: relative;
      border-right: 1px solid #332b24;
    }
    .backcover-edition-bottom {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 7mm;
      z-index: 3;
      text-align: center;
      font-family: 'Cinzel', serif;
      font-size: 9pt;
      font-weight: 700;
      letter-spacing: 2px;
      color: #f1d08a;
      text-shadow: 0 1px 4px #000, 0 0 8px rgba(0,0,0,0.9);
    }

    @media print {
      body { background: transparent; }
      #screen-header,
      .sheet-label-bar,
      .sheet-notes-bar,
      .note-card,
      .note-textarea,
      .page-comment-badge,
      #comments-drawer,
      #comments-drawer.open,
      #drawer-backdrop,
      #drawer-backdrop.open,
      #toast-msg {
        display: none !important;
      }
      .a5-page.page-flash {
        outline: none !important;
      }
      .sheet-wrapper {
        width: auto;
        margin: 0;
        padding: 0;
      }
      .a4-sheet {
        margin: 0;
        box-shadow: none;
        page-break-after: always;
      }
    }
  </style>
</head>
<body>

  <div id="screen-header">
    <div>
      <div class="header-title">📖 RV_Quest — Das Buch der Regeln (A5 Heft, 24 Seiten)</div>
      <div class="header-info">Druckvorlage ausgeschossen für 6 Bogen A4 Querformat Duplex | Notizen pro Seite werden lokal im Browser gespeichert</div>
    </div>
    <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
      <button type="button" class="btn-tool" id="btn-toggle-inline" onclick="toggleInlineNotes()">📝 Notizfelder: An</button>
      <button type="button" class="btn-tool" id="btn-open-drawer" onclick="toggleDrawer(true)">💬 Kommentare (<span id="comment-count">0</span>)</button>
      <button type="button" class="btn-tool" onclick="copyCommentsMarkdown()">📋 Kopieren (MD)</button>
      <button type="button" class="btn-tool" onclick="exportCommentsMarkdown()">⬇ Export (.md)</button>
      <button type="button" class="btn-tool" onclick="exportCommentsJson()">💾 Backup (.json)</button>
      <button type="button" class="btn-tool" onclick="document.getElementById('import-json-input').click()">📂 Import (.json)</button>
      <button type="button" class="btn-print" onclick="window.print()">🖨️ Drucken / PDF (A4 Duplex)</button>
    </div>
  </div>

  ${sheetsHtml}

  <div id="drawer-backdrop" onclick="toggleDrawer(false)"></div>
  <aside id="comments-drawer" aria-label="Seiten-Kommentare">
    <div class="drawer-header">
      <div class="drawer-title">💬 Seiten-Kommentare (Seite 1–24)</div>
      <button type="button" class="drawer-btn" onclick="toggleDrawer(false)">✕ Schließen</button>
    </div>
    <div class="drawer-toolbar">
      <div style="display: flex; gap: 6px;">
        <button type="button" class="drawer-btn active" id="filter-all-btn" onclick="setDrawerFilter(false)">Alle (24)</button>
        <button type="button" class="drawer-btn" id="filter-only-btn" onclick="setDrawerFilter(true)">Nur kommentierte (<span id="drawer-count">0</span>)</button>
      </div>
      <button type="button" class="drawer-btn" onclick="copyCommentsMarkdown()">📋 MD kopieren</button>
    </div>
    <div class="drawer-list" id="drawer-list"></div>
    <div class="drawer-footer">
      <div style="display: flex; gap: 6px;">
        <button type="button" class="drawer-btn" onclick="exportCommentsMarkdown()">⬇ Export (.md)</button>
        <button type="button" class="drawer-btn" onclick="exportCommentsJson()">⬇ Backup (.json)</button>
        <button type="button" class="drawer-btn" onclick="document.getElementById('import-json-input').click()">⬆ Import (.json)</button>
        <input type="file" id="import-json-input" accept=".json,application/json" style="display:none" onchange="importCommentsJson(event)" />
      </div>
      <button type="button" class="drawer-btn danger" onclick="clearAllComments()">🗑 Alle löschen</button>
    </div>
  </aside>
  <div id="toast-msg"></div>

  <script>
    (function () {
      var STORAGE_KEY = 'rvquest_rules_book_a5_comments_v1';
      var UI_PREF_KEY = 'rvquest_rules_book_a5_hide_inline_v1';
      var PAGES_META = ${PAGES_META_JSON};
      var comments = {};
      var filterOnlyCommented = false;

      function loadComments() {
        try {
          var raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            var parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') comments = parsed;
          }
        } catch (e) {
          console.warn('localStorage load failed:', e);
        }
      }

      function saveComments() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
        } catch (e) {
          console.warn('localStorage save failed:', e);
        }
      }

      function showToast(msg) {
        var el = document.getElementById('toast-msg');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('visible');
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(function () {
          el.classList.remove('visible');
        }, 2200);
      }

      function getCommentText(pageNum) {
        var entry = comments[String(pageNum)];
        if (!entry) return '';
        return typeof entry === 'string' ? entry : (entry.text || '');
      }

      function setCommentText(pageNum, text, sourceTag) {
        var key = String(pageNum);
        var trimmed = (text || '').trim();
        if (trimmed) {
          comments[key] = { text: text, updatedAt: new Date().toISOString() };
        } else {
          delete comments[key];
        }
        saveComments();
        syncPageUI(pageNum, sourceTag);
        updateCounts();
        if (filterOnlyCommented && sourceTag !== 'drawer-render') {
          renderDrawer();
        }
      }

      function syncPageUI(pageNum, sourceTag) {
        var val = getCommentText(pageNum);
        var has = val.trim().length > 0;

        if (sourceTag !== 'inline') {
          var inlineTa = document.querySelector('.note-textarea[data-comment-page="' + pageNum + '"]');
          if (inlineTa && inlineTa.value !== val) inlineTa.value = val;
        }
        if (sourceTag !== 'drawer') {
          var drawerTa = document.querySelector('.drawer-textarea[data-drawer-page="' + pageNum + '"]');
          if (drawerTa && drawerTa.value !== val) drawerTa.value = val;
        }

        var card = document.querySelector('.note-card[data-note-card="' + pageNum + '"]');
        if (card) card.classList.toggle('has-comment', has);

        var statusEl = document.querySelector('[data-note-status="' + pageNum + '"]');
        if (statusEl) statusEl.textContent = has ? '✓ Gespeichert' : '';

        var badge = document.querySelector('.page-comment-badge[data-badge-page="' + pageNum + '"]');
        if (badge) {
          badge.classList.toggle('has-comment', has);
          badge.textContent = has ? '📝 Notiz S.' + pageNum : '💬 Notiz S.' + pageNum;
        }

        var drawerItem = document.querySelector('.drawer-item[data-drawer-item="' + pageNum + '"]');
        if (drawerItem) drawerItem.classList.toggle('has-comment', has);
      }

      function updateCounts() {
        var count = 0;
        for (var i = 0; i < PAGES_META.length; i++) {
          if (getCommentText(PAGES_META[i].num).trim().length > 0) count++;
        }
        var c1 = document.getElementById('comment-count');
        var c2 = document.getElementById('drawer-count');
        if (c1) c1.textContent = String(count);
        if (c2) c2.textContent = String(count);
      }

      function renderDrawer() {
        var list = document.getElementById('drawer-list');
        if (!list) return;
        list.innerHTML = '';

        var shown = 0;
        for (var i = 0; i < PAGES_META.length; i++) {
          var meta = PAGES_META[i];
          var val = getCommentText(meta.num);
          var has = val.trim().length > 0;
          if (filterOnlyCommented && !has) continue;
          shown++;

          var item = document.createElement('div');
          item.className = 'drawer-item' + (has ? ' has-comment' : '');
          item.setAttribute('data-drawer-item', String(meta.num));

          var top = document.createElement('div');
          top.className = 'drawer-item-top';

          var title = document.createElement('span');
          title.className = 'drawer-item-title';
          title.textContent = 'Seite ' + meta.num + ' — ' + meta.title;

          var jumpBtn = document.createElement('button');
          jumpBtn.type = 'button';
          jumpBtn.className = 'drawer-jump-btn';
          jumpBtn.textContent = '↗ Zur Seite';
          jumpBtn.setAttribute('data-jump-page', String(meta.num));
          jumpBtn.addEventListener('click', function () {
            var pNum = Number(this.getAttribute('data-jump-page'));
            jumpToPage(pNum);
          });

          top.appendChild(title);
          top.appendChild(jumpBtn);

          var ta = document.createElement('textarea');
          ta.className = 'note-textarea drawer-textarea';
          ta.rows = 2;
          ta.setAttribute('data-drawer-page', String(meta.num));
          ta.placeholder = 'Kommentar zu Seite ' + meta.num + '…';
          ta.value = val;
          ta.addEventListener('input', function () {
            var pNum = Number(this.getAttribute('data-drawer-page'));
            setCommentText(pNum, this.value, 'drawer');
          });

          item.appendChild(top);
          item.appendChild(ta);
          list.appendChild(item);
        }

        if (shown === 0) {
          var empty = document.createElement('div');
          empty.style.cssText = 'color:#b5a898; font-size:13px; text-align:center; padding:24px 8px;';
          empty.textContent = 'Noch keine Kommentare vorhanden.';
          list.appendChild(empty);
        }
      }

      function jumpToPage(pageNum) {
        var pageEl = document.getElementById('page-' + pageNum);
        if (pageEl) {
          pageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          pageEl.classList.add('page-flash');
          setTimeout(function () { pageEl.classList.remove('page-flash'); }, 1500);
        }
      }

      function buildMarkdownExport() {
        var lines = ['# RV_Quest Regelheft (A5) — Seiten-Kommentare', ''];
        var any = false;
        for (var i = 0; i < PAGES_META.length; i++) {
          var meta = PAGES_META[i];
          var txt = getCommentText(meta.num).trim();
          if (!txt) continue;
          any = true;
          lines.push('## Seite ' + meta.num + ' — ' + meta.title);
          lines.push(txt);
          lines.push('');
        }
        return any ? lines.join(String.fromCharCode(10)) : '';
      }

      function downloadFile(filename, content, mime) {
        var blob = new Blob([content], { type: mime });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      }

      window.openCommentForPage = function (pageNum) {
        var hidden = document.body.classList.contains('hide-inline-notes');
        if (!hidden) {
          var ta = document.querySelector('.note-textarea[data-comment-page="' + pageNum + '"]');
          if (ta) {
            ta.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(function () { ta.focus(); }, 250);
            return;
          }
        }
        window.toggleDrawer(true);
        setTimeout(function () {
          var dta = document.querySelector('.drawer-textarea[data-drawer-page="' + pageNum + '"]');
          if (dta) {
            dta.scrollIntoView({ behavior: 'smooth', block: 'center' });
            dta.focus();
          }
        }, 120);
      };

      window.clearPageComment = function (pageNum) {
        if (!getCommentText(pageNum).trim()) return;
        setCommentText(pageNum, '', 'clear');
        showToast('Kommentar für Seite ' + pageNum + ' gelöscht.');
      };

      window.toggleDrawer = function (open) {
        var drawer = document.getElementById('comments-drawer');
        var backdrop = document.getElementById('drawer-backdrop');
        if (!drawer || !backdrop) return;
        if (open) {
          renderDrawer();
          drawer.classList.add('open');
          backdrop.classList.add('open');
        } else {
          drawer.classList.remove('open');
          backdrop.classList.remove('open');
        }
      };

      window.setDrawerFilter = function (onlyCommented) {
        filterOnlyCommented = !!onlyCommented;
        var allBtn = document.getElementById('filter-all-btn');
        var onlyBtn = document.getElementById('filter-only-btn');
        if (allBtn) allBtn.classList.toggle('active', !filterOnlyCommented);
        if (onlyBtn) onlyBtn.classList.toggle('active', filterOnlyCommented);
        renderDrawer();
      };

      window.toggleInlineNotes = function () {
        var hide = !document.body.classList.contains('hide-inline-notes');
        document.body.classList.toggle('hide-inline-notes', hide);
        var btn = document.getElementById('btn-toggle-inline');
        if (btn) {
          btn.textContent = hide ? '📝 Notizfelder: Aus' : '📝 Notizfelder: An';
          btn.classList.toggle('active', !hide);
        }
        try { localStorage.setItem(UI_PREF_KEY, hide ? '1' : '0'); } catch (e) {}
      };

      window.copyCommentsMarkdown = function () {
        var md = buildMarkdownExport();
        if (!md) {
          showToast('Keine Kommentare zum Kopieren vorhanden.');
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(md).then(function () {
            showToast('✓ Kommentare als Markdown kopiert!');
          }, function () {
            window.exportCommentsMarkdown();
          });
        } else {
          window.exportCommentsMarkdown();
        }
      };

      window.exportCommentsMarkdown = function () {
        var md = buildMarkdownExport();
        if (!md) {
          showToast('Keine Kommentare zum Exportieren vorhanden.');
          return;
        }
        downloadFile('rules_book_comments.md', md, 'text/markdown;charset=utf-8');
        showToast('✓ rules_book_comments.md exportiert.');
      };

      window.exportCommentsJson = function () {
        var payload = JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), comments: comments }, null, 2);
        downloadFile('rules_book_comments.json', payload, 'application/json;charset=utf-8');
        showToast('✓ JSON-Backup exportiert.');
      };

      window.importCommentsJson = function (evt) {
        var file = evt.target && evt.target.files && evt.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (e) {
          try {
            var parsed = JSON.parse(String(e.target.result || '{}'));
            var incoming = parsed.comments && typeof parsed.comments === 'object' ? parsed.comments : parsed;
            if (!incoming || typeof incoming !== 'object') throw new Error('Invalid format');
            comments = incoming;
            saveComments();
            for (var i = 0; i < PAGES_META.length; i++) {
              syncPageUI(PAGES_META[i].num, 'import');
            }
            updateCounts();
            renderDrawer();
            showToast('✓ Kommentare importiert.');
          } catch (err) {
            showToast('⚠ Ungültige JSON-Datei.');
          }
          evt.target.value = '';
        };
        reader.readAsText(file, 'utf-8');
      };

      window.clearAllComments = function () {
        if (!Object.keys(comments).length) {
          showToast('Keine Kommentare vorhanden.');
          return;
        }
        if (!window.confirm('Wirklich alle gespeicherten Seiten-Kommentare löschen?')) return;
        comments = {};
        saveComments();
        for (var i = 0; i < PAGES_META.length; i++) {
          syncPageUI(PAGES_META[i].num, 'clear');
        }
        updateCounts();
        renderDrawer();
        showToast('Alle Kommentare gelöscht.');
      };

      // Init on DOM ready
      loadComments();

      try {
        if (localStorage.getItem(UI_PREF_KEY) === '1') {
          document.body.classList.add('hide-inline-notes');
          var btn = document.getElementById('btn-toggle-inline');
          if (btn) btn.textContent = '📝 Notizfelder: Aus';
        }
      } catch (e) {}

      var inlineTextareas = document.querySelectorAll('.note-textarea[data-comment-page]');
      for (var i = 0; i < inlineTextareas.length; i++) {
        inlineTextareas[i].addEventListener('input', function () {
          var pNum = Number(this.getAttribute('data-comment-page'));
          setCommentText(pNum, this.value, 'inline');
        });
      }

      for (var j = 0; j < PAGES_META.length; j++) {
        syncPageUI(PAGES_META[j].num, 'init');
      }
      updateCounts();

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') window.toggleDrawer(false);
      });
    })();
  </script>

</body>
</html>
`;

fs.writeFileSync(OUTPUT_HTML, FULL_HTML, 'utf8');

console.log('Erfolgreich generiert:');
console.log('1. A5 Duplex Regelheft (HTML): ' + OUTPUT_HTML);
console.log('2. Midjourney Prompts Katalog (MD): ' + PROMPTS_MD);
