import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const skipPrev: Icon = /* @__PURE__ */ defineIcon({
  name: 'Skip Previous',
  label: 'Back step',
  description: 'The previous triangle kicks leftward against the start bar.',
  states: ['idle', 'previous'],
  preview: 'previous',
  art: (style) => {
    return (
      part('bar', 5.5, 12, stroke('M5.5 6.5v11', 1.75)) +
      part('tri', 14, 12, silhouette(style, 'M18.5 6.5 9.5 12l9 5.5Z'))
    );
  },
  motion: {
    previous: {
      duration: 480,
      tracks: {
        bar: [
          [0, {}],
          [0.24, { x: -0.9 }],
          [0.6, { x: 0.3 }],
          [1, {}],
        ],
        tri: [
          [0, {}],
          [0.24, { x: -2 }],
          [0.58, { x: 0.8 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 460, 0.56, { effectUrl: '/sounds/skip-prev.mp3' }]],
    },
  },
});

export default skipPrev;
