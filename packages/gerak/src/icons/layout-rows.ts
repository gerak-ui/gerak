import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const layoutRows: Icon = /* @__PURE__ */ defineIcon({
  name: 'Layout Rows',
  label: 'Row stack',
  description: 'Three horizontal layout bars stagger into clean alignment.',
  states: ['idle', 'stack'],
  preview: 'stack',
  art: (style) => {
    return (
      part('r1', 12, 6, silhouette(style, 'M4 4.5h16v3H4Z')) +
      part('r2', 12, 12, silhouette(style, 'M4 10.5h16v3H4Z')) +
      part('r3', 12, 18, silhouette(style, 'M4 16.5h16v3H4Z'))
    );
  },
  motion: {
    stack: {
      duration: 500,
      tracks: {
        r1: [
          [0, {}],
          [0.22, { x: -1.2 }],
          [0.58, { x: 0.6 }],
          [1, {}],
        ],
        r2: [
          [0, {}],
          [0.26, { x: 1.4 }],
          [0.62, { x: -0.6 }],
          [1, {}],
        ],
        r3: [
          [0, {}],
          [0.3, { x: -1.2 }],
          [0.66, { x: 0.5 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 460, 0.72, { effectUrl: '/sounds/layout-rows.mp3' }]],
    },
  },
});

export default layoutRows;
