import { defineIcon, part, silhouette, type Icon } from '../icon';

const loop =
  'M18.18 8.82a4.5 4.5 0 0 0-6.36 0L12 9l-.18-.18a4.5 4.5 0 1 0 0 6.36L12 15l.18.18a4.5 4.5 0 1 0 6.36-6.36Z';

export const infinity: Icon = /* @__PURE__ */ defineIcon({
  name: 'Infinity',
  label: 'Endless loop',
  description: 'The figure-eight loop stretches gently with a smooth spring rebound.',
  states: ['idle', 'loop'],
  preview: 'loop',
  art: (style) => part('loop', 12, 12, silhouette(style, loop)),
  motion: {
    loop: {
      duration: 520,
      tracks: {
        loop: [
          [0, {}],
          [0.24, { sx: 0.9, sy: 1.08 }],
          [0.58, { sx: 1.1, sy: 0.94 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 660, 0.72, { effectUrl: '/sounds/infinity.mp3' }]],
    },
  },
});

export default infinity;
