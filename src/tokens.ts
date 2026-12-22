export const bayColors = {
  ink: '#100f10',
  paper: '#fff9ef',
  orange: '#f65225',
  orangeContrast: '#d13d14',
  orangeContrastHover: '#b8330f',
  white: '#ffffff',
  muted: '#aaa5a3',
  typeDark: '#360f0c',
  chassis: '#151419',
  keyTop: '#37363b',
  keyPressed: '#232227',
  keyWell: '#080809',
  dock: '#21191e',
  rowActive: '#302d2d',
  phoneDark: '#181719',
  phoneLight: '#fffcf6',
  globeLine: 'rgba(255, 149, 103, 0.5)',
} as const;

export const launchColors = {
  paper: bayColors.paper,
  ink: bayColors.ink,
  orange: bayColors.orange,
  muted: bayColors.muted,
  faint: '#8b909b',
  line: 'rgba(16, 15, 16, 0.14)',
  frame: bayColors.chassis,
  chassis: bayColors.chassis,
  rowActive: bayColors.rowActive,
  yellow: '#ffd84d',
  pink: '#ffb3c8',
  green: '#b8e6a0',
  blue: '#a8d5fb',
  pen: '#1f5fe0',
} as const;

export const bayPlates = {
  sky: ['#22182e', '#66314c', '#d45344', '#ff884b', '#ffce83', '#fff3c7'],
  water: ['#130f21', '#462239', '#9a4145', '#f56838', '#ffa660', '#fff0b1'],
  print: ['#2c1215', '#8f201c', '#f94a21', '#ff9051', '#fff2cc'],
  mesh: ['#1b1023', '#5c1817', '#f3431d', '#ff9361', '#ffeebd'],
  dots: ['#100f10', '#171314', '#251816', '#49241b'],
} as const;

export const launchPlates = bayPlates;

export const bayMotion = {
  snap: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  arrive: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  spring: { damping: 14, mass: 0.8 },
  beatFps: 30,
  filmDurationSeconds: 7,
} as const;

export const launchMotion = bayMotion;

export type MarkerColor = 'yellow' | 'pink' | 'green' | 'blue';
export type PlateVariant = keyof typeof bayPlates;
