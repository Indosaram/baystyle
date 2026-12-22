# DESIGN.md — baystyle Design System Contract

## 1. Brand Identity & Original Mark
- **Name**: `baystyle`
- **Brand Mark**: Original geometric **Split-Prism Aperture** (`viewBox="0 0 40 40"` — two precision diagonal Swiss slabs framing an angled aperture slot). Never reuse third-party browser wave/sun icons.
- **Voice**: Editorial, kinetic, hardware-tactile, zero-clutter.

## 2. Color Tokens (`tokens/tokens.css`)
- **Deep Ink** (`--bay-ink`): `#100f10` — primary dark canvas & ink on cream paper.
- **Warm Cream Paper** (`--bay-paper`): `#fff9ef` — architectural draft canvas & primary ink on dark surfaces.
- **Vermilion Orange** (`--bay-orange`): `#f65225` — primary action accent, kinetic marquee surface, focal hardware tile.
- **Accessible Vermilion** (`--bay-orange-contrast` / `--bay-orange-contrast-hover`): `#d13d14` / `#b8330f` — WCAG AA contrast fill for white/cream text buttons & CTAs.
- **Focus Ring** (`--bay-focus-ring`): `#f65225` — keyboard `:focus-visible` indicator (the only colored edge allowed).
- **Display Dark** (`--bay-type-dark`): `#360f0c` — giant `Arial Black` typography on `#f65225`.
- **Hardware Surfaces**:
  - Chassis (`--bay-chassis`): `#151419`
  - Keycap Top / Pressed / Well: `#37363b` / `#232227` / `#080809`
  - Active Command Row (`--bay-row-active`): `#302d2d`
  - Muted Ink (`--bay-muted`): `#aaa5a3`
- **5 Dusk Halftone Plates**: `sky`, `water`, `print`, `mesh`, `dots`.

## 3. Typography Scale
- **UI Sans**: `"Helvetica Neue", "Inter", Arial, sans-serif`, tight editorial tracking `-0.037em`.
- **Kinetic Display**: `"Arial Black", "Helvetica Neue", Impact, sans-serif`, weight `900`, tracking `-0.043em`.
- **Monospace**: `"SF Mono", "JetBrains Mono", ui-monospace, monospace`, `font-variant-numeric: tabular-nums`.

## 4. Layout & Surface Rules
- Alternate **Warm Cream Architectural Draft (`#fff9ef`)** and **Deep Ink (`#100f10`)** bands for clear visual rhythm.
- **Zero colored accent borders** on cards or active rows; encode state with tonal surface washes (`#302d2d`, alpha hairlines `rgba(255,249,239,0.12)`).
- **Zero emoji icons**; crisp stroke SVG icons only.
- **GPU-composited motion only** (`transform`, `opacity`) with `prefers-reduced-motion` support.

## 5. Reference Site (`site/`)
- **Job**: look up a token, plate, or component and copy it. Primary action: install.
- **Source of truth**: `scripts/build-site.mjs` reads `tokens/`, `styles/`, and `dist/`; never hand-copy a value into `site/index.html`.
- **Layout**: document scroll, sticky top bar, full-width bands alternating paper and ink. Only the variables table scrolls on its own.
- **Signature**: the hero is a live canvas plate, switched with the hardware key deck and pausable.
- **Find**: `⌘K` / `Ctrl K` opens the jump dialog over sections, components, plates, and variables.
- **Component options**: declared in `site/components.mjs`; the build renders every combination with the real component, and the code sample follows the choice.
- **Theme**: one fixed theme; the paper and ink bands are the brand, so there is no light/dark switch.
