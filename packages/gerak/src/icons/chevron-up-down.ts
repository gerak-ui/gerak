import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const chevronUpDown: Icon = /* @__PURE__ */ defineIcon({
  name: 'Chevron Up Down',
  label: 'Select nudge',
  description: 'Both carets nudge apart vertically like an opening select menu.',
  states: ['idle', 'nudge'],
  preview: 'nudge',
  art: (style) => {
    return (
      part('up', 12, 7.5, silhouette(style, 'M8.5 9.5 12 6l3.5 3.5Z')) +
      part('down', 12, 16.5, silhouette(style, 'M8.5 14.5 12 18l3.5-3.5Z'))
    );
  },
  motion: {
    nudge: {
      duration: 480,
      tracks: {
        up: [
          [0, {}],
          [0.24, { y: -1.6 }],
          [0.6, { y: 0.5 }],
          [1, {}],
        ],
        down: [
          [0, {}],
          [0.24, { y: 1.6 }],
          [0.6, { y: -0.5 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'switch', 540, 0.56, { effectUrl: '/sounds/chevron-up-down.mp3' }]],
    },
  },
});

export default chevronUpDown;
