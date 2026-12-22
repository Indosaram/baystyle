<div align="center">

# baystyle

**Editorial design system (`#100f10` deep ink · `#fff9ef` warm cream paper · `#f65225` vermilion orange · halftone dusk plates) built for both full-page Web Landing Pages and HyperFrames HTML-to-MP4 intro films — with an original geometric Split-Prism brand mark.**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-100f10.svg?style=flat-square)](./package.json)
[![Palette](https://img.shields.io/badge/Palette-%23100f10%20%7C%20%23fff9ef%20%7C%20%23f65225-f65225.svg?style=flat-square&labelColor=100f10)](#design-tokens)
[![Full-Page Template](https://img.shields.io/badge/Full--Page%20Sample-7%20Chapters-fff9ef.svg?style=flat-square&labelColor=100f10)](#full-page-center-cut-editorial-landing-sample)
[![HyperFrames](https://img.shields.io/badge/HyperFrames-1920x1080%20MP4-302d2d.svg?style=flat-square&labelColor=100f10)](#hyperframes-intro-composition)

**[Open the reference site](https://indosaram.github.io/baystyle/)**

<br />

<img src="./assets/hyperframes-intro-demo.gif" alt="baystyle HyperFrames Center-Cut Intro Film Demo" width="100%" />

<sub><code>720×405</code> · <code>15fps</code> · per-frame 256-color palette (lossless GIF) · 11 center-cut shots + procedural canvas plates · <a href="./assets/hyperframes-intro-demo.mp4">Download 720p 20fps H.264 MP4</a></sub>

</div>

---

## Full-Page Center-Cut Editorial Landing Sample

[`examples/landing-page/index.html`](./examples/landing-page/index.html) is a **7-chapter full-bleed art-directed landing page** built directly from the launch film's visual grammar — zero generic SaaS templates, zero external UI frameworks, and 100% original Split-Prism brand mark:

1. **Architectural Draft Grid Hero + Giant Search Pill** (`#fff9ef`)
2. **Full-Bleed `surf` Halftone Print Coastline Canvas + Floating `#21191e` Glass Dock**
3. **Vermilion `Arial Black` Marquee (`#f65225`/`#360f0c`) + `bits` Brutalist Kinetic Tile Wall**
4. **Dark Hardware Cut**: live `dusk` mechanical `⌘K` keyboard chassis + 49-meridian coral wireframe + `#302d2d` tonal command rows
5. **Full-Bleed `raster` Woven Interference Mesh + `stack` Opacity-Falloff Rail**
6. **Dual Edge-Clipped Mobile Hardware Showcase**: Light (`coast`) vs Dark (`raster`)
7. **Live `signature` Radial Dot-Ripple Spec Sheet + Monumental End-Card Footer**

<img src="./assets/landing-page-hero.png" alt="baystyle Center-Cut Editorial Hero Preview" width="100%" />

<details open>
<summary><strong>Full-Page 1440px Render (All 7 Full-Bleed Editorial Chapters)</strong></summary>
<br />
<img src="./assets/landing-page-full.png" alt="baystyle Full Center-Cut Editorial Landing Page" width="100%" />
</details>

---

## HyperFrames Intro Composition (`1920×1080` → MP4 & GIF)

[`examples/hyperframes-intro/index.html`](./examples/hyperframes-intro/index.html) pairs `tokens/tokens.css` and `tokens/plates.js` with a deterministic seekable GSAP timeline (`window.__timelines["baystyle-intro"]`, 11 rapid center-locked shots over 6.0s):

| `draft` · Warm Cream Grid | `surf` · Halftone Coastline | `shortcut` · `⌘K` Hardware |
| :---: | :---: | :---: |
| ![Draft Grid](./assets/scene-1-draft.png) | ![Halftone Surf Coastline](./assets/scene-2-surf.png) | ![Dark Shortcut Keys](./assets/scene-2-shortcut.png) |
| **`type` · `Arial Black` Marquee** | **`bits` · Kinetic Tile Wall** | **`end` · Split-Prism Wordmark** |
| ![Arial Black Marquee](./assets/scene-3-type.png) | ![Bits Tile Wall](./assets/scene-3-bits.png) | ![End Card](./assets/scene-4-end.png) |

- **720p H.264 Sample Video**: [`assets/hyperframes-intro-demo.mp4`](./assets/hyperframes-intro-demo.mp4)

---

## Design Tokens (`tokens/tokens.css`)

Full contract documented in [`DESIGN.md`](./DESIGN.md).

| Token | CSS Variable | Value | Role |
| :--- | :--- | :--- | :--- |
| **Deep Ink** | `--bay-ink` | `#100f10` | Primary dark canvas & ink on cream paper |
| **Warm Cream Paper** | `--bay-paper` | `#fff9ef` | Architectural draft canvas & light ink |
| **Vermilion Orange** | `--bay-orange` | `#f65225` | Primary action accent & kinetic marquee surface |
| **Display Dark** | `--bay-type-dark` | `#360f0c` | Giant `Arial Black` marquee ink on orange |
| **Hardware Chassis** | `--bay-chassis` | `#151419` | App window & mechanical keyboard body |
| **Keycap Top / Pressed** | `--bay-key-top` / `--bay-key-pressed` | `#37363b` / `#232227` | Tactile mechanical key surfaces |
| **Active Command Row** | `--bay-row-active` | `#302d2d` | Tonal wash selection (no neon borders) |
| **5 Dusk Plates** | `--bay-plate-{sky,water,print,mesh,dots}` | 4–6 stop gradients | Procedural sunset backdrops + halftone dot screen |

---

## Quick Start

```bash
# 1. Open the full 7-chapter center-cut editorial landing page sample
open examples/landing-page/index.html

# 2. Preview or render the HyperFrames 1920x1080 intro video (Node 22+ & FFmpeg)
npm run hyperframes:preview
npm run hyperframes:render

# 3. Regenerate all screenshots & MP4 locally via headless Chrome + FFmpeg
node scripts/render-assets.mjs

# 4. Typecheck, build & SSR-test the 9 React/TS primitives
npm install && npm run typecheck && npm run build && npm test

# 5. Build the reference site into _site/ (deployed to GitHub Pages on push to main)
npm run build:site
```

## License
Apache-2.0
