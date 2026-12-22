import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, '_site');
const SITE_URL = 'https://indosaram.github.io/baystyle/';

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'tokens'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'styles'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'hyperframes-intro'), { recursive: true });

// 1. Copy tokens, styles, and lightweight preview assets
for (const file of ['tokens.css', 'tokens.json', 'plates.js']) {
  fs.copyFileSync(path.join(ROOT, 'tokens', file), path.join(OUT, 'tokens', file));
}
fs.copyFileSync(
  path.join(ROOT, 'styles', 'launch-components.css'),
  path.join(OUT, 'styles', 'launch-components.css'),
);
for (const asset of ['landing-page-hero.png', 'hyperframes-intro-demo.mp4']) {
  const src = path.join(ROOT, 'assets', asset);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(OUT, 'assets', asset));
  }
}

// 2. Build root index.html from examples/landing-page/index.html with site-root relative paths & OG tags
let landingHtml = fs.readFileSync(path.join(ROOT, 'examples/landing-page/index.html'), 'utf8');
landingHtml = landingHtml
  .replaceAll('../../tokens/tokens.css', './tokens/tokens.css')
  .replaceAll('../../tokens/plates.js', './tokens/plates.js')
  .replaceAll('../hyperframes-intro/index.html', './hyperframes-intro/')
  .replace(
    '<meta property="og:type" content="website" />',
    `<meta property="og:type" content="website" />\n  <meta property="og:url" content="${SITE_URL}" />\n  <meta property="og:image" content="${SITE_URL}assets/landing-page-hero.png" />\n  <link rel="canonical" href="${SITE_URL}" />`,
  );
fs.writeFileSync(path.join(OUT, 'index.html'), landingHtml, 'utf8');

// 3. Build /hyperframes-intro/index.html with responsive viewport fit & site-relative token paths
let filmHtml = fs.readFileSync(path.join(ROOT, 'examples/hyperframes-intro/index.html'), 'utf8');
filmHtml = filmHtml
  .replaceAll('../../tokens/tokens.css', '../tokens/tokens.css')
  .replaceAll('../../tokens/plates.js', '../tokens/plates.js')
  .replace(
    '#stage {',
    `#stage {\n      transform: scale(min(calc(100vw / 1920), calc(100vh / 1080)));\n      transform-origin: center center;`,
  );
fs.writeFileSync(path.join(OUT, 'hyperframes-intro', 'index.html'), filmHtml, 'utf8');

// 4. Disable Jekyll processing on GitHub Pages
fs.writeFileSync(path.join(OUT, '.nojekyll'), '', 'utf8');

console.log(`Built GitHub Pages site in ${OUT}`);
