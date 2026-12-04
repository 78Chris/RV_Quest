# Von Helden und Monstern — Projekt-To-Do-Liste
*Stand: 04. November 2026 | Format: Game Book (A4) & Word/LibreOffice Pipeline*

---

## 🔴 Priorität 1: Unmittelbare nächste Schritte (Kernsysteme & Regelheft)

- [ ] **Deutsches Regelheft (Layout & Artwork)**
  - [ ] **Layout-Entscheidung:** Format festlegen (z. B. A4 Broschüre vs. A5 Booklet passend zur Schachtel / Wire-O) & typografischen Aufbau definieren.
  - [ ] **Artwork-Generierung:** Benötigte Illustrationen für das Regelheft planen und mit Midjourney generieren (z. B. Cover-Illustration, Kampfszenen, Requisiten-Vignetten, Holzschnitt-Ornamente).
  - [ ] **Druckfertiges HTML:** Regelheft als druckfertiges Duplex-HTML mit Schnellstart-Regeln, Kampfablauf, Zustandsübersicht und Schattenbazar-System erstellen.

- [ ] **Klärungs- und Design-Punkte (Regeln & Battlemap-Kacheln)**
  - [ ] **Elite-Ausrüstung / Beute-Stufen definieren:** Klären, ob ein eigenes "Elite-Ausrüstungsdeck" (oder Rarity-Stufen wie Selten/Episch) existieren soll oder ob wertvolle Truhen/Sarkophage über "Zieh 2, wähle 1" bzw. garantierte Gold-Boni abgebildet werden.
  - [ ] **Wände auf Dungeon-Kacheln (Tile Walls):** Diskutieren und festlegen, wie feste Wände / Pfeiler auf den Raum-Kacheln integriert werden, um Räume taktisch interessanter zu gestalten (Sichtlinien, Deckung, Engpässe).
  - [ ] **Gänge & kleinere Räume (Sub-Tiles):** Diskutieren, wie Korridore und Räume dargestellt werden, die kleiner als die volle Kachelgröße sind (z. B. 2×6 Korridore, L-Formen, modulare Wand-Overlays).
  - [ ] **Kachel-Rastermaß (6×6 vs. 7×7):** Finale Festlegung des Grids auf A4: Bei $30 \times 30\,\text{mm}$ Rastermaß ergibt **6×6 Felder** genau $180 \times 180\,\text{mm}$ (passt mit gesunden Druckrändern ideal auf 210 mm A4-Breite). $7 \times 7$ Felder ($210 \times 210\,\text{mm}$) stößt an die physische Papierkante und hat keinen Druckrand.
- [x] **Game Book Master-Vorlage & Szenario 01 (HTML/Browser-Print)**
  - [x] A4-Duplex-Druckbogen (`printables/gamebook_scenario_01_a4.html`) mit Großdruck (11–12 pt), Schnittkanten bei 210 mm und 30 mm Vektorgittern
  - [x] Dynamisches Setup mit Begegnungsdeck (`[V]` / `[H]` Zonen) integriert
  - [x] Master-Spezifikation dokumentiert: `printables/GAMEBOOK_PRINT_SPECIFICATION.md`
  *Erledigt am:* 05.11.2026
- [ ] **Testdruck von Szenario 01 (Doppelseiten A4 Duplex)**
  - [ ] Morgen Probeausdruck via Browser (Edge/Chrome, 100% Skalierung, beidseitig) durchführen und 30 mm Passung prüfen
  *Erledigt am:* ___________________
- [ ] **Gesamt-Szenarioband (Comprehensive Scenario Book)**
  - [ ] Vorbereitung des Gesamtbandes für alle 5 Kampagnen-Szenarien in einem durchgehenden A4-Duplex-Dokument
  *Erledigt am:* ___________________

---

