import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const volume2: Icon = /* @__PURE__ */ defineIcon({
  name: 'Volume High',
  label: 'Wave boost',
  description: 'The speaker cone cushions while twin audio arcs ripple outward.',
  states: ['idle', 'boost'],
  preview: 'boost',
  art: (style) => {
    return (
      part('speaker', 8, 12, silhouette(style, 'M4 9.5h3.5L12 5.5v13l-4.5-4H4Z')) +
      part('waves', 16.5, 12, stroke('M15 9.2a4 4 0 0 1 0 5.6M17.8 6.5a7.5 7.5 0 0 1 0 11', 1.75))
    );
  },
  motion: {
    boost: {
      duration: 520,
      tracks: {
        speaker: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.04, sy: 1.04 }],
          [1, {}],
        ],
        waves: [
          [0, {}],
          [0.28, { x: 1.4, sx: 1.16, sy: 1.16 }],
          [0.64, { x: -0.4 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 660, 0.56, { effectUrl: '/sounds/volume-2.mp3' }]],
    },
  },
});

export default volume2;
