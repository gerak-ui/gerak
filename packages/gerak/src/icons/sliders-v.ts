import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const slidersV: Icon = /* @__PURE__ */ defineIcon({
  name: 'Sliders Vertical',
  label: 'Fader bounce',
  description: 'Three vertical fader knobs slide smoothly along their channels.',
  states: ['idle', 'adjust'],
  preview: 'adjust',
  art: (style) => {
    return (
      part(
        'left',
        6.5,
        14,
        stroke('M6.5 4v16', 1.75) + silhouette(style, 'M6.5 12a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z'),
      ) +
      part(
        'mid',
        12,
        9,
        stroke('M12 4v16', 1.75) + silhouette(style, 'M12 7a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z'),
      ) +
      part(
        'right',
        17.5,
        15,
        stroke('M17.5 4v16', 1.75) + silhouette(style, 'M17.5 13a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z'),
      )
    );
  },
  motion: {
    adjust: {
      duration: 520,
      tracks: {
        left: [
          [0, {}],
          [0.26, { y: -2 }],
          [0.62, { y: 0.8 }],
          [1, {}],
        ],
        mid: [
          [0, {}],
          [0.28, { y: 2 }],
          [0.64, { y: -0.8 }],
          [1, {}],
        ],
        right: [
          [0, {}],
          [0.3, { y: -1.8 }],
          [0.66, { y: 0.6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'switch', 580, 0.72, { effectUrl: '/sounds/sliders-v.mp3' }]],
    },
  },
});

export default slidersV;
