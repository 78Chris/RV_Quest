# RV_Quest — Printing & Binding Instructions (Canon PIXMA TS7200 Series)

This folder contains the ready-to-print HTML files for both books:
- **Rulebook (24-page A5 booklet):** `rules_book_a5_full.html`
- **Campaign / Scenario Book (55 numbered pages, 63 A4 sheets):** `gamebook_full_campaign_adventures.html`

---

## Step 1: Export to PDF First (Browser: Chrome or Edge)

Chrome/Edge's built-in print dialog lets you set **Margins: None** and **Scale**, while the Windows System Print Dialog lets you pick the **Paper Tray**—neither dialog exposes everything at once. Exporting to PDF first solves this.

1. Open the `.html` file in **Chrome** or **Microsoft Edge**.
2. Press **`Ctrl + P`**.
3. Set:
   - **Destination:** `Save as PDF`
   - **Pages:** `All`
   - **Layout:** `Landscape` (for the **Rulebook**) or `Portrait` (for the **Campaign Book**)
   - **Paper size:** `A4`
   - **Margins:** `None` (*Keine*)
   - **Scale:** `Default` (`100%`)
   - **Options:** Check **Background graphics** (*Hintergrundgrafiken*); uncheck **Headers and footers** (*Kopf- und Fußzeilen*).
4. Save the PDF.

---

## Step 2: General Canon TS7200 Print Driver Settings

Open the saved PDF in **Adobe Acrobat Reader** (recommended for multi-page duplex PDFs; avoid IrfanView).

When printing (`Ctrl + P`), click **Properties** (*Eigenschaften*) for your **Canon TS7200 series** and set:
- **Paper Size:** `A4`
- **Media Type:** `Plain Paper` (*Normalpapier*)
- **Borderless Printing:** **OFF** *(Important: Canon PIXMA printers disable automatic two-sided printing whenever Borderless or Photo Paper is enabled.)*
- **Paper Source:** Select your desired **Tray** (Rear Tray / Cassette).

---

## Book 1: Rulebook (`rules_book_a5_full.html`)

- **Format:** 24-page A5 saddle-stitched booklet (6 sheets A4 Landscape, 12 PDF pages)
- **Adobe Acrobat Print Settings:**
  - **Page Sizing & Handling:** **Custom Scale: `95%`**
  - **Auto-rotate and center:** **Checked** (and **Choose paper source by PDF page size** **Unchecked**)
  - **Print on both sides:** **Flip on short edge** (*Über kurze Kante wenden*)
- **Why `95%` Custom Scale?**
  On the Canon TS7200 in auto-duplex mode, Side 1 (odd PDF pages `1, 3, 5, 7, 9, 11`) hits the printer's asymmetric hardware margins if printed full-bleed, while Side 2 (even PDF pages `2, 4, 6, 8, 10, 12`) gets auto-centered/scaled by the duplex unit. Scaling to `95%` centered keeps both sides inside the printable area with even margins on all 4 sides so the center fold lines up cleanly.
- **Test tip:** Print **Pages 1–2** first to verify fold alignment before printing all 12 pages.
- **Binding:** Fold all 6 sheets down the center (`148.5 mm`) and staple along the spine.

---

## Book 2: Campaign / Scenario Gamebook (`gamebook_full_campaign_adventures.html`)

- **Format:** `210 × 210 mm` square calendar-style top-bound book (63 A4 Portrait PDF pages, numbered `1`–`55` with unnumbered blank backs)
- **Adobe Acrobat Print Settings:**
  - **Page Sizing & Handling:** **Actual Size / `100%`** (*Tatsächliche Größe*)
  - **Print on both sides:** **Flip on short edge** (*Über kurze Kante wenden*)
- **Why `100%` (Actual Size)?**
  The tactical battle maps use an exact **`30 × 30 mm` grid** for `30 mm` tokens/standees. Using *Fit to page* (~96%) would shrink squares to ~`28.8 mm`. Printing at `100%` preserves the exact `30 × 30 mm` grid and `210 × 210 mm` cut lines (only the outermost `3–5 mm` on the left/right A4 edges is unprintable, which does not touch the `15 mm`-padded maps).
- **Why *Flip on short edge*?**
  The book is designed for **calendar-style top binding** (Wire-O / spiral along the top edge). With *Flip on short edge*, flipping a sheet upward places the **scenario text on top** (parallel to the binding, right-side up) and the **battle map directly below it**.
- **Cutting, Foldouts & Assembly:**
  1. **Trim to square:** Cut off the bottom `87 mm` zone along the dashed line at `210 mm` on every sheet (`210 × 210 mm` retained; all page numbers sit above the cut line).
  2. **Detach & tape the 3 Foldout Flaps** (Pages `22`, `39`, `54` — each printed on its own sheet with a blank back):
     - Remove sheets `p.22`, `p.39`, and `p.54` from the binding stack (do not bind them into the spiral).
     - Trim and hinge-tape each foldout along its `15 mm` top tape guide (*Klebelasche für Buchbinder-Tape*) onto the bottom edge of its matching Room Map:
       - `p.22` → attaches to bottom of `p.21` (Scenario 02, Room 4)
       - `p.39` → attaches to bottom of `p.38` (Scenario 04, Room 2)
       - `p.54` → attaches to bottom of `p.53` (Scenario 05, Room 4)
  3. **Bind:** Collate the remaining sheets in page-number order (`1`–`55`) and bind along the **top edge** (Wire-O / spiral binding).
