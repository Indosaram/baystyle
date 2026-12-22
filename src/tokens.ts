export const launchColors = {
  paper: '#edeef1',
  ink: '#1c1e23',
  muted: '#5c616d',
  faint: '#8b909b',
  line: '#dfe1e6',
  frame: '#1d1f24',
  yellow: '#ffd84d',
  pink: '#ffb3c8',
  green: '#b8e6a0',
  blue: '#a8d5fb',
  pen: '#1f5fe0',
} as const;

export const launchPlates = {
  sky: ['#22182e', '#66314c', '#d45344', '#ff884b', '#ffce83', '#fff3c7'],
  water: ['#130f21', '#462239', '#9a4145', '#f56838', '#ffa660', '#fff0b1'],
  print: ['#2c1215', '#8f201c', '#f94a21', '#ff9051', '#fff2cc'],
  mesh: ['#1b1023', '#5c1817', '#f3431d', '#ff9361', '#ffeebd'],
  dots: ['#100f10', '#171314', '#251816', '#49241b'],
} as const;

export const launchMotion = {
  arrive: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  spring: { damping: 14, mass: 0.8 },
  beatFps: 30,
} as const;

export type MarkerColor = 'yellow' | 'pink' | 'green' | 'blue';
export type PlateVariant = keyof typeof launchPlates;
