# Fallen, Gefahren & Raum-Effekte (Traps, Hazards & Overlays)

> **Quelle & Abgleich:** Extrahiert aus den **18 Ereigniskarten** (`event_cards_all_gutterfold_a4.html`) und **16 Begegnungskarten** (`encounter_cards_all_gutterfold_a4.html`) sowie den Kampagnen-Szenarien.  
> **Kamera-Perspektive:** **Strikte Schrägansicht von oben** (`elevated high-angle 3/4 perspective looking down at a steep 60-degree angle`), passend zu den Möbeln und Battlemaps.  
> **Anti-Fotorealismus:** Authentischer, historischer Holzschnitt- & Kupferstich-Stil nach Albrecht Dürer (`authentic medieval woodcut engraving art style, bold black ink outlines, hatched cross-hatching, flat antique watercolor wash`).  
> **Transparenz / Freisteller:** `pure solid white background, clean sharp cutout silhouette, no shadows on background` zur 1-Klick-Montage über Bodenkacheln oder zum Drucken als $30\text{-mm}$-Karton-Marker.

---

## 🎯 Welche Fallen & Gefahren tauchen auf den Karten auf?

| Kartentyp & Titel | Was passiert auf dem Spielfeld? | Benötigtes Spielfeld-Token / Overlay |
|---|---|---|
| **Ereignis: Fluchtsperre** | Ein schweres Eisengitter rasselt an einer Tür oder einem Durchgang herab | **Herabgelassenes Fallgitter (Portcullis)** |
| **Ereignis: Klickendes Bodenblech** | Ausgelöste Druckplatte; Eisenbolzen schießen aus der Wand | **Boden-Druckplatte mit Pfeilfalle** |
| **Ereignis: Deckensturz / Einsturz** | Trümmer und herabgefallene Steinblöcke blockieren Felder | **Steinschlag- & Trümmerhaufen (Geröll)** |
| **Ereignis: Kriechende Dämpfe** | Giftige Schwefelschwaden breiten sich über Felder aus | **Giftige grüne Rauch- / Schwefelwolke** |
| **Ereignis: Glitschiger Boden** | Schimmel, Schleim und Algen machen Felder rutschig (2 BP) | **Schleim- & Schimmel-Teppich (Glätte)** |
| **Begegnung: Hinterhalt!** | Gespannter Stolperdraht mit Knochenglocken | **Stolperdraht-Falle mit Alarmglocken** |
| **Begegnung: Spinnennest** | Klebrige Giftweben verlangsamen Figuren (+1 BP) | **Spinnennetz-Gespinst / Giftweben** |
| **Begegnung: Kryptagrube** | Offene Grube im Boden (schwieriges Gelände) | **Offene Gruftgrube / Stachelgrube** |
| **Begegnung: Wachposten** | Glimmende Glut und Holzscheite (Feuerschaden beim Hineintreten) | **Glimmendes Lagerfeuer mit Asche** |
| **Begegnung: Schatztruhe** | Giftnadelfalle am Schlüsselloch der Eisentruhe | **Giftnadel-Schatztruhe (Ausgelöst)** |

---

## 🚀 Teil 1: Die 2 Sammel-Prompts (Midjourney Permutation Batches)

### 🪤 Batch 1: Mechanische Fallen & Raumbarrieren
*Enthält: Fallgitter, Stolperdraht mit Glocken, Boden-Druckplatte mit Wandbolzen, offene Stachelgrube.*

```text
/imagine prompt: A single isolated medieval tabletop dungeon trap prop of a {heavy rusted iron portcullis gate with sharp bottom spikes resting on floor, taut mechanical tripwire trap stretched low with small bone rattles and iron skull alarm bells, ancient cracked stone floor pressure plate trigger with two iron crossbow quarrel bolts embedded in the stonework, deep square spiked pit trap in dungeon floor lined with sharpened bone and rusted iron stakes}, seen from an elevated high-angle 3/4 perspective looking down at a steep 60-degree angle, authentic medieval woodcut engraving art style, bold black ink outlines, traditional hatched cross-hatching shading, flat antique watercolor wash, Albrecht Dürer historical print aesthetic, pure solid white background, clean sharp cutout silhouette, no shadows on background, no floor, no ground --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --c 20 --v 6.1 --no photo, 3d render, octane, photorealistic, raytracing, smooth gradients, floor tiles, ground shadow
```

