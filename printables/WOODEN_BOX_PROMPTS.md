# Midjourney v7 Prompts — Laser-Engraved Wooden Game Box

> **Project:** RV Quest — Wooden Box Engraving (Top Lid + 4 Sides)  
> **Midjourney Version:** `--v 7` (uses Omni Reference `--oref` + `--ow` instead of legacy v6 `--cref` / `--cw`)  
> **Laser Style DNA:** Pure black ink on 100% pure solid white background (`#FFFFFF`), bold thick woodblock stamp outlines, minimal interior lines, large open white spaces, **zero greyscale, shading, hatching, or parchment texture** (prevents soot/scorching during laser engraving).  
> **Style Reference (`--sref`):** `https://i.imgur.com/7GHh0Ju.png` (Master B&W Woodcut Standee style)  
> **Aspect Ratios (`--ar`):** `--ar 4:3` for the Top Lid (change to `--ar 1:1` if square), `--ar 3:1` for the 4 elongated Side Panels (adjust to match your box wall length:height ratio).

---

## ⚠️ How Multi-Character `--oref` Works in Midjourney v7

In **Midjourney v7**, `--cref` and `--cw` are replaced by **Omni Reference** (`--oref <URL>` and `--ow <0–1000>`, default `100`).  
Because `--oref` accepts **only 1 image URL per prompt**, you have two ways to handle scenes with multiple characters:

1. **Direct Hero-Anchored Workflow (Prompts Ready Below):**  
   Anchor the **Hero** with `--oref <HERO_URL> --ow 200` and let `--sref https://i.imgur.com/7GHh0Ju.png` + the prompt text render the monster in the exact woodcut style. If you want the monster to match its standee 1:1 as well, run **Vary (Region) / Editor** over the monster using the monster's single `--oref <URL> --ow 250`.
2. **Single Composite Sheet Workflow (Best for Top Lid):**  
   Stitch the 4 heroes (or Hero + Monster) side-by-side into a single composite PNG, upload it once, and pass that single URL to `--oref <COMPOSITE_URL> --ow 250`.

---

## 🔗 Reference Assets (`--oref`)

| Character / Monster | Midjourney CDN URL |
|---|---|
| **Nordland-Berserker** | `https://cdn.midjourney.com/b2943260-33e0-4bc8-a5f7-12b4fc344f2a/0_3.png` |
| **Elfische Kriegstänzerin** | `https://cdn.midjourney.com/8e508657-2023-479f-b677-7f0aa4fe5b8c/0_1.png` |
| **Magiegelehrte** | `https://cdn.midjourney.com/00d68258-308b-4615-b1c9-a3bea4093e40/0_2.png` |
| **Goblin-Halsabschneider** | `https://cdn.midjourney.com/6811e43f-f4b2-4710-93ec-cca1257a4868/0_2.png` |
| **Skelettkrieger** | `https://cdn.midjourney.com/fc979909-c54f-4095-accf-42d1c7ba9c0c/0_1.png` |
| **Ödland-Worg** | `https://cdn.midjourney.com/1b0be53c-f615-48b3-b384-a9b4456d75b5/0_1.png` |
| **Riesenspinne** | `https://cdn.midjourney.com/d7ef1bb8-1d8f-4473-b1a7-7e06a9f29be6/0_2.png` |
| **Kultist des Schattens** | `https://cdn.midjourney.com/f9d8a70e-bcf6-4f48-9558-3e5ea4443d64/0_0.png` |

---

## 📦 Top Lid (Large): The 4 Heroes at the Dungeon Archway

