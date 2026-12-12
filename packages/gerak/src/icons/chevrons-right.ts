import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const chevronsRight: Icon = /* @__PURE__ */ defineIcon({
  name: 'Chevrons Right',
  label: 'Double advance',
  description: 'Both right chevrons march forward in a staggered two-step.',
  states: ['idle', 'advance'],
  preview: 'advance',
  art: (style) => {
    return (
      part('c1', 8.5, 12, silhouette(style, 'M6.5 7.5 11 12l-4.5 4.5Z')) +
      part('c2', 14.5, 12, silhouette(style, 'M12.5 7.5 17 12l-4.5 4.5Z'))
    );
  },
  motion: {
    advance: {
      duration: 500,
      tracks: {
        c1: [
          [0, {}],
          [0.22, { x: -0.8 }],
          [0.56, { x: 1.8 }],
          [1, {}],
        ],
        c2: [
          [0, {}],
          [0.28, { x: -0.8 }],
          [0.62, { x: 2.2 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 520, 0.56, { effectUrl: '/sounds/chevrons-right.mp3' }]],
    },
  },
});

export default chevronsRight;
