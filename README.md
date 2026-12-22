<div align="center">

# baystyle

**Editorial design system (`#100f10` deep ink · `#fff9ef` warm cream paper · `#f65225` vermilion orange · halftone dusk plates) built for both full-page Web Landing Pages and HyperFrames HTML-to-MP4 intro films — with an original geometric Split-Prism brand mark.**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-100f10.svg?style=flat-square)](./package.json)
[![Palette](https://img.shields.io/badge/Palette-%23100f10%20%7C%20%23fff9ef%20%7C%20%23f65225-f65225.svg?style=flat-square&labelColor=100f10)](#design-tokens)
[![Full-Page Template](https://img.shields.io/badge/Full--Page%20Sample-9%20Sections-fff9ef.svg?style=flat-square&labelColor=100f10)](#full-page-landing-sample)
[![HyperFrames](https://img.shields.io/badge/HyperFrames-1920x1080%20MP4-302d2d.svg?style=flat-square&labelColor=100f10)](#hyperframes-intro-composition)

<br />

<img src="./assets/hyperframes-intro-demo.gif" alt="baystyle HyperFrames Center-Cut Intro Film Demo" width="100%" />

<sub><code>960×540</code> · <code>20fps</code> · per-frame 256-color palette · <a href="./assets/hyperframes-intro-demo.mp4">Download 720p H.264 MP4</a></sub>

</div>

---

## Full-Page Landing Sample

[`examples/landing-page/index.html`](./examples/landing-page/index.html) is a complete **9-section production landing page** built with zero external JS frameworks: sticky glass nav, architectural draft grid hero + elevated dark app workspace, kinetic `Arial Black` marquee, 4-card dark hardware Bento grid (`⌘K` mechanical keys, `#302d2d` command palette rows, coral meridian wireframe, 5 halftone dusk plates), light/dark dual iPhone preview, architecture spec table, 3-tier editions grid, full-bleed sunset CTA, and editorial dark footer.

<img src="./assets/landing-page-hero.png" alt="baystyle Full-Page Landing Hero Preview" width="100%" />

<details open>
<summary><strong>Full-Page 1440px Render (All 9 Sections)</strong></summary>
<br />
<img src="./assets/landing-page-full.png" alt="baystyle Full 9-Section Landing Page Sample" width="100%" />
</details>

---

## HyperFrames Intro Composition (`1920×1080` → MP4)

[`examples/hyperframes-intro/index.html`](./examples/hyperframes-intro/index.html) uses the exact same `tokens/tokens.css` and original geometric Split-Prism mark to drive a seekable GSAP timeline (`window.__timelines["baystyle-intro"]`) ready for `npx hyperframes render`:

| `draft` · Warm Cream Grid (`0.0s`) | `shortcut` · Dark `⌘K` Hardware (`2.3s`) | `type` · `Arial Black` Marquee (`3.2s`) | `end` · Deep Ink Wordmark (`4.7s`) |
| :---: | :---: | :---: | :---: |
| ![Draft Grid](./assets/scene-1-draft.png) | ![Dark Shortcut Keys](./assets/scene-2-shortcut.png) | ![Arial Black Marquee](./assets/scene-3-type.png) | ![End Card](./assets/scene-4-end.png) |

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
# 1. Open the full 9-section landing page sample
open examples/landing-page/index.html

# 2. Preview or render the HyperFrames 1920x1080 intro video (Node 22+ & FFmpeg)
npm run hyperframes:preview
npm run hyperframes:render

# 3. Regenerate all screenshots & MP4 locally via headless Chrome + FFmpeg
node scripts/render-assets.mjs

# 4. Typecheck, build & SSR-test the 9 React/TS primitives
npm install && npm run typecheck && npm run build && npm test
```

## License
Apache-2.0
