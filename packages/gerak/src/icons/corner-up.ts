import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const cornerUp: Icon = /* @__PURE__ */ defineIcon({
  name: 'Corner Up',
  label: 'Return hop',
  description: 'The curved return arrow hops upward into the corner.',
  states: ['idle', 'hop'],
  preview: 'hop',
  art: (style) => {
    return (
      part('stem', 14, 14, stroke('M19 19v-5a4 4 0 0 0-4-4H6', 1.75)) +
      part('head', 8, 10, silhouette(style, 'M9.5 6.5 5.5 10l4 3.5Z'))
    );
  },
  motion: {
    hop: {
      duration: 480,
      tracks: {
        stem: [
          [0, {}],
          [0.24, { sy: 0.94 }],
          [0.6, { sy: 1.04 }],
          [1, {}],
        ],
        head: [
          [0, {}],
          [0.22, { x: 1.2 }],
          [0.56, { x: -1.6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'lift', 600, 0.72, { effectUrl: '/sounds/corner-up.mp3' }]],
    },
  },
});

export default cornerUp;
