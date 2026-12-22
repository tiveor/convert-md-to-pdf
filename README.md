<p align="center">
  <img src="media/icon.png" alt="Convert Markdown to PDF" width="128" height="128">
</p>

<h1 align="center">Convert Markdown to PDF</h1>

<p align="center">
  <strong>Beautiful PDFs from Markdown — with diagrams, presentations, and live preview.</strong>
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=alvarotech.convert-md-to-pdf"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Ftiveor%2Fconvert-md-to-pdf%2Fstats%2Finstalls.json&style=flat-square&cacheSeconds=3600" alt="VS Code Marketplace installs"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=alvarotech.convert-md-to-pdf"><img src="https://img.shields.io/github/v/release/tiveor/convert-md-to-pdf?style=flat-square&label=Release&color=007ACC" alt="Latest Release"></a>
  <a href="https://github.com/tiveor/convert-md-to-pdf/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/tiveor/convert-md-to-pdf/ci.yml?branch=main&style=flat-square&label=CI" alt="CI"></a>
  <a href="https://github.com/tiveor/convert-md-to-pdf/commits/main"><img src="https://img.shields.io/github/last-commit/tiveor/convert-md-to-pdf?style=flat-square&color=4CAF50" alt="Last Commit"></a>
  <a href="https://github.com/tiveor/convert-md-to-pdf/blob/main/LICENSE"><img src="https://img.shields.io/github/license/tiveor/convert-md-to-pdf?style=flat-square&color=blue" alt="License"></a>
  <a href="https://github.com/tiveor/convert-md-to-pdf"><img src="https://img.shields.io/github/stars/tiveor/convert-md-to-pdf?style=flat-square&color=yellow" alt="GitHub Stars"></a>
  <a href="https://github.com/tiveor/convert-md-to-pdf/pulls"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square" alt="PRs Welcome"></a>
</p>

<p align="center">
  <a href="https://alvarotech.dev/convert-md-to-pdf/"><strong>Website</strong></a> ·
  <a href="https://marketplace.visualstudio.com/items?itemName=alvarotech.convert-md-to-pdf"><strong>Install</strong></a> ·
  <a href="https://youtu.be/sArkNq2GjcQ">Video (English)</a> ·
  <a href="https://youtu.be/r5Np7aQVPEA">Video (español)</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

---

A VS Code extension that turns Markdown into polished, print-ready PDFs using Chrome/Chromium. Supports Mermaid diagrams, KaTeX math, Excalidraw sketches, Marp slide decks, syntax-highlighted code blocks, and custom CSS themes — all rendered locally, so your documents never leave your machine.

<p align="center">
  <img src="media/showcase.jpg" alt="Three pages of a PDF exported by the extension: a table of contents and a table, a Mermaid flowchart, and a sequence diagram with code and math" width="900">
</p>

## Watch it in three minutes

<table>
  <tr>
    <td align="center"><a href="https://youtu.be/sArkNq2GjcQ"><img src="https://alvarotech.dev/convert-md-to-pdf/img/video-en.webp" alt="Video in English: Markdown to PDF in VS Code" width="400"></a><br><a href="https://youtu.be/sArkNq2GjcQ">English</a></td>
    <td align="center"><a href="https://youtu.be/r5Np7aQVPEA"><img src="https://alvarotech.dev/convert-md-to-pdf/img/video-es.webp" alt="Video en español: Markdown a PDF en VS Code" width="400"></a><br><a href="https://youtu.be/r5Np7aQVPEA">Español</a></td>
  </tr>
</table>

## Features

