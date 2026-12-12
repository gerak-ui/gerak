import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const minusCircle: Icon = /* @__PURE__ */ defineIcon({
  name: 'Minus Circle',
  label: 'Circle remove',
  description: 'The circle cushions while the minus bar snaps across.',
  states: ['idle', 'subtract'],
  preview: 'subtract',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z')) +
      part('minus', 12, 12, stroke('M8.5 12h7', 1.75, ink))
    );
  },
  motion: {
    subtract: {
      duration: 480,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        minus: [
          [0, {}],
          [0.24, { sx: 0.7 }],
          [0.58, { sx: 1.15 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 400, 0.56, { effectUrl: '/sounds/minus-circle.mp3' }]],
    },
  },
});

export default minusCircle;
