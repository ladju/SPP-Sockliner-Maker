# SPP Sockliner Order Maker

Create standardized **SPP (Surat Perintah Pekerjaan) Sockliner** order sheets for **PT Parkland World Indonesia (Development – New Balance)** with automatic formatting, customized Model Rules, and 100% client-side Excel (`.xlsx`) export.

## Features

- **Customized Model Rules**:
  - Configure **Project Type** (`KIDS`, `ADULT / LIFESTYLE`, `PERFORMANCE / RUNNING`, `SMU / COLLAB`, `INLINE`, `TAKEDOWN`, or custom).
  - Configure **Default Process** (`Screen Print`, `Sublimation`, `Digital Print`, `Heat Transfer`).
  - Configure **Gender Grouping (Prefix Pattern)** & **Default Size** (longest prefix match on `ART#`, e.g., `G574` → `G` / `4M`, `P574` → `P` / `13M`, `I574` → `I` / `5W`, `I603` → `I` / `5M` & `3mm`), plus automatic slash-combined `ART#` quantity multiplication (e.g., `P5743S9/711` → `24 PRS`).
  - Import & export Model Rules as `.json` to share presets across teammates.
  - **Make or update a Model Rule from an existing SPP Excel** (`.xlsx`): learns gender prefixes, default sizes, thickness, base QTY, process, cover/insert materials and remark templates (colorways become `{LOGO_COLOR}`), shows a preview of what will be created or changed, and only saves when you click Apply (with Undo). Same model name updates that rule; a new name creates one. Importing an SPP whose model has no rule offers this automatically.
  - **Multi-color sockliners** (up to 4 colors): type several colorways separated by commas, optionally with a part name, e.g. `LOGO: SIGNAL PINK/152-64-30, SPLASH: VIOLET CRUSH/134-52-27, SPLASH BORDER: BLACK/145-17-00`. The 1st Picture becomes a stacked Coloro swatch (one bar per color) on screen, in print and in Excel, and the remark lists every color. Click **Edit** on a swatch to add, remove or change colors.
  - **Detect the model from a pasted logo**: every logo used on a row (Generate, paste into a row, Excel import, Make Model Rule) is remembered with its model in this browser. Pasting that logo into the Quick Add box again finds its model, even if the logo is rotated or upside down. Only the design is compared, never the colors, so a new colorway of the same artwork still finds its model: one match switches to it (with Undo); several matches are shown as buttons so you pick. A sheet that already has rows of another model is never changed: the app switches to, or opens, a tab for the chosen model.
  - **Logo Library** (Logos button next to Rules): see the saved logos grouped by model, move a logo to another model, delete one or all of a model (with Undo), or add a logo by hand. A deleted logo is not learned again from saved work or imports, only when you use it on rows again.
  - **Team sync** (optional): saved logos and Model Rules shared by everyone through Firebase. Off until `cloud-config.js` is filled in; see [TEAM_SYNC_SETUP.md](TEAM_SYNC_SETUP.md).
- **Model, Stage, Cover, Insert & Supplier Dropdowns**:
  - Synchronized **Model** dropdowns across the top command bar, Document Header, and live Excel paper.
  - **Stage** selector (`PROTO`, `GTM 1`, `GTM 2`, `CFM`, `SMS`, `CS 1`–`CS 3`, `EXT`, `BUY READY`, `TRIAL`, `PROD`, or `+ Custom`) synced to the header, item rows, and export filename.
  - **Sockliner Cover** and **Insert Material** dropdown menus (sheet-wide and per-row) with built-in `+ Add Cover / Insert & Supplier` catalog management.
  - Editable **SIZE** cells with rule defaults and one-click `Custom ↺` reset back to the Model Rule default.
- **Authentic PWI Excel (`.xlsx`) Export & Import**:
  - Zero-dependency client-side OpenXML `.xlsx` exporter generating multi-sheet workbooks (`KIDS 574`, `KIDS 603`, etc.) across Columns `A:R`, complete with embedded PWI header logo, red `XFD` target date, 3-row `SOCKLINER COVER` + `INSERT` merged blocks, merged `Column R` Picture cells, A4 Landscape page setup, and repeating print headers (`$2:$11`).
  - Supports pasting screenshots (`Ctrl+V`), drag-and-drop/uploading artwork, or generating Coloro technical schematics via **Auto Sketch**.
  - Import existing SPP `.xlsx` files for editing or download the standalone offline single-file HTML bundle (`Parkland_SPP_Sockliner_Maker_OFFLINE.html`).

## Files

- `index.html` — Main web application UI & modals
- `styles.css` — Design system, live WYSIWYG SPP Excel grid, and A4 landscape print styles
- `app.js` — Model Rules engine, Gender Prefix auto-formatting, Cover/Insert/Supplier catalog, and schematic generator
- `xlsx-exporter.js` — Client-side OpenXML `.xlsx` workbook exporter & importer
- `Parkland_SPP_Sockliner_Maker_OFFLINE.html` — Self-contained offline single-file bundle
