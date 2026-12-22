import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import * as ds from '../dist/index.js';

test('tokens.json matches authentic Bay center-cut launch film palette & 5 procedural plates', () => {
  const t = JSON.parse(fs.readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));
  assert.equal(t.colors.ink, '#100f10');
  assert.equal(t.colors.paper, '#fff9ef');
  assert.equal(t.colors.orange, '#f65225');
  assert.equal(t.colors.typeDark, '#360f0c');
  assert.equal(t.colors.chassis, '#151419');
  assert.equal(t.colors.rowActive, '#302d2d');
  assert.equal(Object.keys(t.plates).length, 5);
  assert.ok(fs.existsSync(new URL('../tokens/plates.js', import.meta.url)), 'tokens/plates.js missing');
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
