<div align="center">

# baystyle

**Desk paper, crooked highlighter marks, tactile 3D keycaps, and center-cut sunset plates — packaged as one shared design system for both Web Landing Pages and HyperFrames HTML-to-MP4 intro videos.**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-1c1e23.svg?style=flat-square)](./package.json)
[![Components: 9 SSR Verified](https://img.shields.io/badge/React%20Primitives-9%20Compiled-ffd84d.svg?style=flat-square&labelColor=1c1e23)](#react-component-library)
[![HyperFrames Ready](https://img.shields.io/badge/HyperFrames-1920x1080%20GSAP-1f5fe0.svg?style=flat-square&labelColor=1c1e23)](#hyperframes-intro-video-pipeline)
[![Tailwind Preset](https://img.shields.io/badge/Tailwind-CJS%20%2B%20ESM-b8e6a0.svg?style=flat-square&labelColor=1c1e23)](#tailwind-css-preset)

<br />

<img src="./assets/hyperframes-intro-demo.gif" alt="Baystyle HyperFrames Intro Video Demo" width="800" />

*10-second HTML + CSS + GSAP intro film rendered directly from [`examples/hyperframes-intro/index.html`](./examples/hyperframes-intro/index.html) using the exact same `tokens.css` and `launch-components.css` as the web landing page.*  
[Download 720p MP4 Demo (`assets/hyperframes-intro-demo.mp4`)](./assets/hyperframes-intro-demo.mp4)

</div>

---

## Storyboard — HyperFrames Intro Composition

[`examples/hyperframes-intro/index.html`](./examples/hyperframes-intro/index.html) is a seekable `1920×1080` HyperFrames composition (`data-composition-id="baystyle-intro"`, registered on `window.__timelines`) split into three timed beats:

| Scene 1 · Desk Paper & Highlighter (`0.0s – 3.2s`) | Scene 2 · WindowFrame, Keycaps & Stickies (`3.2s – 6.8s`) | Scene 3 · Center-Cut Sunset Halftone (`6.8s – 10.0s`) |
| :---: | :---: | :---: |
| ![Scene 1 Desk Paper](./assets/scene-1-paper.png) | ![Scene 2 Window Frame](./assets/scene-2-frame.png) | ![Scene 3 Center-Cut Sunset](./assets/scene-3-sunset.png) |
| Lit `#edeef1` paper spotlight, `-0.6deg` yellow marker stroke (`scaleX 0 → 1`), and `Caveat 600` pen-blue callout. | Elevated `#1d1f24` window frame, tactile 3D keycap press animation, and 3 staggered pastel sticky notes. | Full-bleed `sky` 6-stop dusk gradient with halftone dot overlay and tracked wordmark outro. |

---

## Live Previews — Landing Page & Design System Showcase

### Ready-to-Deploy Landing Page ([`examples/landing-page/index.html`](./examples/landing-page/index.html))

<img src="./assets/landing-page-preview.png" alt="Baystyle Landing Page Preview" width="100%" />

### Full Interactive Design System Showcase ([`examples/showcase/index.html`](./examples/showcase/index.html))

<details>
<summary><strong>Click to expand full 1440px Design System Showcase screenshot (Tokens, Primitives, Plates & Code Tabs)</strong></summary>
<br />
<img src="./assets/showcase-full.png" alt="Baystyle Full Design System Showcase" width="100%" />
</details>

---

## Design Token Reference

Extracted directly from `krishkalaria12/bay` (`apps/videos/src/bay-1.5.4/ui.tsx` and `apps/videos/src/center-cut/plates.ts`).

### Core Palette & Surface Tokens (`tokens/tokens.css`)

| Token | CSS Variable | Hex | Role |
| :--- | :--- | :--- | :--- |
| **Paper** | `--launch-paper` | `#edeef1` | Lit desk canvas background |
| **Ink** | `--launch-ink` | `#1c1e23` | Primary headline & UI ink |
| **Muted** | `--launch-muted` | `#5c616d` | Secondary body & metadata |
| **Faint** | `--launch-faint` | `#8b909b` | Subtle captions & code comments |
| **Line** | `--launch-line` | `#dfe1e6` | Hairline dividers & card borders |
| **Frame Dark** | `--launch-frame` | `#1d1f24` | Elevated dark window & code surface |
| **Marker Yellow** | `--launch-yellow` | `#ffd84d` | Primary crooked highlighter & sticky |
| **Marker Pink** | `--launch-pink` | `#ffb3c8` | Accent highlighter & sticky |
| **Marker Green** | `--launch-green` | `#b8e6a0` | Positive highlighter & sticky |
| **Marker Blue** | `--launch-blue` | `#a8d5fb` | Info highlighter & sticky |
| **Pen Blue** | `--launch-pen` | `#1f5fe0` | `Caveat 600` handwritten annotations |

### Center-Cut Sunset & Halftone Palettes (`plates.ts`)

| Plate | Stops | Gradient Range |
| :--- | :---: | :--- |
| `sky` | 6 | `#22182e → #66314c → #d45344 → #ff884b → #ffce83 → #fff3c7` |
| `water` | 6 | `#130f21 → #462239 → #9a4145 → #f56838 → #ffa660 → #fff0b1` |
| `print` | 5 | `#2c1215 → #8f201c → #f94a21 → #ff9051 → #fff2cc` |
| `mesh` | 5 | `#1b1023 → #5c1817 → #f3431d → #ff9361 → #ffeebd` |
| `dots` | 4 | `#100f10 → #171314 → #251816 → #49241b` |

### Typography, Elevation & Motion Specs

- **Fonts**:
  - Sans: `"SF Pro Display", "Inter", system-ui, -apple-system, "Helvetica Neue", sans-serif`
  - Mono: `"SF Mono", "JetBrains Mono", ui-monospace, Menlo, monospace`
  - Hand: `"Caveat", "Bradley Hand", cursive` (weight `600`)
- **Paper Lighting**:
  - Top spotlight: `radial-gradient(ellipse 70% 55% at 50% 0%, rgba(255,255,255,0.85), rgba(255,255,255,0) 70%)`
  - Bottom vignette: `radial-gradient(ellipse 90% 60% at 50% 110%, rgba(28,30,35,0.07), rgba(28,30,35,0) 70%)`
- **Shadows**:
  - WindowFrame: `0 50px 90px -40px rgba(20,24,40,0.55), 0 18px 36px -24px rgba(20,24,40,0.35), 0 0 0 1px rgba(0,0,0,0.08)` (`border-radius: 18px`)
  - StickyNote: `0 18px 30px -14px rgba(40,30,0,0.4), 0 2px 4px rgba(0,0,0,0.06)` (`rotate(-3deg)`)
  - Keycap: `0 6px 14px -8px rgba(28,30,35,0.35)` (`border-bottom: 3px → 1px`, `translateY(2px)` on press)
- **Motion**:
  - Arrive curve: `cubic-bezier(0.2, 0.8, 0.2, 1)`
  - Spring: `{ damping: 14, mass: 0.8 }`
  - Beat grid: `BEAT = 30` (30ths of a second)

---

## React Component Library

All 9 primitives are pre-compiled in [`dist/`](./dist) (`.js` + `.d.ts` + sourcemaps) and verified via Node SSR tests (`tests/launch-ds.test.mjs`).

| Component | Purpose | Key Props |
| :--- | :--- | :--- |
| `PaperCanvas` | Lit `#edeef1` desk paper wrapper with spotlight + vignette | `children`, `className` |
| `Caption` | Tight-tracked display headline (`-0.038em`) | `children`, `as` |
| `Marker` | Crooked (`-0.6deg`) left-to-right highlighter stroke | `color` (`yellow` \| `pink` \| `green` \| `blue`), `progress` (`0..1`) |
| `Keycap` | Tactile 3D keyboard key with press depth | `pressed`, `children` |
| `StickyNote` | Tilted pastel note in `Caveat 600` with warm shadow | `color`, `tilt` |
| `WindowFrame` | Elevated `#1d1f24` showcase frame with ambient shadow | `title`, `children` |
| `Pointer` | 24×24 crisp vector cursor (`#000` fill, `#fff` stroke) | `pressed`, `x`, `y` |
| `HandNote` | Pen-blue (`#1f5fe0`) handwritten callout annotation | `children`, `arrow` |
| `HalftonePlate` | Center-cut sunset gradient + optional halftone dot screen | `variant` (`sky` \| `water` \| `print` \| `mesh` \| `dots`), `halftone` |

```tsx
import "baystyle/tokens/tokens.css";
import "baystyle/styles/launch-components.css";
import {
  PaperCanvas,
  Caption,
  Marker,
  Keycap,
  StickyNote,
  WindowFrame,
  HandNote,
} from "baystyle";

export function Hero() {
  return (
    <PaperCanvas>
      <Caption>
        Your tabs, <Marker color="yellow">finally in order.</Marker>
      </Caption>
      <HandNote>drawn left to right (-0.6deg)</HandNote>
      <Keycap>⌘T</Keycap>
      <StickyNote color="pink" tilt={-3}>
        Shared tokens for web &amp; HyperFrames
      </StickyNote>
      <WindowFrame>Elevated app preview</WindowFrame>
    </PaperCanvas>
  );
}
```

---

## Quick Start

### 1. Plain HTML / CSS Landing Page
```html
<link rel="stylesheet" href="./tokens/tokens.css" />
<link rel="stylesheet" href="./styles/launch-components.css" />
```
Open [`examples/landing-page/index.html`](./examples/landing-page/index.html) or [`examples/showcase/index.html`](./examples/showcase/index.html) directly in any browser.

### 2. Tailwind CSS Preset
```js
// tailwind.config.mjs
import baystylePreset from "./tokens/tailwind.preset.mjs";

export default {
  presets: [baystylePreset],
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
};
```

### 3. HyperFrames Intro Video Pipeline
Requires **Node.js 22+** and **FFmpeg** (`brew install ffmpeg`):

```bash
# Preview the composition live in HyperFrames Studio
npm run hyperframes:preview

# Render to 1080p60 MP4
npm run hyperframes:render

# Validate composition markup
npm run hyperframes:lint
```

> **Note:** You can also regenerate all README screenshots, storyboard stills, GIF, and MP4 locally via headless Chrome + FFmpeg:
> ```bash
> node scripts/render-assets.mjs
> ```

### 4. Typecheck, Build & SSR Test
```bash
npm install
npm run typecheck
npm run build
npm test
```

---

## Repository Structure

```text
baystyle/
├── assets/
│   ├── hyperframes-intro-demo.gif     # 10s animated README preview
│   ├── hyperframes-intro-demo.mp4     # 720p H.264 sample video
│   ├── landing-page-preview.png       # Landing page render
│   ├── showcase-full.png              # Full 1440px design system showcase
│   ├── scene-1-paper.png              # Storyboard keyframe 1 (1.8s)
│   ├── scene-2-frame.png              # Storyboard keyframe 2 (5.6s)
│   └── scene-3-sunset.png             # Storyboard keyframe 3 (8.5s)
├── tokens/
│   ├── tokens.css                     # CSS custom properties
│   ├── tokens.json                    # Machine-readable tokens
│   ├── tailwind.preset.cjs            # Tailwind preset (CommonJS)
│   └── tailwind.preset.mjs            # Tailwind preset (ESM)
├── styles/
│   └── launch-components.css          # Scoped .bay-launch-root styles
├── src/                               # 9 React/TS primitives + token exports
├── dist/                              # Pre-compiled ESM + .d.ts declarations
├── tests/                             # Node SSR + token verification tests
├── scripts/
│   └── render-assets.mjs              # Headless Chrome CDP + FFmpeg renderer
└── examples/
    ├── showcase/index.html            # Interactive design system library UI
    ├── landing-page/index.html        # Ready-to-deploy landing page template
    └── hyperframes-intro/index.html   # 1920x1080 HyperFrames GSAP composition
```

---

## Credits & License

Visual tokens and launch film primitives are derived from [krishkalaria12/bay](https://github.com/krishkalaria12/bay) (`apps/videos/src/bay-1.5.4/ui.tsx` & `apps/videos/src/center-cut/plates.ts`) under the **Apache-2.0** license.