---

### 🧪 Batch 2: Umweltgefahren, Hindernisse & Gelände-Effekte
*Enthält: Steinschlag-Trümmerhaufen, kriechende Giftgas-Wolke, zähes Spinnennetz-Gespinst, glimmendes Lagerfeuer.*

```text
/imagine prompt: A single isolated medieval tabletop dungeon hazard terrain prop of a {pile of jagged shattered stone ceiling debris and cracked masonry rubble blocking movement, billowing low-lying poisonous green sulfur gas cloud curling along the ground, thick sticky white spider web cocoon strands clinging between stone corners with tiny green venom drops, glowing campfire with charred black logs burning red embers and grey ash}, seen from an elevated high-angle 3/4 perspective looking down at a steep 60-degree angle, authentic medieval woodcut engraving art style, bold black ink outlines, traditional hatched cross-hatching shading, flat antique watercolor wash, Albrecht Dürer historical print aesthetic, pure solid white background, clean sharp cutout silhouette, no shadows on background, no floor, no ground --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --c 20 --v 6.1 --no photo, 3d render, octane, photorealistic, raytracing, smooth gradients, floor tiles, ground shadow
```

---

## 🎯 Teil 2: Kompakte Einzel-Prompts (Short-Form Single Prompts)

| Gefahr / Falle | Kachelmaß | Kompakter Prompt-Befehl |
|---|---|---|
| **Eisernes Fallgitter** | 1×1 (30mm) | `/imagine prompt: A single isolated medieval rusted iron portcullis gate with bottom spikes, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, floor` |
| **Stolperdraht-Falle** | 1×1 (30mm) | `/imagine prompt: A single isolated dungeon tripwire trap stretched between posts with skull alarm bells, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, floor` |
| **Bodendruckplatte** | 1×1 (30mm) | `/imagine prompt: A single isolated cracked stone pressure plate trigger mechanism with iron spikes, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, floor` |
| **Stachelgrube** | 1×1 (30mm) | `/imagine prompt: A single isolated deep pit trap lined with sharp forged iron spikes and bones, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, floor` |
| **Einsturz-Trümmer** | 1×1 (30mm) | `/imagine prompt: A single isolated pile of shattered dungeon ceiling stone debris and cracked rubble, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, floor` |
| **Giftgas-Schwaden** | 1×1 (30mm) | `/imagine prompt: A single isolated swirling cloud of noxious green sulfur poison gas billowing low, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, floor` |
| **Spinnenweben** | 1×1 (30mm) | `/imagine prompt: A single isolated tangled thick white spider web cluster clinging with sticky green venom drops, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, floor` |
| **Lagerfeuer** | 1×1 (30mm) | `/imagine prompt: A single isolated small goblin campfire with glowing red embers burning wood logs and grey ash, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, floor` |
| **Schleimteppich** | 1×1 (30mm) | `/imagine prompt: A single isolated patch of slippery damp dark green moss and glistening slimy dungeon mold, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, floor` |

---

## 🎲 Anwendung am Spieltisch

1. **Als gedruckte Karton-Marker ($30 \times 30\text{ mm}$):**
   - Wenn eine Ereigniskarte wie *„Deckensturz“* oder *„Fluchtsperre“* gezogen wird, legt man den entsprechenden Marker sofort auf das betroffene Feld.
   - Wenn eine Begegnungskarte wie *„Spinnennest“* aufgedeckt wird, kommen 1–2 *Spinnennetz*-Marker auf die Eingangsfelder.
2. **Als feste Raumelemente auf den Abenteuerkarten:**
   - In den Szenarien (z. B. Stachelgrube in Szenario 1 Raum 2) können die freigestellten PNGs direkt in die Vektorkarte montiert werden.
