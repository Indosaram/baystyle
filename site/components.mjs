// Reference entries for the 9 React primitives: live demo, props and usage.
// `options` are rendered once per combination at build time; `range` drives a CSS variable live.
const markerColors = ['yellow', 'pink', 'green', 'blue'];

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
    options: { color: markerColors },
    range: { prop: 'progress', variable: '--marker-progress', unit: '', min: 0, max: 1, step: 0.01, value: 1 },
    demo: ({ color }) =>
      h(ds.Caption, { as: 'p' }, 'Mark the ', h(ds.Marker, { color, progress: 1 }, 'one word'), ' that counts.'),
    props: [
      ['children', 'ReactNode', 'required'],
      ['color', '"yellow" | "pink" | "green" | "blue"', '"yellow"'],
      ['progress', 'number, clamped to 0-1', '1'],
    ],
    source: ({ color }) => `<Marker color="${color}" progress={1}>one word</Marker>`,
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
    options: { color: markerColors },
    range: { prop: 'tilt', variable: '--sticky-tilt', unit: 'deg', min: -8, max: 8, step: 1, value: -3 },
    demo: ({ color }) => h(ds.StickyNote, { color, tilt: -3, className: 'demo-note' }, 'Ship the small one first'),
    props: [
      ['children', 'ReactNode', 'required'],
      ['color', '"yellow" | "pink" | "green" | "blue"', '"yellow"'],
      ['tilt', 'number, degrees', '-3'],
    ],
    source: ({ color }) => `<StickyNote color="${color}" tilt={-3}>
  Ship the small one first
</StickyNote>`,
  },
  {
    name: 'HandNote',
    summary: 'A pen-blue margin note with an optional arrow. Use it to point at something, never for body text.',
    options: { arrow: [true, false] },
    demo: ({ arrow }) => h(ds.HandNote, { arrow, className: 'demo-hand' }, 'look over here'),
    props: [
      ['children', 'ReactNode', 'required'],
      ['arrow', 'boolean', 'true'],
    ],
    source: ({ arrow }) => `<HandNote${arrow ? '' : ' arrow={false}'}>look over here</HandNote>`,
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
    options: { pressed: [false, true] },
    demo: ({ pressed }) => h(ds.Pointer, { size: 96, pressed }),
    props: [
      ['pressed', 'boolean', 'false'],
      ['size', 'number, px', '30'],
      ['className', 'string', '""'],
    ],
    source: ({ pressed }) => `<Pointer size={96}${pressed ? ' pressed' : ''} />`,
  },
  {
    name: 'HalftonePlate',
    summary: 'A dusk gradient with a printed dot screen. This is the CSS version; the canvas plates are the animated one.',
    options: { variant: ['sky', 'water', 'print', 'mesh', 'dots'], halftone: [true, false] },
    demo: ({ variant, halftone }) => h(ds.HalftonePlate, { variant, halftone, className: 'demo-plate' }),
    props: [
      ['variant', '"sky" | "water" | "print" | "mesh" | "dots"', '"sky"'],
      ['halftone', 'boolean', 'true'],
      ['children', 'ReactNode', 'none'],
    ],
    source: ({ variant, halftone }) =>
      `<HalftonePlate variant="${variant}"${halftone ? '' : ' halftone={false}'} />`,
  },
];
