import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const compass2: Icon = /* @__PURE__ */ defineIcon({
  name: 'Compass Dial',
  label: 'Orient north',
  description: 'The compass needle pivots briskly inside the outer dial ring.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17z')) +
      part('needle', 12, 12, stroke('M15.5 8.5 13 13 8.5 15.5 11 11z', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 520,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.95, sy: 0.95 }],
          [0.6, { sx: 1.04, sy: 1.04 }],
          [1, {}],
        ],
        needle: [
          [0, {}],
          [0.22, { rotate: -22 }],
          [0.58, { rotate: 14 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 580, 0.5, { effectUrl: '/sounds/compass-2.mp3' }]],
    },
  },
});

export default compass2;
