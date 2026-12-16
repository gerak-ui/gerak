import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const checkDouble: Icon = /* @__PURE__ */ defineIcon({
  name: 'Double Check',
  label: 'All read',
  description: 'Twin checkmarks snap crisply into alignment in sequence.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('frame', 12, 12, silhouette(style, 'M4 6h16v12H4z')) +
      part('checks', 12, 12, stroke('M6.5 12.5 9 15l4.5-5.5M11.5 14l2 1.5 4.5-5.5', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 500,
      tracks: {
        frame: [
          [0, {}],
          [0.24, { sx: 0.96 }],
          [0.6, { sx: 1.03 }],
          [1, {}],
        ],
        checks: [
          [0, {}],
          [0.22, { sx: 0.86, y: 0.8 }],
          [0.58, { sx: 1.12, y: -0.6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 640, 0.5, { effectUrl: '/sounds/check-double.mp3' }]],
    },
  },
});

export default checkDouble;