> **Setting:** All four heroes standing shoulder-to-shoulder before a stone dungeon archway, weapons drawn and staff raised as they brace to enter the crypt.  
> **v7 Tip:** Because `--oref` requires a single real URL, use the ready-to-run prompt below directly, **or** upload [box_4_heroes_oref_sheet.png](file:///c:/Users/christoph.willimzik/Agent_Bunny/RV_Quest/printables/art_assets/box_4_heroes_oref_sheet.png) to Midjourney/Imgur and append `--oref <YOUR_UPLOADED_URL> --ow 250` before `--v 7`.

```text
wide group illustration of exactly four fantasy heroes standing side by side at a heavy carved stone dungeon archway, ready to enter a dark crypt, full body composition from left to right: 1) a hulking northern barbarian berserker with braided beard and fur pauldrons raising a massive two-handed battleaxe, 2) a graceful female elven bladedancer with long pointed ears and braided ponytail holding twin curved short swords, 3) a small crouched cunning goblin rogue with oversized pointed ears, jagged dagger, patched tunic and belt flask, 4) a poised female human arcane mage scholar in high-collared academic robes holding an ornate runic wooden focus staff upright, bold thick black outlines only, minimal lines, large open white areas, simple flat shapes, no hatching, no cross-hatching, no shading, no greyscale, pure solid white background, high contrast pure black on pure white, clean woodblock stamp style, borderless, no frame, no text --ar 4:3 --sref https://i.imgur.com/7GHh0Ju.png --sw 150 --v 7 --no grey, greyscale, shading, gradient, parchment, halftone, color, 3d, realistic, text, frame
```

---

## ⚔️ Side Panel 1: Nordland-Berserker vs. Skelettkrieger

> **Setting:** The Berserker bringing his massive two-handed battleaxe crashing down onto a shielded Skeleton Warrior's blade amid shattered tombstones.  
> *(Optional Editor pass on Skeleton: `--oref https://cdn.midjourney.com/fc979909-c54f-4095-accf-42d1c7ba9c0c/0_1.png --ow 250`)*

```text
wide dynamic two-character combat scene for laser wood engraving, on the left a hulking northern barbarian berserker with braided beard, fur pauldrons and leather vest lunging forward swinging a massive two-handed bearded battleaxe overhead, clashing fiercely against on the right an ancient armored skeleton warrior with cracked skull, exposed ribs and tattered armor parrying with a battered wooden kite shield and notched broadsword amid broken stone slabs, full body figures clearly separated in silhouette, bold thick black outlines only, minimal lines, large open white areas, simple flat shapes, no hatching, no cross-hatching, no shading, no greyscale, pure solid white background, high contrast pure black on pure white, clean woodblock stamp style, borderless, no frame --ar 3:1 --sref https://i.imgur.com/7GHh0Ju.png --sw 150 --oref https://cdn.midjourney.com/b2943260-33e0-4bc8-a5f7-12b4fc344f2a/0_3.png --ow 200 --v 7 --no grey, greyscale, shading, gradient, parchment, halftone, color, 3d, realistic, text, frame
```

---

## ⚔️ Side Panel 2: Elfische Kriegstänzerin vs. Ödland-Worg

> **Setting:** The Bladedancer vaulting mid-leap with twin curved swords over a lunging, snarling Wasteland Worg in ruined stone arches.  
> *(Optional Editor pass on Worg: `--oref https://cdn.midjourney.com/1b0be53c-f615-48b3-b384-a9b4456d75b5/0_1.png --ow 250`)*

```text
wide dynamic two-character combat scene for laser wood engraving, on the left a graceful agile female elven bladedancer with long pointed ears, high braided ponytail, leaf-patterned leather armor and flowing battle sash leaping acrobatically mid-air slashing with twin curved elven short swords, fighting against on the right a ferocious monstrous wasteland worg with bristling thick mane, pinned ears and wide-open snarling jaws with razor fangs pouncing forward amid crumbled stone ruins, full body figures clearly separated in silhouette, bold thick black outlines only, minimal lines, large open white areas, simple flat shapes, no hatching, no cross-hatching, no shading, no greyscale, pure solid white background, high contrast pure black on pure white, clean woodblock stamp style, borderless, no frame --ar 3:1 --sref https://i.imgur.com/7GHh0Ju.png --sw 150 --oref https://cdn.midjourney.com/8e508657-2023-479f-b677-7f0aa4fe5b8c/0_1.png --ow 200 --v 7 --no grey, greyscale, shading, gradient, parchment, halftone, color, 3d, realistic, text, frame
```

---

## ⚔️ Side Panel 3: Goblin-Halsabschneider vs. Riesenspinne

> **Setting:** The crouched Goblin rogue slashing back with his jagged dagger as a Giant Spider descends from heavy cavern webs behind him.  
> *(Optional Editor pass on Spider: `--oref https://cdn.midjourney.com/d7ef1bb8-1d8f-4473-b1a7-7e06a9f29be6/0_2.png --ow 250`)*

```text
wide dynamic two-character combat scene for laser wood engraving, on the left a small cunning goblin rogue cutpurse with oversized pointed ears, toothy grin, patched leather tunic, pouches and belt flask crouching low and thrusting a wicked jagged dagger backward, defending against on the right a giant monstrous spider rearing up with four front legs raised, cluster of eyes and wide-open venomous fangs descending from sparse cobweb strands on dungeon stones, full body figures clearly separated in silhouette, bold thick black outlines only, minimal lines, large open white areas, simple flat shapes, no hatching, no cross-hatching, no shading, no greyscale, pure solid white background, high contrast pure black on pure white, clean woodblock stamp style, borderless, no frame --ar 3:1 --sref https://i.imgur.com/7GHh0Ju.png --sw 150 --oref https://cdn.midjourney.com/6811e43f-f4b2-4710-93ec-cca1257a4868/0_2.png --ow 200 --v 7 --no grey, greyscale, shading, gradient, parchment, halftone, color, 3d, realistic, text, frame
```

---

## ⚔️ Side Panel 4: Magiegelehrte vs. Kultist des Schattens

> **Setting:** The Academy Mage unleashing a crackling arcane blast from her staff to counter a hooded Void Cultist hurling dark soul-fire across an ancient altar.  
> *(Optional Editor pass on Cultist: `--oref https://cdn.midjourney.com/f9d8a70e-bcf6-4f48-9558-3e5ea4443d64/0_0.png --ow 250`)*

```text
wide dynamic two-character magic duel scene for laser wood engraving, on the left a poised female human arcane scholar mage in high-collared academic robes with flowing hair holding an ornate runic wooden focus staff and casting a crackling arcane energy wave across a low stone altar, clashing against on the right a sinister void cultist sorcerer in a deep pointed ceremonial hood and tattered occult robes lunging forward with a jagged skull dagger and dark necrotic energy tendrils, full body figures clearly separated in silhouette, bold thick black outlines only, minimal lines, large open white areas, simple flat shapes, no hatching, no cross-hatching, no shading, no greyscale, pure solid white background, high contrast pure black on pure white, clean woodblock stamp style, borderless, no frame --ar 3:1 --sref https://i.imgur.com/7GHh0Ju.png --sw 150 --oref https://cdn.midjourney.com/00d68258-308b-4615-b1c9-a3bea4093e40/0_2.png --ow 200 --v 7 --no grey, greyscale, shading, gradient, parchment, halftone, color, 3d, realistic, text, frame
```
