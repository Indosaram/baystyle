import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, '_site');
const SITE_URL = 'https://indosaram.github.io/baystyle/';

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'tokens'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'styles'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'spec'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'hyperframes-intro'), { recursive: true });

// 1. Copy baystyle tokens & component styles
for (const file of ['tokens.css', 'tokens.json', 'plates.js']) {
  fs.copyFileSync(path.join(ROOT, 'tokens', file), path.join(OUT, 'tokens', file));
}
fs.copyFileSync(
  path.join(ROOT, 'styles', 'launch-components.css'),
  path.join(OUT, 'styles', 'launch-components.css'),
);

// 2. Root sample product website (Keyline — built with baystyle tokens)
fs.copyFileSync(path.join(ROOT, 'site/index.html'), path.join(OUT, 'index.html'));

// 3. Keep the baystyle token/plate spec showcase available under /spec/
let specHtml = fs.readFileSync(path.join(ROOT, 'examples/landing-page/index.html'), 'utf8');
specHtml = specHtml
  .replaceAll('../../tokens/tokens.css', '../tokens/tokens.css')
  .replaceAll('../../tokens/plates.js', '../tokens/plates.js')
  .replaceAll('../hyperframes-intro/index.html', '../hyperframes-intro/')
  .replace(
    '<meta property="og:type" content="website" />',
    `<meta property="og:type" content="website" />\n  <link rel="canonical" href="${SITE_URL}spec/" />`,
  );
fs.writeFileSync(path.join(OUT, 'spec', 'index.html'), specHtml, 'utf8');

// 4. Keep HyperFrames intro film under /hyperframes-intro/
let filmHtml = fs.readFileSync(path.join(ROOT, 'examples/hyperframes-intro/index.html'), 'utf8');
filmHtml = filmHtml
  .replaceAll('../../tokens/tokens.css', '../tokens/tokens.css')
  .replaceAll('../../tokens/plates.js', '../tokens/plates.js')
  .replace(
    '#stage {',
    `#stage {\n      transform: scale(min(calc(100vw / 1920), calc(100vh / 1080)));\n      transform-origin: center center;`,
  );
fs.writeFileSync(path.join(OUT, 'hyperframes-intro', 'index.html'), filmHtml, 'utf8');

// 5. Disable Jekyll on GitHub Pages
fs.writeFileSync(path.join(OUT, '.nojekyll'), '', 'utf8');

console.log(`Built GitHub Pages sample website in ${OUT}`);
