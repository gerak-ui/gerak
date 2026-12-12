import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

export const slidersBars: Icon = /* @__PURE__ */ defineIcon({
  name: 'Sliders Bars',
  label: 'Knob glide',
  description: 'Three horizontal slider knobs glide across their tracks and rebound.',
  states: ['idle', 'tune'],
  preview: 'tune',
  art: (style) => {
    return (
      part(
        'top',
        9,
        6.5,
        stroke('M4 6.5h16', 1.75) + silhouette(style, 'M9 4.5a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z'),
      ) +
      part(
        'mid',
        15,
        12,
        stroke('M4 12h16', 1.75) + silhouette(style, 'M15 10a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z'),
      ) +
      part(
        'bot',
        10,
        17.5,
        stroke('M4 17.5h16', 1.75) + silhouette(style, 'M10 15.5a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z'),
      )
    );
  },
  motion: {
    tune: {
      duration: 520,
      tracks: {
        top: [
          [0, {}],
          [0.26, { x: 2.2 }],
          [0.62, { x: -0.7 }],
          [1, {}],
        ],
        mid: [
          [0, {}],
          [0.28, { x: -2.2 }],
          [0.64, { x: 0.7 }],
          [1, {}],
        ],
        bot: [
          [0, {}],
          [0.3, { x: 1.8 }],
          [0.66, { x: -0.5 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'switch', 600, 0.72, { effectUrl: '/sounds/sliders-bars.mp3' }]],
    },
  },
});

export default slidersBars;
