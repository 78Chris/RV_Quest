# Zusätzliche Dungeon-Bodengrafiken: Holzschnitt-Texturen (Floor Tiles)

> **Zweck:** Einheitliche Midjourney v6.1 Prompts für vollflächige Battlemap-Böden ($1:1$ Format, $180 \times 180\text{ mm}$ für $6 \times 6$ Felder à $30\text{ mm}$).  
> **Anti-Fotorealismus & Stil-Bindung:**  
> - Kein glattes CGI, kein fotorealistischer Drohnenshot, keine plastischen 3D-Computergrafik-Texturen.  
> - **Historischer handkolorierter Holzschnitt (Albrecht Dürer / Holzschnitt-Druck):** Klare schwarze Konturlinien für Fugen und Risse, feine Schraffuren für Steinstrukturen, flache gedeckte Aquarell-Lavuren (`bold black woodcut linework, carved woodblock textures, hatched ink shading, hand-colored antique print wash`).  
> - **Perspektive:** Strikte 2D-Draufsicht von oben (`top-down 2D orthographic bird-eye view straight down 90 degrees`).  
> - **Randlos & Ruhig:** Füllt das Bildfeld von Kante zu Kante (`edge-to-edge gaming surface`), **ohne Wände, ohne Möbel, ohne Spielfiguren und ohne Gitterlinien** (das $30\text{-mm}$-Gitter wird im Print-Layout via SVG darüber gelegt).

---

## 🚀 Teil 1: Der Große Sammel-Prompt (Permutation Batch)

*Kopiere diesen einzigen Befehl in Discord oder das Midjourney-Web-Tool, um alle 4 neuen Kampagnenböden gleichzeitig zu erzeugen:*

```text
/imagine prompt: Top-down 2D orthographic tabletop RPG battlemap floor texture of an {underground sewer waterway with damp weathered brick pavers dark moss glaze and shallow calm dark murky teal water pooling, ancient fortress courtyard ground paved with heavy square granite flagstones scorched black burn marks and rusted iron grating, frozen necropolis hall floor made of smooth flat polished obsidian flagstones covered with a dusting of pale ice-blue frost and delicate crackled frost veins, dark medieval tavern basement with wide worn rustic oak floorboards chipped wooden grain iron nail heads and dark beer stains}, bird-eye view looking straight down 90 degrees, filling the entire frame edge-to-edge, authentic medieval woodcut engraving art style, bold black carved ink linework, traditional hatched cross-hatching, flat antique watercolor wash, Albrecht Dürer historical print aesthetic, clean muted earthen colors, atmospheric tabletop battlemap surface --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 70 --v 6.1 --no photo, 3d render, octane, photorealistic, raytracing, perspective, angle, 3d, tilt, side view, wall, border, frame, furniture, tokens, people, grid lines, white background, cutout
```

---

## 🎯 Teil 2: Kompakte Einzel-Prompts (Short-Form Single Prompts)

*Schnelle Einzel-Prompts, falls du eine bestimmte Textur isoliert nachgenerieren oder variieren möchtest:*

### 🌊 F1: Überflutetes Zisternen- & Kanal-Pflaster (Szenario 03)
*Thema: Feuchte Ziegelklinker, Algenfilm, giftig-türkise Wasserlachen*
```text
/imagine prompt: Top-down 2D orthographic battlemap floor of damp ancient sewer brick pavers with dark moss glaze and shallow calm murky teal water pools, straight down 90 degrees, edge-to-edge, authentic medieval woodcut engraving style, bold black ink lines, hatched shading, flat antique watercolor wash, Albrecht Dürer print style, rich teal and olive-green tones --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 70 --v 6.1 --no photo, 3d render, realistic, perspective, wall, grid, furniture, tokens
```

---

### 🏰 F2: Festungspflaster & Burg-Hof (Szenario 04)
*Thema: Schwere Granitquader, Brandspuren, Eisenringe im Boden*
```text
/imagine prompt: Top-down 2D orthographic battlemap floor of a fortified citadel courtyard with heavy square granite paving slabs scorched black soot marks and rusted iron brackets, straight down 90 degrees, edge-to-edge, authentic medieval woodcut engraving style, bold black ink lines, hatched shading, flat antique watercolor wash, Albrecht Dürer print style, dark slate-grey and iron-black tones --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 70 --v 6.1 --no photo, 3d render, realistic, perspective, wall, grid, furniture, tokens
```

---

### ❄️ F3: Frost-Obsidian & Eispalast (Szenario 05)
*Thema: Glänzender schwarzer Spiegelstein, arktische Frostadern, Reif*
```text
/imagine prompt: Top-down 2D orthographic battlemap floor of an ancient frozen necropolis hall with flat polished black obsidian stone tiles dusted with pale ice-blue frost and delicate crackled frost veins, straight down 90 degrees, edge-to-edge, authentic medieval woodcut engraving style, bold black ink lines, hatched shading, flat antique watercolor wash, Albrecht Dürer print style, deep obsidian black and glowing icy cyan hues --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 70 --v 6.1 --no photo, 3d render, realistic, perspective, wall, grid, furniture, tokens
```

---

### 🪵 F4: Dunkle Eichendielen / Tavernen- & Lagerhausboden (Modular)
*Thema: Knarrende alte Holzplanken, Astlöcher, Schmiedenägel*
```text
/imagine prompt: Top-down 2D orthographic battlemap floor of rustic medieval dark oak timber planks with heavy wood grain chipped edges square hand-forged iron nails and dark tavern stains, straight down 90 degrees, edge-to-edge, authentic medieval woodcut engraving style, bold black ink lines, hatched shading, flat antique watercolor wash, Albrecht Dürer print style, warm walnut brown and raw umber tones --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 70 --v 6.1 --no photo, 3d render, realistic, perspective, wall, grid, furniture, tokens
```

---

## 🛠️ Einbindung in die Druckbögen

1. **Maße für die Battlemap:** Die generierten Grafiken werden auf **$180 \times 180\text{ mm}$** (entspricht bei 300 DPI: $2126 \times 2126\text{ px}$) skaliert.
2. **Kombination mit Möbeln:**
   - Auf diesen neutralen, holzschnittartigen Boden werden nun die im $60^\circ$-Winkel freigestellten Möbel (Truhen, Säulen, Altäre) platziert.
   - Weil beide denselben handkolorierten Dürer-Stil und dieselbe Farbwelt teilen, wirkt die Spielkarte wie aus einem historischen Folianten gedruckt.
