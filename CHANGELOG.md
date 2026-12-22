# Changelog

## [Unreleased]

### Added

- **Task lists**: GitHub-style checklists (`- [x] done`, `- [ ] todo`) render as checkboxes in the PDF and the preview

### Fixed

- **Presentation export**: Mermaid labels in slides were tiny and clipped ("Gatew" instead of "Gateway"), because slides were laid out in an 800 px viewport and scaled down while Mermaid measured the text
- **Presentation export**: a blank page was added after the last slide when the deck had a Mermaid diagram
- **PDF export**: the same leftover Mermaid element could add a blank page at the end of a document

## [0.3.1] - 2026-10-30

### Security

- **Chrome path can no longer be set by a workspace**: `convertMdToPdf.chromePath` is now a machine-scoped setting, so a repository's `.vscode/settings.json` cannot point it at an arbitrary program that would run on export. Set it in your user settings instead.
- **Restricted Mode support**: in untrusted workspaces the workspace's `customCssPath` is ignored
- **Chrome sandbox stays on**: headless Chrome no longer runs with `--no-sandbox` (except as root on Linux, where Chrome requires it), since exported Markdown can contain HTML from untrusted sources
- Temporary export HTML is written to a private, uniquely named directory instead of a predictable path in the shared temp folder
- Preview script nonces use a cryptographic random generator
- Mermaid is now bundled from source, so the DOMPurify and KaTeX it uses get security fixes (the prebuilt `mermaid.min.js` embedded DOMPurify 3.4.12)
- Updated dependencies to fix known vulnerabilities, including DOMPurify, markdown-it, linkify-it, KaTeX, @xmldom/xmldom and puppeteer-core (22 → 24, with ws, basic-ftp and zod)
- Build hardening: dependencies published in the last 7 days are not installed (`minimumReleaseAge`), and CI actions are pinned to commit SHAs

## [0.3.0] - 2026-09-24

### Added

