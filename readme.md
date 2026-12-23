# Media & PDF Toolkit Pro

A 100% local, privacy-focused desktop & web suite for editing PDFs, converting Office documents, editing multi-track Audio/Video, and mixing acrylic colors in 3D with **ChromaLab**.

Everything runs directly in your browser or Electron desktop window—**no files are ever uploaded to external servers**.

---

## Features

### PDF Tools (Base)
- **PDF → Images**: Convert pages to PNG, JPEG, or WebP (1x, 1.5x, 2x quality) and download individually or as a ZIP.
- **Images → PDF**: Combine multiple images into a single PDF document.
- **Merge PDF**: Join two or more PDF files in order.
- **Split PDF**: Extract specific page ranges (e.g. `1-3, 5`) or split every *N* pages into a ZIP archive.
- **Reorder & Rotate**: Drag-and-drop page thumbnails to reorder, rotate (`↻`), or delete pages before saving.

### PDF Tools (Advanced)
- **Number Pages**: Add automatic page numbers (bottom-center, bottom-right, or top-right).
- **Watermark**: Stamp diagonal, semi-transparent text across every page.
- **Extract Text**: Pull readable text from any PDF with one-click copy.
- **Edit Metadata**: Update Title, Author, and Subject fields.
- **Grayscale / Compress**: Convert PDFs to grayscale and re-encode pages to reduce file size.

### Office Conversion
- **Word → PDF**: Preview `.docx` files and export them directly to PDF.
- **PDF → Word**: Extract PDF text into a downloadable `.docx` file.

### Video & Audio
- **Video → Audio (WAV)**: Extract the audio track from video files as WAV.
- **Multi-Track Audio/Video Editor**:
  - Wide workspace with live video preview synced to the playhead.
  - Dynamic **Video (`V1`, `V2`, ...)** and **Audio (`A1`, `A2`, ...)** lanes with independent **Show/Hide**, **Mute (`M`)**, and **Solo (`S`)** controls.
  - Drag clips horizontally in time or vertically between compatible lanes.
  - Real-time waveform rendering inside each audio clip.
  - **Split at playhead (`✂ Taglia`)**, **Undo (`↩`) / Redo (`↪`)**, and **Zoom** with horizontal scrolling.
  - Keyboard shortcuts: `Space` (Play/Pause), `Delete` / `Backspace` (remove selected clip).
  - Audio effects: **Volume (0–300%)**, **Fade In / Fade Out**, **Playback Speed (0.5x–2x)**, and **Export WAV**.

### Extra
- **ChromaLab**: Built-in WebGL2 3D acrylic paint mixer powered by Kubelka-Munk color mixing, seasonal palettes, auto-mix, and a persistent Swatch Book.

---

## Project Structure

```text
Media-PDF-Toolkit-Pro/
├── .github/
│   └── workflows/
│       └── build.yml      # GitHub Actions workflow to build Windows EXE
├── index.html             # Rename pdf-toolkit.html to index.html
├── main.js                # Electron main process
├── package.json           # Electron & electron-builder config
└── README.md
```

---

## Build the Windows `.exe` via GitHub Actions

1. Make sure `pdf-toolkit.html` is renamed to **`index.html`** and placed in the root of your repository alongside `package.json` and `main.js`.
2. Ensure the workflow file is located at **`.github/workflows/build.yml`**.
3. Push your changes to the `main` branch (or trigger the workflow manually from the **Actions** tab).
4. Once **Build Windows EXE** completes with a green checkmark, open the run and download **`Media-PDF-Toolkit-Pro-EXE`** from the **Artifacts** section.

---

## Run Locally (Optional)

Requires [Node.js](https://nodejs.org/) (v18 or v20+):

```bash
npm install
npm start
```

To build the portable Windows executable locally:

```bash
npm run dist
```

The output `.exe` will be generated inside the `dist/` folder.