import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const fileMinus: Icon = /* @__PURE__ */ defineIcon({
  name: 'File Minus',
  label: 'Remove page',
  description: 'The document page cushions as the minus bar snaps inside.',
  states: ['idle', 'remove'],
  preview: 'remove',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return part(
      'page',
      12,
      12,
      silhouette(style, 'M6 4h8l4 4v11a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19Z') +
        stroke('M14 4v4h4', 1.75, ink) +
        part('minus', 12, 13.5, stroke('M9.5 13.5h5', 1.75, ink)),
    );
  },
  motion: {
    remove: {
      duration: 480,
      tracks: {
        page: [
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
      cues: [[0.145, 'paper', 420, 0.72, { effectUrl: '/sounds/file-minus.mp3' }]],
    },
  },
});

export default fileMinus;