- **Export to PDF** — Convert any `.md` file via command palette, editor title bar, or right-click menu (editor and file explorer)
- **Live Preview** — Side-by-side preview panel that re-renders as you type
- **Mermaid Diagrams** — Flowcharts, sequence diagrams, class diagrams, and all Mermaid types (v11, bundled — works offline). HTML labels like `<br/>` and `<b>` are supported
- **Readable Wide Diagrams** — Left-to-right flowcharts too wide for the page are redrawn top-to-bottom; diagrams that barely overflow a page are shrunk slightly instead of leaving a blank gap
- **Math** — KaTeX formulas: inline `$E = mc^2$`, display `$$...$$`, and ` ```math ` blocks. Currency like `$5 or $10` is left alone
- **Table of Contents** — Put `[[toc]]` anywhere to insert a linked table of contents (levels 1–3)
- **Internal Links & PDF Bookmarks** — Headings get GitHub-style ids so `[link](#my-heading)` works in the PDF, and the PDF sidebar gets a bookmark per heading
- **Page Breaks** — Force a new page with `<!-- pagebreak -->`
- **Task Lists** — GitHub-style `- [x] done` and `- [ ] todo` items print as checkboxes
- **Excalidraw Sketches** — Hand-drawn style SVGs from ` ```excalidraw ` JSON blocks
- **Marp Presentations** — Auto-detects `marp: true` front matter and prompts to export as a slide deck PDF (1280x720 per slide) or a regular document PDF
- **Diagram Themes** — 5 built-in color themes for Mermaid diagrams; inline `style` directives are stripped so the theme applies uniformly (set `keepDiagramStyles` to keep them)
- **Page Orientation Picker** — When diagrams are detected, prompts to choose Auto, Portrait, or Landscape
- **Syntax Highlighting** — Code blocks highlighted with highlight.js using a GitHub-inspired theme
- **Custom CSS** — Apply your own stylesheet (absolute path or relative to workspace root)
- **Configurable** — Page size, margins, font size, headers, footers, and Chrome path

## Commands

| Command | Description |
|---|---|
| `Export Markdown to PDF` | Export the active `.md` file to PDF. Prompts for orientation when diagrams are detected. |
| `Open PDF Preview` | Open a live preview panel beside the editor. |
| `Export Markdown to Presentation PDF` | Export as a Marp slide deck PDF (also triggered automatically when `marp: true` is detected during regular export). |

All three commands are available from:
- **Command Palette** (`Cmd+Shift+P` / `Ctrl+Shift+P`)
- **Editor title bar** icons (when a `.md` file is open)
- **Right-click context menu** in the editor or file explorer

## Quick Start

1. Install from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=alvarotech.convert-md-to-pdf)
2. Open any `.md` file
3. `Cmd+Shift+P` &rarr; **Export Markdown to PDF**
4. Choose where to save — done!

## Diagram Themes

Set `convertMdToPdf.diagramTheme` in your VS Code settings:

| Theme | Style |
|-------|-------|
| `ocean` | Blue tones — clean and professional **(default)** |
| `forest` | Green tones — natural and fresh |
| `rose` | Pink/purple tones — warm and modern |
| `slate` | Gray tones — minimal and neutral |
| `sunset` | Orange/amber tones — warm and energetic |

Themes control node fill, border, text color, connector lines, cluster backgrounds, and edge labels across all Mermaid diagram types.

## Settings

All settings are under the `convertMdToPdf.*` namespace.

| Setting | Default | Description |
|---|---|---|
| `chromePath` | Auto-detect | Path to Chrome/Chromium executable. Auto-detected on macOS, Windows, and Linux. User settings only: for security, workspace settings cannot set it. |
| `pageSize` | `A4` | Page size: `A4`, `Letter`, `Legal`, `Tabloid` |
| `orientation` | `auto` | Page orientation: `auto`, `portrait`, `landscape` |
| `margins` | `{ top: 20mm, bottom: 20mm, left: 15mm, right: 15mm }` | Page margins (supports `mm`, `cm`, `in`, or `px`) |
| `fontSize` | `14` | Base font size in pixels |
| `diagramTheme` | `ocean` | Mermaid diagram theme: `ocean`, `forest`, `rose`, `slate`, `sunset` |
| `keepDiagramStyles` | `false` | Keep inline Mermaid `style X fill:...` directives instead of applying the theme uniformly |
| `wideDiagrams` | `flip` | `flip`: redraw too-wide left-to-right flowcharts top-to-bottom. `shrink`: keep the direction and shrink to fit |
| `customCssPath` | — | Path to a custom CSS file (absolute, or relative to workspace root) |
| `headerTemplate` | — | HTML template for page headers ([Puppeteer classes](https://pptr.dev/api/puppeteer.pdfoptions#headertemplate)) |
| `footerTemplate` | Page numbers | HTML template for page footers. Default: `<span class="pageNumber"></span> / <span class="totalPages"></span>` |

## How It Works

1. Markdown is parsed with [markdown-it](https://github.com/markdown-it/markdown-it) (HTML, linkify, typographer enabled), plus [KaTeX](https://katex.org/) math, heading anchors and `[[toc]]`
2. YAML front matter is stripped before rendering
3. Code blocks are syntax-highlighted with [highlight.js](https://highlightjs.org/)
4. ` ```mermaid ` and ` ```excalidraw ` blocks are converted to renderable containers
5. The HTML is loaded in a headless Chrome instance via [Puppeteer](https://pptr.dev/)
6. Mermaid and Excalidraw (bundled with the extension, no network needed) render diagrams in the browser
7. Diagrams are auto-scaled to fit the page — wide flowcharts are redrawn vertically, near-fits are shrunk to avoid blank gaps, and very tall diagrams are split across pages
8. Chrome prints to PDF with the configured page size, margins, and orientation, including a bookmark outline

## Requirements

- [Google Chrome](https://www.google.com/chrome/) or any Chromium-based browser (Edge, Brave, etc.)
- Auto-detected on macOS, Windows, and Linux — or set the path manually via `convertMdToPdf.chromePath`

Using Cursor, Windsurf or VSCodium? Download the `.vsix` from [GitHub Releases](https://github.com/tiveor/convert-md-to-pdf/releases) and run **Extensions: Install from VSIX…**.

## Privacy

The extension makes no network calls of its own and collects no telemetry. Mermaid, Excalidraw and KaTeX are bundled, so export and preview work offline; only images your Markdown links from the web are fetched by Chrome while rendering.

## Contributing

Contributions, issues, and feature requests are welcome!

```bash
git clone https://github.com/tiveor/convert-md-to-pdf.git
cd convert-md-to-pdf
pnpm install
pnpm dev          # watch mode with hot reload
# Press F5 in VS Code to launch the Extension Development Host
pnpm build        # production build
pnpm package      # create .vsix package
pnpm test         # unit tests (vitest)
```

The install badge above is published by the [Install stats](.github/workflows/stats.yml) workflow: once a day it reads the Marketplace's public API and writes `installs.json` (a [shields.io endpoint](https://shields.io/badges/endpoint-badge)) and `stats.json` to the `stats` branch.

## License

[MIT](LICENSE) &copy; [Alvaro Orellana](https://github.com/tiveor)