## 🟡 Priorität 2: Bildgenerierung & Midjourney (Monster, Kacheln & Ausrüstung)
*Master `--sref` URL:* `https://cdn.midjourney.com/9f1b9564-cf67-4c9f-9837-8be863d93c9a/0_3.png`  
*👉 Alle 12 B&W Laser-Prompts: `printables/MONSTER_PROMPTS_BW.md`*  
*👉 Farbige Monster-Prompts: `printables/MONSTER_PROMPTS_COLOR.md`*  
*👉 Neu: Dungeon-Objekt- & Bodentextur-Prompts: `printables/DUNGEON_TILE_ASSETS_PROMPTS.md`*

### A. Monster (8 offen / 4 fertig)
- [x] **Goblin-Späher** *(Fertig: B&W + Farbe)*
- [x] **Skelettkrieger** *(Fertig: B&W + Farbe)*
- [x] **Skelett-Scharfschütze** *(Fertig: B&W + Farbe)*
- [x] **Ödland-Worg** *(Fertig: B&W)*
- [ ] **Goblin-Bogenschütze** (Fernkampf / Knochenpfeile)
- [ ] **Riesenspinne** (Frontale Lauerhaltung / Giftbiss)
- [ ] **Moor-Ghul** (Aasfresser / schnelle Klauen)
- [ ] **Kultist des Schattens** (Nekromantische Roben / Seelenschuss)
- [ ] **Todesritter / Hügelfürst** (Elite-Grabfürst mit Runenklinge)
- [ ] **Grabunhold / Gruftwächter** (Großer Mini-Boss mit Kriegskeule)
- [ ] **Der Blutgolem** (Wächter aus geronnenem Opferblut)
- [ ] **Lich-König Malakor** (Kampagnen-Endgegner mit Reif & Sense)

### B. Die 4 Helden (nach Fotovorlagen)
- [ ] Fotos von Christoph (Berserker / Goblin) & Ehefrau (Kriegstänzerin / Magierin)
- [ ] Nordland-Berserker
- [ ] Goblin-Halsabschneider
- [ ] Elfische Kriegstänzerin
- [ ] Magiegelehrte der Kaiserlichen Akademie

### C. Ausrüstung, Waffen & Rüstungen (Individuelle Holzschnitt-Artworks)
*Format: 1:1 Vignette oder 3:4 Freisteller mit Holzschnitt-Rahmen*
- [ ] **Nahkampfwaffen (16 Motive):** Breitschwert, Kriegsaxt, Schwerer Streitkolben, Elfenklinge, Zweihänder, Meuchlerdolch, Säbel, Runenhammer, Hellebarde, Zwergenhammer, Flegel, Rapier, Parierdolch, Henkersbeil, Pike, Schattenklinge
- [ ] **Fernkampfwaffen (8 Motive):** Jagdbogen, Schwere Armbrust, Elfen-Langbogen, Wurfmesser, Wurfspeer, Repetier-Armbrust, Wurfäxte, Blasrohr
- [ ] **Rüstungen & Schilde (12 Motive):** Lederharnisch, Kettenhemd, Schuppenpanzer, Plattenrüstung, Eisenhelm, Hörnerhelm, Holzschild, Turmschild, Buckler, Stachelschild etc.
- [ ] **Tränke, Relikte & Zubehör (18 Motive):** Heiltrank, Gegengift, Elfen-Wundsalbe, Diebeswerkzeug, Kletterseil, Fackel, Schutzamulett, Ringe etc.
- [ ] **12 Startausrüstungs-Gegenstände**

---

## 🟢 Priorität 3: Kartendecks, Dashboards & Druckbögen

- [ ] **Helden-Dashboards (A5 Querformat `.docx`)**
  - [ ] Berserker: LP-Leiste (12), Wutanzeige, 7 Inventar-Slots
  - [ ] Kriegstänzerin: LP-Leiste (10), 2-Angriffe-Marker, 7 Inventar-Slots
  - [ ] Halsabschneider: LP-Leiste (8), 3-Stufen Rausch-Leiste, 7 Inventar-Slots
  - [ ] Magiegelehrte: LP-Leiste (8), 5-Stufen Erschöpfungsleiste, 7 Inventar-Slots
