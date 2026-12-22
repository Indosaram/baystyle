<div align="center">

# baystyle

**Authentic Bay Center-Cut Launch Film Design System (`#100f10` deep ink, `#fff9ef` warm cream paper, `#f65225` vermilion orange, dark mechanical `⌘T` hardware, and halftone dusk plates) — built for both Web Landing Pages and HyperFrames HTML-to-MP4 intro videos.**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-100f10.svg?style=flat-square)](./package.json)
[![Center-Cut Palette](https://img.shields.io/badge/Center--Cut-%23f65225%20%7C%20%23fff9ef%20%7C%20%23100f10-f65225.svg?style=flat-square&labelColor=100f10)](#design-token-reference)
[![HyperFrames Ready](https://img.shields.io/badge/HyperFrames-7s%20Center--Cut%20GSAP-fff9ef.svg?style=flat-square&labelColor=100f10)](#hyperframes-intro-video-pipeline)
[![React Primitives](https://img.shields.io/badge/React%20Primitives-9%20Compiled-302d2d.svg?style=flat-square&labelColor=100f10)](#react-component-library)

<br />

<img src="./assets/hyperframes-intro-demo.gif" alt="Baystyle Center-Cut HyperFrames Launch Film Demo" width="800" />

*7-second `center-cut` kinetic match-cut film rendered directly from [`examples/hyperframes-intro/index.html`](./examples/hyperframes-intro/index.html) using the exact same `tokens/tokens.css` as the landing page.*  
[Download MP4 Demo (`assets/hyperframes-intro-demo.mp4`)](./assets/hyperframes-intro-demo.mp4)

</div>

---

## Storyboard — Center-Cut HyperFrames Composition

Faithfully modeled on `krishkalaria12/bay/apps/videos/src/center-cut` (`scenes.ts`, `plates.ts`, `timeline.ts`): rapid kinetic cuts anchored around a fixed center sunset mark (`198×198`, `border-radius: 31px`).

| `draft` · Warm Cream Grid (`0.0s`) | `shortcut` · Dark `⌘T` Hardware (`2.3s`) | `type` · `Arial Black` Marquee (`4.1s`) | `end` · Deep Ink Wordmark (`6.2s`) |
| :---: | :---: | :---: | :---: |
| ![Draft Grid](./assets/scene-1-draft.png) | ![Dark Shortcut Keys](./assets/scene-2-shortcut.png) | ![Arial Black Marquee](./assets/scene-3-type.png) | ![End Card](./assets/scene-4-end.png) |
| `#fff9ef` paper + architectural crosshairs | `#151419` chassis + halftone dusk sky | `#f65225` orange + `#360f0c` kinetic type | `#100f10` ink + rising wordmark |

---

## Landing Page Preview

Built with the exact same `center-cut` tokens ([`examples/landing-page/index.html`](./examples/landing-page/index.html)): warm cream architectural draft hero, `#f65225` `Arial Black` marquee band, dark `#151419` mechanical `⌘T` keycaps, `#302d2d` command-bar rows, and 5 halftone sunset plates.

<img src="./assets/landing-page-preview.png" alt="Baystyle Center-Cut Landing Page Preview" width="100%" />

---

## Design Token Reference (`tokens/tokens.css`)

### Core Center-Cut Palette (`scenes.ts`)

| Token | CSS Variable | Value | Role |
| :--- | :--- | :--- | :--- |
| **Deep Ink** | `--bay-ink` | `#100f10` | Primary dark canvas & text on paper |
| **Warm Cream Paper** | `--bay-paper` | `#fff9ef` | Architectural draft canvas & light ink |
| **Sunset Orange** | `--bay-orange` | `#f65225` | Signature vermilion accent, marquee & center tile |
| **Dark Display Ink** | `--bay-type-dark` | `#360f0c` | Giant `Arial Black` kinetic marquee on orange |
| **Keyboard Chassis** | `--bay-chassis` | `#151419` | Mechanical `⌘T` hardware body |
| **Keycap Top / Pressed** | `--bay-key-top` / `--bay-key-pressed` | `#37363b` / `#232227` | Tactile dark mechanical key surfaces |
| **macOS Dock** | `--bay-dock` | `rgba(33, 25, 30, 0.83)` | Frosted dock bar around center mark |
| **Active Command Row** | `--bay-row-active` | `#302d2d` | Highlighted tab row in command palette |
| **Globe Meridians** | `--bay-globe-line` | `rgba(255, 149, 103, 0.5)` | Coral wireframe curves on `#100f10` ink |

### 5 Procedural Dusk & Halftone Plates (`plates.ts`)

| Plate | Stops | Gradient Range |
| :--- | :---: | :--- |
| `sky` | 6 | `#22182e → #66314c → #d45344 → #ff884b → #ffce83 → #fff3c7` |
| `water` | 6 | `#130f21 → #462239 → #9a4145 → #f56838 → #ffa660 → #fff0b1` |
| `print` | 5 | `#2c1215 → #8f201c → #f94a21 → #ff9051 → #fff2cc` |
| `mesh` | 5 | `#1b1023 → #5c1817 → #f3431d → #ff9361 → #ffeebd` |
| `dots` | 4 | `#100f10 → #171314 → #251816 → #49241b` |

### Typography & Cut Timing
- **UI Sans**: `"Helvetica Neue", "Inter", Arial, sans-serif` (tracking `-0.037em`)
- **Kinetic Display**: `"Arial Black", "Helvetica Neue", Impact, sans-serif` (weight `900`, tracking `-0.043em`)
- **Key Symbols**: `"Apple Symbols", "Helvetica Neue", sans-serif`
- **Clock**: `30fps` reference cut grid (`7s` = `210` frames, rapid match-cuts around fixed center anchor)

---

## Quick Start

### 1. Landing Page (HTML / CSS / Tailwind)
```html
<link rel="stylesheet" href="./tokens/tokens.css" />
```
Open [`examples/landing-page/index.html`](./examples/landing-page/index.html) directly, or load [`tokens/tailwind.preset.mjs`](./tokens/tailwind.preset.mjs) in Tailwind.

### 2. HyperFrames Intro Video Pipeline (HTML → MP4)
Requires **Node.js 22+** and **FFmpeg** (`brew install ffmpeg`):
```bash
npm run hyperframes:preview
npm run hyperframes:render
npm run hyperframes:lint
```
Regenerate all README previews, storyboard stills, GIF, and MP4 locally:
```bash
node scripts/render-assets.mjs
```

### 3. React Component Library (`dist/`)
Also includes the 9 pre-compiled & SSR-verified React/TS primitives (`PaperCanvas`, `Caption`, `Marker`, `Keycap`, `StickyNote`, `WindowFrame`, `Pointer`, `HandNote`, `HalftonePlate`) from Bay's release films (`bay-1.5.4/ui.tsx`) + interactive showcase (`examples/showcase/index.html`).
```bash
npm install && npm run typecheck && npm run build && npm test
```

---

## License
Apache-2.0 — derived from [krishkalaria12/bay](https://github.com/krishkalaria12/bay) (`apps/videos/src/center-cut` & `apps/videos/src/bay-1.5.4`).
