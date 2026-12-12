import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

export const compassRose: Icon = /* @__PURE__ */ defineIcon({
  name: 'Compass Rose',
  label: 'North swing',
  description: 'The compass needle swings past north before settling cleanly.',
  states: ['idle', 'orient'],
  preview: 'orient',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z')) +
      part('needle', 12, 12, stroke('M14.8 9.2 13 13l-3.8 1.8L11 11Z', 1.75, ink))
    );
  },
  motion: {
    orient: {
      duration: 540,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.95, sy: 0.95 }],
          [0.62, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        needle: [
          [0, {}],
          [0.22, { rotate: -26 }],
          [0.56, { rotate: 14 }],
          [0.8, { rotate: -5 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 740, 0.72, { effectUrl: '/sounds/compass-rose.mp3' }]],
    },
  },
});

export default compassRose;
