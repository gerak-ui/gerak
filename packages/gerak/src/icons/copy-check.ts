import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const copyCheck: Icon = /* @__PURE__ */ defineIcon({
  name: 'Copied',
  label: 'Copied check',
  description: 'The front sheet pops forward as the copied checkmark settles.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('back', 9, 9, stroke('M5 14V5h9', 1.75, colorTokens.primary)) +
      part(
        'front',
        13.5,
        13.5,
        silhouette(style, 'M8 8h11v11H8z') + stroke('M10.5 13.5 12.5 15.5 16.5 11.5', 1.75, ink),
      )
    );
  },
  motion: {
    pop: {
      duration: 500,
      tracks: {
        back: [
          [0, {}],
          [0.24, { x: -0.6, y: -0.6 }],
          [1, {}],
        ],
        front: [
          [0, {}],
          [0.22, { sx: 0.94, sy: 0.94 }],
          [0.58, { sx: 1.06, sy: 1.06 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'lift', 640, 0.5, { effectUrl: '/sounds/copy-check.mp3' }]],
    },
  },
});

export default copyCheck;