- **Math**: KaTeX formulas — inline `$...$`, display `$$...$$` and ` ```math ` blocks, in the PDF export and the preview
- **Table of contents**: `[[toc]]` inserts a linked table of contents for heading levels 1–3
- **Internal links**: headings get GitHub-style ids, so `[link](#my-heading)` jumps to the heading in the PDF
- **PDF bookmarks**: exported PDFs include a heading outline in the viewer sidebar, and are tagged for accessibility
- **Page breaks**: `<!-- pagebreak -->` forces a new page
- **`wideDiagrams` setting** (default `flip`): left-to-right flowcharts too wide to read at page width are redrawn top-to-bottom
- **`keepDiagramStyles` setting**: keep inline Mermaid `style` directives instead of stripping them for the theme
- CI and tag-driven release workflow: pushing a `v*` tag creates the GitHub release and publishes to the VS Code Marketplace and [Open VSX](https://open-vsx.org/) (for Cursor, Windsurf and VSCodium)

### Changed

- **Works offline**: Mermaid, Excalidraw and KaTeX are bundled with the extension instead of loaded from a CDN
- A diagram that slightly overflows the space left on a page is shrunk to stay there, instead of jumping to the next page and leaving a blank gap
- Preview and PDF export share the same Markdown renderer
- Orientation "Auto" is now described accurately: it uses portrait pages

### Fixed

- Preview: inline styles used by Mermaid and KaTeX were blocked by the webview Content Security Policy
- Front matter with Windows (CRLF) line endings was not stripped
- The packaged extension no longer ships an 8 MB source map
- `pnpm package` failed on pnpm 10+ because dependency build scripts were not approved

## [0.2.10] - 2026-09-23

### Fixed

- **Mermaid HTML labels**: node labels using inline HTML such as `<br/>` and `<b>` now render correctly in the PDF export and preview. Previously the Mermaid source was injected unescaped, so the browser parsed those tags and they were dropped before rendering, joining lines together (e.g. `Mark Parise<br/>CEO` became `Mark PariseCEO`).

## [0.2.9] - 2026-04-26

### Fixed

- **Relative image paths**: images referenced with relative paths (`./photo.png`, `images/foo.jpg`) in Markdown now render correctly in the exported PDF. Previously they were resolved against the temp HTML location instead of the source `.md` directory, causing broken images.

## [0.2.8] - 2026-04-24

### Added

- Unit test suite with [vitest](https://vitest.dev/) — 35 tests covering `mermaidTheme`, `settings`, `htmlBuilder`, and `chromeFinder`
- `pnpm test` and `pnpm test:watch` scripts

### Changed

- Replaced retired `visual-studio-marketplace` badges with GitHub-based ones (Release, Last Commit, Issues, Contributors, PRs Welcome)

## [0.2.7] - 2026-04-09

### Fixed

- **Windows browser detection**: check Program Files, Program Files (x86), LocalAppData, PATH (`where`), and Windows Registry App Paths for Chrome, Edge, Brave, and Chromium (thanks @deezel! [#1](https://github.com/tiveor/convert-md-to-pdf/pull/1))
- Fixed CRLF parsing from `where` output on Windows

### Changed

- `.vsix` packages now output to `dist/` instead of project root
- Removed unused exports from mermaid theme module
- Updated README to accurately reflect codebase features and commands
- Updated LICENSE copyright to Alvaro Orellana (tiveor)

## [0.2.6] - 2026-03-10

### Added

- **Diagram theme selector**: new `convertMdToPdf.diagramTheme` setting with 5 preset themes for Mermaid diagrams
  - **ocean** — blue tones, clean and professional (default)
  - **forest** — green tones, natural and fresh
  - **rose** — pink/purple tones, warm and modern
  - **slate** — gray tones, minimal and neutral
  - **sunset** — orange/amber tones, warm and energetic
- Shared theme config module (`mermaidTheme.ts`) used across PDF export, preview, and presentations

### Fixed

- Flowchart diagrams now render with consistent, readable colors matching sequence diagrams
- Inline `style` directives in Mermaid source are stripped so the selected theme always applies uniformly

## [0.2.5] - 2026-03-02

### Added

- **Excalidraw diagram rendering** in PDF export and live preview (`\`\`\`excalidraw` code blocks)
- Renders Excalidraw JSON to hand-drawn SVGs using `@excalidraw/utils` via CDN
- Orientation picker now triggers for both Mermaid and Excalidraw diagrams

### Changed

- Presentation export now uses Marp Core + Puppeteer directly instead of spawning `npx @marp-team/marp-cli`
- No external CLI dependency needed — uses the same bundled Chrome approach as regular PDF export
- Added `@marp-team/marp-core` as a direct dependency

### Fixed

- Chrome browser process now force-killed after 5s if `browser.close()` hangs
- Added 30s timeout on all Puppeteer page operations to prevent indefinite hangs
- "Exporting PDF..." notification now closes immediately when the PDF is written (not when user dismisses the success message)
- Added 60s overall timeout on PDF export to guarantee notification always closes
- Presentation export was missing `headless: true`, causing a visible Chrome window on macOS
- Added `--disable-gpu` flag to reduce macOS dock icon flash

## [0.2.3] - 2026-03-01

### Added

- New command **"Export Markdown to Presentation PDF"** using Marp CLI (`npx @marp-team/marp-cli`)
- Available in editor right-click, explorer right-click, and command palette
- Auto-detection of `marp: true` front matter: the regular export command now prompts to choose between Presentation PDF (Marp) or regular PDF (Chrome)

## [0.2.2] - 2026-03-01

### Changed

- Replaced Mermaid diagram size picker with a **page orientation** picker (Auto, Portrait, Landscape)
- `convertMdToPdf.orientation` setting replaces `convertMdToPdf.mermaidScale`
- **Auto** mode renders Mermaid diagrams at full content width and fits them to the page without blank pages
- Improved PDF generator: viewport matches page content width so diagrams render at maximum readable size

### Removed

- `convertMdToPdf.mermaidScale` setting (replaced by `orientation`)

## [0.2.1] - 2026-02-26

### Added

- Mermaid diagram size control: choose Small (65%), Medium (80%), or Large (100%) when exporting
- New `convertMdToPdf.mermaidScale` setting with options: `ask`, `small`, `medium`, `large`
- Auto-detection of Mermaid diagrams prompts a size picker before PDF export
- Proportional scaling applied to both width and height of all diagram types

## [0.2.0] - 2026-02-26

### Added

- Mermaid diagram rendering in PDF export (flowcharts, sequence, class, and all mermaid diagram types)
- Mermaid diagram rendering in live preview panel
- "Open PDF Preview" in editor and explorer right-click context menus

### Changed

- PDF generator now uses `page.goto()` with temp file for reliable script loading
- Preview panel enables scripts for mermaid rendering
- Preview CSP updated to allow mermaid CDN

## [0.1.0] - 2026-02-25

### Added

- Export Markdown to PDF via command palette and right-click context menu
- Live preview panel with real-time updates as you type
- Custom CSS support for PDF styling
- Configurable page size (A4, Letter, Legal, Tabloid)
- Configurable margins, font size, header and footer templates
- Auto-detection of Chrome/Chromium on macOS, Windows, and Linux
- Syntax highlighting for code blocks using highlight.js
- GitHub-style default stylesheet
