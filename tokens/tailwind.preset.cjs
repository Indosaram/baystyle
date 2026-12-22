module.exports = {
  theme: {
    extend: {
      colors: {
        launch: {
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
        },
      },
      fontFamily: {
        launchSans: ['"SF Pro Display"', 'system-ui', '-apple-system', '"Helvetica Neue"', 'sans-serif'],
        launchMono: ['"SF Mono"', 'ui-monospace', 'Menlo', 'monospace'],
        launchHand: ['"Caveat"', '"Bradley Hand"', 'cursive'],
      },
      boxShadow: {
        launchFrame: '0 50px 90px -40px rgba(20,24,40,0.55), 0 18px 36px -24px rgba(20,24,40,0.35), 0 0 0 1px rgba(0,0,0,0.08)',
        launchSticky: '0 18px 30px -14px rgba(40,30,0,0.4), 0 2px 4px rgba(0,0,0,0.06)',
        launchKeycap: '0 6px 14px -8px rgba(28,30,35,0.35)',
      },
      transitionTimingFunction: {
        arrive: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      },
    },
  },
};
