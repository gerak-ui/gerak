import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

export const power: Icon = /* @__PURE__ */ defineIcon({
  name: 'Power',
  label: 'Standby press',
  description: 'The power stem presses down into the ring before springing awake.',
  states: ['idle', 'press'],
  preview: 'press',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 13, silhouette(style, 'M7.5 7.2a7 7 0 1 0 9 0')) +
      part('stem', 12, 7.5, stroke('M12 4v7.5', 1.75, ink))
    );
  },
  motion: {
    press: {
      duration: 500,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.58, { sx: 1.06, sy: 1.06 }],
          [1, {}],
        ],
        stem: [
          [0, {}],
          [0.24, { y: 1.4 }],
          [0.58, { y: -0.8 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'switch', 520, 0.72, { effectUrl: '/sounds/power.mp3' }]],
    },
  },
});

export default power;
