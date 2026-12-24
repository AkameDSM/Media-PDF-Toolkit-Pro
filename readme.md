# Media & PDF Toolkit Pro

A 100% local, privacy-focused desktop & web suite for editing PDFs, editing multi-track Audio/Video, extracting audio, and mixing acrylic colors in 3D with **ChromaLab 3D**.

Everything runs directly in your browser or Electron desktop window—**no files are ever uploaded to external servers**.

## Download (Windows `.exe`)

You can download the ready-to-use portable Windows app without installing Node.js:

1. Go to the **Releases** section on the right side of this GitHub repository (or click **Latest Release**).

2. Download the **`.exe`** file attached under **Assets**.

3. Double-click to run it.

> **Note about Windows SmartScreen:** Because this is a free, unsigned open-source app, Windows may show a blue *"Windows protected your PC"* popup on the first launch. Click **More info** → **Run anyway**.

## Features

### Video & Audio

* **Multi-Track Audio/Video Editor**:

  * Filmora-style workspace with live preview monitor synced to the playhead.

  * **Independent Media Library**: Imported videos, audio, and images stay safely inside the Media Bin without auto-cluttering the timeline. Drag any asset directly onto a compatible track (or double-click to append), and deleting clips from the timeline never removes them from your library.

  * **Virtualized Timeline Ruler**: Renders smoothly even for multi-hour recordings without hitting browser canvas width limits.

  * Click directly on **`Senza titolo`** in the header to rename your project (used automatically when exporting).

  * Collapsible sidebar (**`☰`**) that hides completely to maximize editing space.

  * Dynamic **Video (`V1`, `V2`, ...)** and **Audio (`A1`, `A2`, ...)** lanes with independent **Show/Hide**, **Mute (`M`)**, **Solo (`S`)**, and **Delete Row (`✕`)** controls.

  * Drag clips horizontally in time or vertically between compatible lanes, with **Snapping (`🧲`)**, trim handles, **Split at playhead (`✂ Taglia`)**, **Undo (`↩`) / Redo (`↪`)**, and mouse-wheel **Zoom**.

  * Text/title overlays, Fade In/Out, Master Volume, Fullscreen preview, and **Export WebM**.

  * Keyboard shortcuts: `Space` (Play/Pause), `Delete` / `Backspace` (remove selected clip).

* **Video → Audio (WAV)**: Extract audio tracks from video files locally.

### PDF Base

* **Merge PDF (`Unisci PDF`)**: Drag-and-drop multiple PDFs into a **visual square thumbnail grid** with numbered badges (`1`, `2`, `3`...), remove buttons (`✕`), and drag-and-drop reordering.

* **Split PDF (`Dividi PDF`)**: Extract specific page ranges (e.g. `1-3, 5`).

* **PDF → Images**: Convert pages to PNG and download as a ZIP archive.

* **Images → PDF**: Combine multiple images into a single PDF document.

### PDF Advanced

* **Number Pages (`Numera Pagine`)**: Add automatic page numbers with live preview.

* **Watermark (`Filigrana`)**: Stamp diagonal, semi-transparent text across every page with live preview.

* **Extract Text / OCR**: Pull selectable text or run local OCR on scanned PDFs with Tesseract.js.

* **Sign / Stamp (`Firma / Timbro`)**: Large PDF reader-style preview with **`◀` / `▶`** page navigation arrows, click-to-place signature positioning, resizable width, and **multiple signatures** across different pages.

* **Protect & Clean (`Proteggi & Pulisci`)**: Automatically remove blank pages from PDFs.

### Extra

* **ChromaLab 3D**: Integrated WebGL2 3D acrylic paint mixer powered by Kubelka-Munk color mixing.

## Project Structure

```
Media-PDF-Toolkit-Pro/
├── .github/
│   └── workflows/
│       └── build.yml      # GitHub Actions workflow to build Windows EXE
├── index.html             # Main app (rename pdf-toolkit.html to index.html)
├── ChromaLab.html         # ChromaLab 3D app (must be next to index.html)
├── main.js                # Electron main process
├── package.json           # Electron & electron-builder config
└── README.md
```

## Build the Windows `.exe` via GitHub Actions

1. Make sure `pdf-toolkit.html` is renamed to **`index.html`** and placed in the root of your repository alongside `ChromaLab.html`, `package.json`, and `main.js`.

2. Ensure the workflow file is located at **`.github/workflows/build.yml`**.

3. Push your changes to the `main` branch or publish a new Release tag (e.g., `v1.0.1`).

4. Once **Build Windows EXE** finishes with a green checkmark, the `.exe` is attached automatically under **Assets** in the Release (and available in **Actions → Artifacts**).

## Run Locally (Optional)

Requires [Node.js](https://nodejs.org/) (v18 or v20+):

```
npm install
npm start
```

To build the portable Windows executable locally:

```
npm run dist
```

The output `.exe` will be generated inside the `dist/` folder.