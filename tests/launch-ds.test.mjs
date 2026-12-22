import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import * as ds from '../dist/index.js';
import tailwindPresetEsm from '../tokens/tailwind.preset.mjs';

const require = createRequire(import.meta.url);
const tailwindPresetCjs = require('../tokens/tailwind.preset.cjs');

test('tokens.json matches authentic Bay center-cut launch film palette & 5 procedural plates', () => {
  const t = JSON.parse(fs.readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));
  assert.equal(t.colors.ink, '#100f10');
  assert.equal(t.colors.paper, '#fff9ef');
  assert.equal(t.colors.orange, '#f65225');
  assert.equal(t.colors.orangeContrast, '#d13d14');
  assert.equal(t.colors.typeDark, '#360f0c');
  assert.equal(t.colors.chassis, '#151419');
  assert.equal(t.colors.rowActive, '#302d2d');
  assert.equal(Object.keys(t.plates).length, 5);
  assert.ok(fs.existsSync(new URL('../tokens/plates.js', import.meta.url)), 'tokens/plates.js missing');
});

test('all CSS variables referenced in styles/launch-components.css are defined in tokens/tokens.css', () => {
  const tokensCss = fs.readFileSync(new URL('../tokens/tokens.css', import.meta.url), 'utf8');
  const compCss = fs.readFileSync(new URL('../styles/launch-components.css', import.meta.url), 'utf8');
  const defined = new Set([...tokensCss.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]));
  const used = new Set([...compCss.matchAll(/var\((--[a-zA-Z0-9_-]+)/g)].map((m) => m[1]));
  const componentScoped = new Set(['--marker-color', '--marker-progress', '--sticky-color', '--sticky-tilt']);
  const missing = [...used].filter((v) => !defined.has(v) && !componentScoped.has(v));
  assert.deepEqual(missing, [], `Undefined CSS custom properties: ${missing.join(', ')}`);
});

test('compiled src/tokens.ts, Tailwind presets, and package.json stay synced with v2 tokens.json', () => {
  const t = JSON.parse(fs.readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

  assert.equal(pkg.version, t.version);
  assert.equal(pkg.exports['./plates'], './tokens/plates.js');

  assert.equal(ds.bayColors.ink, t.colors.ink);
  assert.equal(ds.bayColors.paper, t.colors.paper);
  assert.equal(ds.bayColors.orange, t.colors.orange);
  assert.equal(ds.bayColors.chassis, t.colors.chassis);
  assert.equal(ds.launchColors.paper, t.colors.paper);
  assert.equal(ds.launchColors.ink, t.colors.ink);

  for (const preset of [tailwindPresetEsm, tailwindPresetCjs]) {
    assert.equal(preset.theme.extend.colors.bay.ink, t.colors.ink);
    assert.equal(preset.theme.extend.colors.bay.paper, t.colors.paper);
    assert.equal(preset.theme.extend.colors.bay.orange, t.colors.orange);
    assert.equal(preset.theme.extend.colors.bay.chassis, t.colors.chassis);
    assert.equal(preset.theme.extend.colors.launch.paper, t.colors.paper);
  }
});

test('landing-page example enforces semantic landmarks, focus-visible, SEO meta, and deferred canvas rendering', () => {
  const html = fs.readFileSync(new URL('../examples/landing-page/index.html', import.meta.url), 'utf8');
  assert.ok(html.includes('<main id="main-content">'), 'missing <main> landmark');
  assert.ok(html.includes('name="description"'), 'missing meta description');
  assert.ok(html.includes(':focus-visible'), 'missing :focus-visible styling');
  assert.ok(html.includes('aria-pressed="true"'), 'missing aria-pressed state on active command row');
  assert.ok(html.includes('IntersectionObserver'), 'missing deferred canvas observer');
});

test('all 9 compiled launch components SSR-render cleanly from dist/index.js', () => {
  const items = [
    ['PaperCanvas', React.createElement(ds.PaperCanvas, null, 'Desk')],
    ['Marker', React.createElement(ds.Marker, { color: 'yellow', progress: 1 }, 'finally in order')],
    ['Keycap', React.createElement(ds.Keycap, { pressed: true }, '⌘T')],
    ['StickyNote', React.createElement(ds.StickyNote, { color: 'pink', tilt: -3 }, 'Shipped!')],
    ['Caption', React.createElement(ds.Caption, null, 'Your tabs, tidy.')],
    ['WindowFrame', React.createElement(ds.WindowFrame, null, 'Frame')],
    ['Pointer', React.createElement(ds.Pointer, { pressed: true })],
    ['HandNote', React.createElement(ds.HandNote, null, 'look here')],
    ['HalftonePlate', React.createElement(ds.HalftonePlate, { variant: 'sky', halftone: true })],
  ];
  for (const [name, el] of items) {
    const html = ReactDOMServer.renderToStaticMarkup(el);
    assert.ok(html.length > 15, `${name} rendered empty`);
  }
});
