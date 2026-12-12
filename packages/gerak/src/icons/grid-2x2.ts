import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const grid2x2: Icon = /* @__PURE__ */ defineIcon({
  name: 'Grid 2x2',
  label: 'Tile spring',
  description: 'Four rounded grid tiles spring upward in quick succession.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    return (
      part('tl', 7.5, 7.5, silhouette(style, 'M4.5 4.5h6v6h-6Z')) +
      part('tr', 16.5, 7.5, silhouette(style, 'M13.5 4.5h6v6h-6Z')) +
      part('bl', 7.5, 16.5, silhouette(style, 'M4.5 13.5h6v6h-6Z')) +
      part('br', 16.5, 16.5, silhouette(style, 'M13.5 13.5h6v6h-6Z'))
    );
  },
  motion: {
    pop: {
      duration: 520,
      tracks: {
        tl: [
          [0, {}],
          [0.22, { sx: 0.85, sy: 0.85 }],
          [0.56, { sx: 1.08, sy: 1.08 }],
          [1, {}],
        ],
        tr: [
          [0, {}],
          [0.26, { sx: 0.85, sy: 0.85 }],
          [0.6, { sx: 1.08, sy: 1.08 }],
          [1, {}],
        ],
        bl: [
          [0, {}],
          [0.3, { sx: 0.85, sy: 0.85 }],
          [0.64, { sx: 1.08, sy: 1.08 }],
          [1, {}],
        ],
        br: [
          [0, {}],
          [0.34, { sx: 0.85, sy: 0.85 }],
          [0.68, { sx: 1.08, sy: 1.08 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 480, 0.56, { effectUrl: '/sounds/grid-2x2.mp3' }]],
    },
  },
});

export default grid2x2;
