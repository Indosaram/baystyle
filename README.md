# baystyle

Design system library extracted from Bay Browser's launch visuals (`krishkalaria12/bay` — `apps/videos/src/bay-1.5.4/ui.tsx` & `center-cut/plates.ts`), built to power **both**:

1. **Web Landing Pages** — CSS custom properties, Tailwind preset, scoped component CSS, and 9 compiled & SSR-verified React/TypeScript components (`dist/`)
2. **HyperFrames Intro Videos** — 1920×1080 HTML + CSS + GSAP seekable composition (`examples/hyperframes-intro/index.html`) sharing the exact same design tokens

## Structure

```text
baystyle/
├── tokens/
│   ├── tokens.css              # CSS custom properties (#edeef1 paper, 4 markers, pen blue, 5 dusk plates)
│   ├── tokens.json             # Machine-readable tokens
│   ├── tailwind.preset.cjs     # Tailwind preset (CommonJS)
│   └── tailwind.preset.mjs     # Tailwind preset (ESM)
├── styles/
│   └── launch-components.css   # Scoped .bay-launch-root component styles
├── src/                        # 9 TypeScript/React primitives + token exports
├── dist/                       # Pre-compiled ESM + .d.ts declarations
├── tests/                      # Node test runner SSR + token verification
└── examples/
    ├── landing-page/index.html       # Ready-to-deploy landing page template
    └── hyperframes-intro/index.html  # 1920x1080 HyperFrames GSAP composition
```

## Quick Start

### 1. Landing Page (HTML / Tailwind / React)
```html
<link rel="stylesheet" href="./tokens/tokens.css" />
<link rel="stylesheet" href="./styles/launch-components.css" />
```
Open `examples/landing-page/index.html`, import `tokens/tailwind.preset.mjs` in Tailwind, or import the 9 compiled React components (`PaperCanvas`, `Marker`, `Keycap`, `StickyNote`, `Caption`, `WindowFrame`, `Pointer`, `HandNote`, `HalftonePlate`) from `dist/`.

### 2. HyperFrames Intro Video (HTML → MP4)
Requires Node.js 22+ and FFmpeg:
```bash
npm run hyperframes:preview
npm run hyperframes:render
```

### 3. Build & Test
```bash
npm install
npm run typecheck
npm run build
npm test
```

## License
Apache-2.0 (derived from [krishkalaria12/bay](https://github.com/krishkalaria12/bay)).
