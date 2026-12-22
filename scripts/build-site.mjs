// Builds the reference site into _site/. Every token, plate and component shown
// is read from the package sources, so the site cannot drift from the library.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as ds from '../dist/index.js';
import { components } from '../site/components.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '_site');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const tokens = JSON.parse(read('tokens/tokens.json'));

// --- tokens.css -> [{ group, name, value }]
const variables = [];
let group = '';
for (const [, comment, name, value] of read('tokens/tokens.css')
  .split(':root {')[1]
  .matchAll(/\/\*\s*(.+?)\s*\*\/|(--[\w-]+):\s*([^;]+);/g)) {
  if (comment) group = comment;
  else variables.push({ group, name, value });
}
const valueOf = Object.fromEntries(variables.map((v) => [v.name, v.value]));
const resolve = (value) => value.replace(/var\((--[\w-]+)\)/g, (_, name) => resolve(valueOf[name]));

// --- colour helpers
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const { ink, paper } = tokens.colors;
const inkOn = (hex) => (contrast(hex, ink) > contrast(hex, paper) ? ink : paper);

const copyButton = (text, label = 'Copy') =>
  `<button class="copy" type="button" data-copy="${esc(text)}">${label}</button>`;
const code = (text) =>
  `<div class="code"><pre tabindex="0"><code>${esc(text)}</code></pre>${copyButton(text)}</div>`;

// --- sections
const swatch = ([name, label, role]) => {
  const value = valueOf[name];
  const fg = value.startsWith('#') ? inkOn(value) : paper;
  return `<button class="swatch" type="button" data-copy="var(${name})" style="background:${value};color:${fg}">
    <strong>${label}</strong><span>${role}</span><code>${name}</code><code>${esc(value)}</code></button>`;
};
const chip = ([name, label]) => `<li><button class="chip" type="button" data-copy="var(${name})">
    <i style="background:var(${name})"></i><strong>${label}</strong><code>${name}</code><code>${esc(valueOf[name])}</code></button></li>`;

const coreColors = [
  ['--bay-ink', 'Deep ink', 'Dark canvas, and text on paper'],
  ['--bay-paper', 'Warm cream paper', 'Light canvas, and text on ink'],
  ['--bay-orange', 'Vermilion', 'Accent, marquee surface, focus ring'],
  ['--bay-orange-contrast', 'Accessible vermilion', 'Buttons with cream text'],
  ['--bay-type-dark', 'Display dark', 'Giant type on vermilion'],
].map(swatch);
const hardware = [
  ['--bay-chassis', 'Chassis'],
  ['--bay-key-top', 'Key top'],
  ['--bay-key-pressed', 'Key pressed'],
  ['--bay-key-well', 'Key well'],
  ['--bay-dock', 'Dock'],
  ['--bay-row-active', 'Active row'],
  ['--bay-phone-dark', 'Phone, dark'],
  ['--bay-phone-light', 'Phone, light'],
].map(chip);
const markers = [
  ['--launch-yellow', 'Marker yellow'],
  ['--launch-pink', 'Marker pink'],
  ['--launch-green', 'Marker green'],
  ['--launch-blue', 'Marker blue'],
  ['--launch-pen', 'Pen blue'],
  ['--bay-muted', 'Muted ink'],
].map(chip);

const c = tokens.colors;
const pairs = [
  ['Ink on paper', c.ink, c.paper],
  ['Muted on ink', c.muted, c.ink],
  ['Vermilion on ink', c.orange, c.ink],
  ['Display dark on vermilion', c.typeDark, c.orange],
  ['Paper on accessible vermilion', c.paper, c.orangeContrast],
  ['Vermilion on paper', c.orange, c.paper],
].map(([label, fg, bg]) => {
  const ratio = contrast(fg, bg);
  const use = ratio >= 4.5 ? 'Any text size' : ratio >= 3 ? 'Large text only' : 'Not for text';
  return `<tr><td><span class="pair" style="color:${fg};background:${bg}">Aa</span></td><th scope="row">${label}</th><td class="num">${(Math.floor(ratio * 100) / 100).toFixed(2)}:1</td><td>${use}</td></tr>`;
});

const gradients = Object.entries(tokens.plates).map(
  ([name, stops]) => `<li><button class="gradient" type="button" data-copy="var(--bay-plate-${name})">
    ${renderToStaticMarkup(h(ds.HalftonePlate, { variant: name }))}
    <strong>${name}</strong><code>--bay-plate-${name}</code><span class="stops">${stops.map((s) => `<code>${s}</code>`).join(' ')}</span></button></li>`,
);

const evaluate = (value, props) => (typeof value === 'function' ? value(props) : value);
const combinations = (options) =>
  Object.entries(options).reduce(
    (sets, [prop, values]) => sets.flatMap((set) => values.map((value) => ({ ...set, [prop]: value }))),
    [{}],
  );
