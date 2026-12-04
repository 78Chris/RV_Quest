# Pechfässer, Bodenhebel & Interaktionsmechanismen (Barrels & Universal Lever)

> **Design-Entscheidung & Vereinfachung (23. Nov 2026):**  
> Komplexe mechanische Prompts wie Kurbelwinden (*windlass winch*) und Drehventile (*valve wheel*) erzeugen in Midjourney oft unklare oder verzerrte Formen.  
> **Kanonische Regelung für alle RV_Quest-Dokumente:**  
> Alle mechanischen Schalter, Fallgitter-Kurbeln, Schleusenmechaniken (Sz. 3 & Sz. 4) und Geheimgang-Auslöser werden einheitlich durch ein **robustes, ikonisches Bodenhebel-Token (Universal Lever)** dargestellt!  
>  
> **Kamera-Perspektive & Maßstab:**  
> - **Blickwinkel:** Strikte, steile Schrägansicht von oben (**60° High-Angle / Elevated 3/4 View**), passend für $1 \times 1$ Gitterfelder ($30 \times 30\text{ mm}$).  
> - **Freisteller:** `pure solid white background, clean sharp cutout silhouette, no shadows on background`.  
> - **Stil (Anti-Fotorealismus):** Authentischer Dürer-Holzschnitt (`authentic medieval woodcut engraving art style, bold black ink outlines, hatched cross-hatching, flat antique watercolor wash`).

---

## 🕹️ Der Universelle Bodenhebel (Universal Lever Token)

*Dieses eine Token ersetzt am Spieltisch alle Hebel, Kurbelwinden, Schleusenräder und Wandmechanismen (Szenario 03 Hebel A/B, Szenario 04 Fallgitter-Winde, Geheimtüren etc.).*

### Prompt (Schlicht, klar erkennbar, robuster Holzschnitt):
```text
/imagine prompt: A single isolated medieval tabletop dungeon prop of a simple heavy iron floor lever switch on a circular bolted dark iron base plate, straight forged steel handle tilted at an angle with a smooth round ball grip knob on top, rugged mechanical dungeon switch, seen from an elevated high-angle 3/4 perspective looking down at a steep 60-degree angle, authentic medieval woodcut engraving art style, bold clean black ink outlines, traditional hatched cross-hatching shading, flat antique watercolor wash, Albrecht Dürer historical print aesthetic, dark iron and oiled steel with subtle bronze rivets, pure solid white background, clean sharp cutout silhouette, no shadows on background, no floor, no ground --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --c 15 --v 6.1 --no photo, 3d render, octane, photorealistic, raytracing, smooth gradients, complex machinery, chains, wheels, gears, floor tiles, ground shadow
```

---

## 🛢️ Pech- & Ölfässer (Szenario 04 Verteidigungswaffe)

### 1. Brennendes Pechfass (Aktiviert / Explosiv)
*Einsatz: Steht im Torhof von Sz. 4. Kann mit 1 Aktion umgeworfen/entzündet werden $\rightarrow$ 2 Feuerschaden + Brennend auf 2 Feldern.*
```text
/imagine prompt: A single isolated medieval wooden barrel oozing dark black tar pitch with bright roaring orange-red flames and sparks billowing from top, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, charred dark wood and glowing fire, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, floor
```

### 2. Geschlossenes Pech- / Pulverfass (Vorrat / Neutral)
*Einsatz: Ungezündetes Fass, bevor die Helden oder Monster es aktivieren.*
```text
/imagine prompt: A single isolated heavy medieval oak barrel bound with wide dark iron hoops and dripping black tar stains, elevated high-angle 3/4 view at 60 degrees, authentic medieval woodcut print style, bold black linework, cross-hatching, Albrecht Dürer style, weathered dark wood, pure solid white background, clean cutout silhouette --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --v 6.1 --no photo, 3d render, realistic, floor
```

---

## 🚀 Sammel-Prompt (Batch: Universeller Hebel & Fässer)
*Erzeugt den Bodenhebel und beide Fass-Varianten in einem Durchgang:*

```text
/imagine prompt: A single isolated medieval tabletop dungeon prop of a {simple heavy iron floor lever switch on a circular bolted plate with straight steel handle and round ball grip, heavy wooden barrel oozing dark black pitch with bright orange flames billowing from top, heavy closed oak barrel bound with thick black iron hoops and tar stains}, seen from an elevated high-angle 3/4 perspective looking down at a steep 60-degree angle, authentic medieval woodcut engraving art style, bold black ink outlines, traditional hatched cross-hatching shading, flat antique watercolor wash, Albrecht Dürer historical print aesthetic, pure solid white background, clean sharp cutout silhouette, no shadows on background, no floor, no ground --ar 1:1 --sref https://i.imgur.com/VzU1WIk.png --sw 80 --c 15 --v 6.1 --no photo, 3d render, octane, photorealistic, raytracing, smooth gradients, complex machinery, wheels, chains, floor tiles, ground shadow
```
