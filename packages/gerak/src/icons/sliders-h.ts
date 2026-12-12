import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const slidersH: Icon = /* @__PURE__ */ defineIcon({
  name: 'Sliders Horizontal',
  label: 'Dual slide',
  description: 'Two horizontal slider knobs glide in opposite directions.',
  states: ['idle', 'slide'],
  preview: 'slide',
  art: (style) => {
    return (
      part(
        'top',
        9,
        8,
        stroke('M4 8h16', 1.75) + silhouette(style, 'M9 6a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z'),
      ) +
      part(
        'bot',
        15,
        16,
        stroke('M4 16h16', 1.75) + silhouette(style, 'M15 14a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z'),
      )
    );
  },
  motion: {
    slide: {
      duration: 520,
      tracks: {
        top: [
          [0, {}],
          [0.26, { x: 2.2 }],
          [0.62, { x: -0.7 }],
          [1, {}],
        ],
        bot: [
          [0, {}],
          [0.28, { x: -2.2 }],
          [0.64, { x: 0.7 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'switch', 560, 0.56, { effectUrl: '/sounds/sliders-h.mp3' }]],
    },
  },
});

export default slidersH;
