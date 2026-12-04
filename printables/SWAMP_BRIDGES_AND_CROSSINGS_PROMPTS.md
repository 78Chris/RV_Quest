# Sumpf-Brücken, Holzstege & Gewässer-Überquerungen (Swamp Bridges & Crossings)

> **Quelle & Mechanik:** Aus **Szenario 02: Das Nebelmoor** (speziell *Zone 4: Der alte Holzsteg & Das Rudel-Alpha*, *Zone 3: Pfad durch die Tümpel* und Moor-Überquerungen).  
> **Kamera-Perspektive & Maßstab:**  
> - **Variante A (Modulare Overlay-Brücken / Freisteller):** Steile Schrägansicht von oben (**60° High-Angle / Elevated 3/4 View**) auf `pure solid white background`, passend für $1 \times 2$, $1 \times 3$ oder $1 \times 4$ Felder zum Auflegen auf Sumpf- und Wasserböden.  
> - **Variante B (Feste Boss-Bodenkachel 6×6):** Strikte 2D-Draufsicht von oben (**Top-Down 90° Orthographic**) für die komplette Boss-Battlemap von Zone 4 (dunkles Moorwasser, durchschnitten von einem morschen Holzsteg).  
> **Anti-Fotorealismus:** Authentischer, historischer Dürer-Holzschnitt (`authentic medieval woodcut engraving art style, bold black ink outlines, hatched cross-hatching, flat antique watercolor wash`).

---

## 🌉 Teil 1: Modulare Brücken- & Steg-Overlays (Freigestellt auf Weiß)

*Diese Elemente werden wie Möbel oder Fallen als transparente PNGs über die bestehende `new_swamp_floor.jpg` gelegt oder auf Pappe gedruckt.*

### 🚀 Sammel-Prompt (Batch: Modulare Stege & Trittsteine)
*Enthält: Gerader morscher Holzsteg, Knochen-Trittsteine, Seil-Hängebrücke, T-Kreuzung-Steg.*

```text
/imagine prompt: A single isolated medieval tabletop swamp terrain bridge prop of a {rickety straight wooden plank boardwalk bridge made of damp weathered oak timbers tied with frayed ropes, line of ancient mossy stone and giant skull stepping stones protruding from murky water, rickety suspension rope bridge with weathered wooden foot slats and hemp guide ropes, wooden boardwalk walkway T-junction platform with crude log pilings underneath}, seen from an elevated high-angle 3/4 perspective looking down at a steep 60-degree angle, authentic medieval woodcut engraving art style, bold black ink outlines, traditional hatched cross-hatching shading, flat antique watercolor wash, Albrecht Dürer historical print aesthetic, weathered peat-brown wood and olive moss highlights, pure solid white background, clean sharp cutout silhouette, no shadows on background, no water, no floor --ar 2:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --c 20 --v 6.1 --no photo, 3d render, octane, photorealistic, raytracing, smooth gradients, floor tiles, ground shadow
```

---

### 🎯 Kompakte Einzel-Prompts (Modulare Brücken)

| Brücken-Typ | Format / Gitter | Kompakter Prompt-Befehl |
|---|---|---|
| **Morscher Holzsteg (Gerade)** | 1×2 oder 1×3 (30×60/90mm) | `/imagine prompt: A single isolated rickety medieval wooden plank boardwalk bridge with frayed rope lashings, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, weathered dark brown wood, pure solid white background, clean cutout silhouette --ar 2:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, water, ground` |
| **Langer Bohlenweg** | 1×4 (30×120mm) | `/imagine prompt: A single isolated long narrow medieval wooden swamp causeway footbridge of damp rough-hewn planks, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 3:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, water, ground` |
| **Trittsteine & Urzeitschädel** | 1×2 (30×60mm) | `/imagine prompt: A single isolated line of ancient moss-covered stepping stones and cracked giant beast skulls, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 2:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, water, ground` |
| **Eingebrochene Stegplanken** | 1×1 (30×30mm) | `/imagine prompt: A single isolated shattered and snapped wooden plank bridge section with jagged broken beams, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, water, ground` |
| **Verfilzter Weidenverhau** | 1×1 (30×30mm) | `/imagine prompt: A single isolated dense tangled willow branch barricade barrier with thorns and sharp stakes blocking a path, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, water, ground` |

---

## 🗺️ Teil 2: Vollflächige Battlemap-Bodenkachel: Der alte Steg (Szenario 2 Zone 4)

*Für den finalen Bosskampf gegen die Ödland-Worg-Alphabestie: Eine 6×6 Felder große Battlemap ($180 \times 180\text{ mm}$), bei der der morsche Steg bereits integraler Teil der Bodengrafik ist.*

### 🐺 Bodengrafik: Tiefes Moorwasser mit zentralem Holzsteg (6×6 Kachel)
```text
/imagine prompt: Top-down 2D orthographic battlemap floor of a treacherous dark swamp with deep black stagnant peat bog water pools cut through by an ancient narrow weathered wooden plank causeway boardwalk running from south to north, gnarly submerged tree roots and clinging reeds at the water edges, bird-eye view looking straight down 90 degrees, filling the entire frame edge-to-edge, authentic medieval woodcut engraving art style, bold black carved ink linework, traditional hatched cross-hatching shading, flat antique watercolor wash, Albrecht Dürer historical print aesthetic, dark murky peat water and weathered damp timber tones --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 70 --v 6.1 --no photo, 3d render, octane, photorealistic, raytracing, perspective, angle, 3d, tilt, side view, wall, border, frame, monsters, tokens, grid lines
```

---

## 🛠️ Mechanischer Einsatz in Szenario 02

1. **Zone 4 Bosskampf:**  
   - Der Steg ist nur **1 Feld breit**.
   - Die Helden müssen hintereinander vorrücken.
   - Wer rennt (*Doppelbewegung*), muss den `GES SG 6` Rettungswurf bestehen (Einsturzgefahr!).
   - Umgestoßene Figuren stürzen in das Moorwasser (Zustand *Verlangsamt* + 1 Kälteschaden).
2. **Modularer Baukasten:**  
   - Mit den $1 \times 2$- und $1 \times 3$-Brücken-Tokens kannst du jede beliebige Moor-Kachel spontan in ein Labyrinth aus Inseln und wackeligen Stegen verwandeln!
