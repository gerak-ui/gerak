import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const plusCircle: Icon = /* @__PURE__ */ defineIcon({
  name: 'Plus Circle',
  label: 'Circle add',
  description: 'The circle cushions while the plus cross pops outward.',
  states: ['idle', 'add'],
  preview: 'add',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z')) +
      part('plus', 12, 12, stroke('M12 8.5v7M8.5 12h7', 1.75, ink))
    );
  },
  motion: {
    add: {
      duration: 500,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.04, sy: 1.04 }],
          [1, {}],
        ],
        plus: [
          [0, {}],
          [0.24, { sx: 0.72, sy: 0.72, rotate: -12 }],
          [0.58, { sx: 1.18, sy: 1.18, rotate: 6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 680, 0.56, { effectUrl: '/sounds/plus-circle.mp3' }]],
    },
  },
});

export default plusCircle;
