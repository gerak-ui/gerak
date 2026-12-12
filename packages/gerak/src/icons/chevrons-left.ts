import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const chevronsLeft: Icon = /* @__PURE__ */ defineIcon({
  name: 'Chevrons Left',
  label: 'Double back',
  description: 'Both left chevrons march backward in a staggered two-step.',
  states: ['idle', 'retreat'],
  preview: 'retreat',
  art: (style) => {
    return (
      part('c1', 15.5, 12, silhouette(style, 'M17.5 7.5 13 12l4.5 4.5Z')) +
      part('c2', 9.5, 12, silhouette(style, 'M11.5 7.5 7 12l4.5 4.5Z'))
    );
  },
  motion: {
    retreat: {
      duration: 500,
      tracks: {
        c1: [
          [0, {}],
          [0.22, { x: 0.8 }],
          [0.56, { x: -1.8 }],
          [1, {}],
        ],
        c2: [
          [0, {}],
          [0.28, { x: 0.8 }],
          [0.62, { x: -2.2 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 480, 0.56, { effectUrl: '/sounds/chevrons-left.mp3' }]],
    },
  },
});

export default chevronsLeft;
