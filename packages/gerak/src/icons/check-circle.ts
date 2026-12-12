import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const checkCircle: Icon = /* @__PURE__ */ defineIcon({
  name: 'Check Circle',
  label: 'Circle confirm',
  description: 'The circle cushions while the checkmark pops cleanly inside.',
  states: ['idle', 'confirm'],
  preview: 'confirm',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z')) +
      part('mark', 12, 12, stroke('M8.8 12.2l2.1 2.1 4.4-4.4', 1.75, ink))
    );
  },
  motion: {
    confirm: {
      duration: 500,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.04, sy: 1.04 }],
          [1, {}],
        ],
        mark: [
          [0, {}],
          [0.24, { sx: 0.72, sy: 0.72 }],
          [0.58, { sx: 1.18, sy: 1.18 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 740, 0.56, { effectUrl: '/sounds/check-circle.mp3' }]],
    },
  },
});

export default checkCircle;