- [ ] **Kartendruckbögen für Word / LibreOffice (`.docx`)**
  - [ ] 54 Ausrüstungskarten mit individuellem Artwork (Loot & Schattenbazar-Markt)
  - [ ] 18 Ereigniskarten (Dungeon-Hazards & Boons)
  - [ ] 16 Begegnungskarten (Rauminhalt-Zufall)

---

## 📦 Priorität 4: Kartenschachteln / Tuck Boxes (Druck auf schwerem Papier)
*Material: 250–300g Fotokarton / Feinstpapier &bull; Schneiden, Rillen, Falzen & Kleben*

- [ ] **Tuck Box: Ausrüstungsdeck (Groß — 54 Karten)**
  - [ ] Falt-Schnittmuster mit Klebelaschen, Titel, Rückseiten-Ornament & Fülltiefe (~20 mm)
- [ ] **Tuck Box: Ereignisdeck (Schlank — 18 Karten)**
  - [ ] Passgenaue Schachtel mit Fülltiefe (~8 mm)
- [ ] **Tuck Box: Begegnungsdeck (Schlank — 16 Karten)**
  - [ ] Passgenaue Schachtel mit Fülltiefe (~7 mm)
- [ ] **Tuck Box: Helden-Starterkarten & Zauber (18 Karten)**
  - [ ] Startausrüstungen (12 Karten) + Magier-Zaubersprüche (6 Karten)
- [ ] **Testdruck & Passform-Prüfung auf 300g Papier**

---

## 🪵 Priorität 5: Werkstatt, Holz-Token & Laserschneider (Phase 8)

- [ ] **Holz-Token & Spielmarker-Set (Design & Schnittmuster)**
  - [ ] **Lebenspunkte-Marker (LP):** Z. B. Herz- oder Tropfen-Token (15–20 mm) bzw. Zähler/Leiste für Helden und Bosse.
  - [ ] **Zustands-Token (Status Effects):**
    - ☠️ **Gift (Poison):** Tropfen-/Totenkopf-Form
    - 🔥 **Brennend (Burning):** Flammen-Form
    - ⚡ **Betäubt / Liegend (Stunned / Prone):** Blitz- oder Stern-Form
    - 🩸 **Blutung (Bleeding):** Blutstropfen
  - [ ] **Türen & Tür-Token (Doors & Standees):**
    - Standee-Türen (passend für 30 mm Raster/Wand-Slots im Game Book)
    - Wende-Token: Geschlossen (Holz/Eisen) vs. Geöffnet / Eingetreten / Magisch versiegelt
  - [ ] **Initiative-System (Token & Initiative-Leiste / Tracker):**
    - Initiative-Token für die 4 Helden (individuelle Helden-Symbole/Porträts) + Monster-Gruppen (1–4 / Schergen, Elites, Bosse)
    - **Initiative-Leiste / Track:** Schiene oder Karten-Track, in den die Token nach dem Initiative-Wurf in Zugreihenfolge eingereiht / verschoben werden.

- [ ] **Standees & Sockel lasern**
  - [ ] 4 Helden-Standees (3 mm Birkensperrholz, 30 × 40 mm)
  - [ ] 12 Monster-Standees (3 mm Sperrholz, passend für 30 mm bzw. 60 mm Basen)
  - [ ] Runde Basen (Ø 30 mm, beidseitig nummeriert 1–6 für Schergen)
- [ ] **Reisebox für Wohnmobil planen**
  - [ ] Camper-Schrank ausmessen (Länge × Breite × Höhe)
  - [ ] Steckbare Holzbox mit Schiebedeckel oder Magnetverschluss lasern
  - [ ] Schaumstoff- oder Holz-Inlay für Buch, Standees, die 4 Tuck Boxes und Würfel