const componentRows = components(h, ds).map(({ name, summary, demo, surface = 'paper', options = {}, range, props, source }) => {
  const variants = combinations(options).map((set) => ({
    key: Object.values(set).join(' '),
    html: renderToStaticMarkup(evaluate(demo, set)),
    source: evaluate(source, set),
  }));
  const choices = Object.entries(options).map(
    ([prop, values]) => `<fieldset class="choice"><legend>${prop}</legend>${values
      .map((value, i) => `<label><input type="radio" name="${name}-${prop}" value="${value}"${i ? '' : ' checked'}><span>${value}</span></label>`)
      .join('')}</fieldset>`,
  );
  const slider = range
    ? `<label class="range">${range.prop} <input type="range" min="${range.min}" max="${range.max}" step="${range.step}" value="${range.value}" data-prop="${range.prop}" data-variable="${range.variable}" data-unit="${range.unit}"><output>${range.value}</output></label>`
    : '';
  const controls = choices.length
    ? `<form class="controls" aria-label="${name} options">${choices.join('')}${slider}</form>
      <script type="application/json">${JSON.stringify(variants).replace(/</g, '\\u003c')}</script>`
    : '';
  return `<article class="component" id="${name.toLowerCase()}">
    <div class="demo demo--${surface}"><div class="stage">${variants[0].html}</div>${controls}</div>
    <div class="component-doc">
      <h3>${name}</h3>
      <p>${summary}</p>
      <table class="props"><thead><tr><th scope="col">Prop</th><th scope="col">Type</th><th scope="col">Default</th></tr></thead>
      <tbody>${props.map(([p, type, def]) => `<tr><th scope="row"><code>${p}</code></th><td><code>${esc(type)}</code></td><td><code>${esc(def)}</code></td></tr>`).join('')}</tbody></table>
      ${code(variants[0].source)}
    </div>
  </article>`;
});

const shadows = [
  ['--bay-shadow-frame', 'Frame', 'App windows and large previews'],
  ['--bay-shadow-sticky', 'Sticky', 'Notes lying on paper'],
  ['--bay-shadow-keycap', 'Keycap', 'Small raised controls'],
].map(
  ([name, label, role]) =>
    `<li><button class="shadow" type="button" data-copy="var(${name})" style="box-shadow:var(${name})"><strong>${label}</strong><span>${role}</span><code>${name}</code></button></li>`,
);

const isPaint = (value) => /^(#|rgba?\(|linear-gradient|radial-gradient)/.test(value);
const variableRows = variables.map(({ group: g, name, value }) => {
  const resolved = resolve(value);
  const paint = isPaint(resolved) ? `<i class="dot" style="background:${esc(resolved)}"></i>` : '';
  return `<tr data-search="${esc(`${name} ${value} ${g}`.toLowerCase())}"><td>${paint}</td><th scope="row"><button type="button" data-copy="var(${name})">${name}</button></th><td><code>${esc(value)}</code></td></tr>`;
});

const install = {
  css: `npm install github:Indosaram/baystyle

/* app.css */
@import "baystyle/tokens.css";
@import "baystyle/components.css";

.cta {
  background: var(--bay-orange-contrast);
  color: var(--bay-paper);
}`,
  react: `npm install github:Indosaram/baystyle

import "baystyle/tokens.css";
import "baystyle/components.css";
import { Caption, Marker, PaperCanvas } from "baystyle";

export const Intro = () => (
  <PaperCanvas>
    <Caption>Set in <Marker color="yellow">ink</Marker>.</Caption>
  </PaperCanvas>
);`,
  tailwind: `npm install github:Indosaram/baystyle

// tailwind.config.js
import baystyle from "baystyle/tailwind.preset";

export default {
  presets: [baystyle],
  content: ["./src/**/*.{html,tsx}"],
};

// <h1 class="bg-bay-ink text-bay-paper font-baySans">`,
  plates: `npm install github:Indosaram/baystyle

import "baystyle/plates"; // registers window.BaystylePlates

const canvas = document.querySelector("canvas");
canvas.width = 960;
canvas.height = 540;

// dusk | coast | surf | raster | signature
BaystylePlates.drawPlate(canvas, "coast", 0.12);`,
};
const installLabels = { css: 'CSS', react: 'React', tailwind: 'Tailwind', plates: 'Canvas plates' };
const installTabs = Object.keys(install)
  .map(
    (key, i) =>
      `<button role="tab" type="button" id="tab-${key}" aria-controls="panel-${key}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${installLabels[key]}</button>`,
  )
  .join('');
const installPanels = Object.entries(install)
  .map(
    ([key, text], i) =>
      `<div role="tabpanel" id="panel-${key}" aria-labelledby="tab-${key}"${i ? ' hidden' : ''}>${code(text)}</div>`,
  )
  .join('');

const slots = {
  version: tokens.version,
  installTabs,
  installPanels,
  coreColors: coreColors.join(''),
  hardware: hardware.join(''),
  markers: markers.join(''),
  pairs: pairs.join(''),
  gradients: gradients.join(''),
  components: componentRows.join(''),
  shadows: shadows.join(''),
  variables: variableRows.join(''),
  variableCount: variables.length,
};
const html = read('site/index.html').replace(/\{\{(\w+)\}\}/g, (_, key) => {
  if (!(key in slots)) throw new Error(`site/index.html uses unknown slot {{${key}}}`);
  return slots[key];
});

fs.rmSync(OUT, { recursive: true, force: true });
for (const dir of ['tokens', 'styles', 'assets']) fs.mkdirSync(path.join(OUT, dir), { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), html);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'plate-worker.js'), `${read('tokens/plates.js')}\n${read('site/plate-worker.js')}`);
for (const [from, to = from] of [
  ['site/site.css', 'site.css'],
  ['site/site.js', 'site.js'],
  ['tokens/tokens.css'],
  ['tokens/tokens.json'],
  ['tokens/plates.js'],
  ['styles/launch-components.css'],
  ['assets/hyperframes-intro-demo.mp4'],
  ['assets/scene-2-surf.png'],
  ['assets/landing-page-hero.png'],
]) {
  fs.copyFileSync(path.join(ROOT, from), path.join(OUT, to));
}
console.log(`Built the reference site in ${OUT}`);
