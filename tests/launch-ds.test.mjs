import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import * as ds from '../dist/index.js';

test('tokens.json matches official Bay X launch palette', () => {
  const t = JSON.parse(fs.readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));
  assert.equal(t.color.paper.$value, '#edeef1');
  assert.equal(t.color.ink.$value, '#1c1e23');
  assert.equal(t.color.marker.yellow.$value, '#ffd84d');
  assert.equal(t.color.pen.$value, '#1f5fe0');
  assert.equal(Object.keys(t.color.plates).length, 5);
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
