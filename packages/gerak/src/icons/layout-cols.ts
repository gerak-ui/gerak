import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const layoutCols: Icon = /* @__PURE__ */ defineIcon({
  name: 'Layout Columns',
  label: 'Column split',
  description: 'Three vertical columns slide apart and settle into grid alignment.',
  states: ['idle', 'split'],
  preview: 'split',
  art: (style) => {
    return (
      part('c1', 6, 12, silhouette(style, 'M4.5 4h3v16h-3Z')) +
      part('c2', 12, 12, silhouette(style, 'M10.5 4h3v16h-3Z')) +
      part('c3', 18, 12, silhouette(style, 'M16.5 4h3v16h-3Z'))
    );
  },
  motion: {
    split: {
      duration: 500,
      tracks: {
        c1: [
          [0, {}],
          [0.24, { y: -1.2 }],
          [0.6, { y: 0.5 }],
          [1, {}],
        ],
        c2: [
          [0, {}],
          [0.28, { y: 1.4 }],
          [0.64, { y: -0.5 }],
          [1, {}],
        ],
        c3: [
          [0, {}],
          [0.32, { y: -1.2 }],
          [0.68, { y: 0.4 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 360, 0.56, { effectUrl: '/sounds/layout-cols.mp3' }]],
    },
  },
});

export default layoutCols;
