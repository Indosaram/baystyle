// Reference entries for the 9 React primitives: live demo, props and usage.
export const components = (h, ds) => [
  {
    name: 'PaperCanvas',
    summary: 'The lit cream surface everything else sits on. It clips its children and isolates their stacking.',
    demo: h(ds.PaperCanvas, { className: 'demo-canvas' }, h(ds.Caption, { as: 'p' }, 'Paper, lit from above.')),
    surface: 'ink',
    props: [['children', 'ReactNode', 'required']],
    source: `<PaperCanvas>
  <Caption as="p">Paper, lit from above.</Caption>
</PaperCanvas>`,
  },
  {
    name: 'Caption',
    summary: 'Tight, heavy sans headline. Pick the tag that fits the document outline; the look stays the same.',
    demo: h(ds.Caption, { as: 'p' }, 'Say it once, large.'),
    props: [
      ['children', 'ReactNode', 'required'],
      ['as', '"h1" | "h2" | "h3" | "p"', '"h2"'],
    ],
    source: `<Caption as="h1">Say it once, large.</Caption>`,
  },
  {
    name: 'Marker',
    summary: 'A highlighter stroke behind inline text, tilted 0.6 degrees. Animate progress from 0 to 1 to draw it.',
    demo: h(
      ds.Caption,
      { as: 'p' },
      'Mark the ',
      h(ds.Marker, { color: 'yellow', progress: 1 }, 'one word'),
      ' that counts.',
    ),
    control:
      '<label class="range">progress <input type="range" min="0" max="1" step="0.01" value="1" data-marker-progress><output>1.00</output></label>',
    props: [
      ['children', 'ReactNode', 'required'],
      ['color', '"yellow" | "pink" | "green" | "blue"', '"yellow"'],
      ['progress', 'number, clamped to 0-1', '1'],
    ],
    source: `<Marker color="yellow" progress={1}>one word</Marker>`,
  },
  {
    name: 'Keycap',
    summary: 'A real button that travels 2px when pressed. It scales with the surrounding font size.',
    demo: h(
      'div',
      { className: 'demo-keys' },
      h(ds.Keycap, { 'aria-label': 'Command' }, '⌘'),
      h(ds.Keycap, { 'aria-label': 'Shift' }, '⇧'),
      h(ds.Keycap, { pressed: true }, 'K'),
    ),
    props: [
      ['children', 'ReactNode', 'required'],
      ['pressed', 'boolean', 'false'],
      ['type', 'button type', '"button"'],
    ],
    source: `<Keycap pressed={open} onClick={toggle}>K</Keycap>`,
  },
  {
    name: 'StickyNote',
    summary: 'A handwritten note that straightens on hover. Alternate the tilt when several sit together.',
    demo: h(
      'div',
      { className: 'demo-notes' },
      h(ds.StickyNote, { color: 'yellow', tilt: -3 }, 'Ship the small one first'),
      h(ds.StickyNote, { color: 'blue', tilt: 2 }, 'Then write it down'),
    ),
    props: [
      ['children', 'ReactNode', 'required'],
      ['color', '"yellow" | "pink" | "green" | "blue"', '"yellow"'],
      ['tilt', 'number, degrees', '-3'],
    ],
    source: `<StickyNote color="blue" tilt={2}>
  Then write it down
</StickyNote>`,
  },
  {
    name: 'HandNote',
    summary: 'A pen-blue margin note with an optional arrow. Use it to point at something, never for body text.',
    demo: h(ds.HandNote, { className: 'demo-hand' }, 'look over here'),
    props: [
      ['children', 'ReactNode', 'required'],
      ['arrow', 'boolean', 'true'],
    ],
    source: `<HandNote>look over here</HandNote>`,
  },
  {
    name: 'WindowFrame',
    summary: 'A dark chassis with an 18px radius and the frame shadow. Mark the active row with a tonal wash, not a border.',
    demo: h(
      ds.WindowFrame,
      { className: 'demo-window' },
      h('p', null, 'Open file'),
      h('p', { className: 'is-active' }, 'Search tokens'),
      h('p', null, 'Toggle theme'),
    ),
    props: [['children', 'ReactNode', 'required']],
    source: `<WindowFrame>
  <CommandList />
</WindowFrame>`,
  },
  {
    name: 'Pointer',
    summary: 'A drawn cursor for product films and demos. It shrinks to 88% while pressed and is hidden from assistive tech.',
    demo: h(
      'div',
      { className: 'demo-pointers' },
      h('figure', null, h(ds.Pointer, { size: 72 }), h('figcaption', null, 'default')),
      h('figure', null, h(ds.Pointer, { size: 72, pressed: true }), h('figcaption', null, 'pressed')),
    ),
    props: [
      ['pressed', 'boolean', 'false'],
      ['size', 'number, px', '30'],
      ['className', 'string', '""'],
    ],
    source: `<Pointer size={72} pressed />`,
  },
  {
    name: 'HalftonePlate',
    summary: 'A dusk gradient with a printed dot screen. This is the CSS version; the canvas plates are the animated one.',
    demo: h(ds.HalftonePlate, { variant: 'print', className: 'demo-plate' }),
    props: [
      ['variant', '"sky" | "water" | "print" | "mesh" | "dots"', '"sky"'],
      ['halftone', 'boolean', 'true'],
      ['children', 'ReactNode', 'none'],
    ],
    source: `<HalftonePlate variant="print" />`,
  },
];
