import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const sparkles2: Icon = /* @__PURE__ */ defineIcon({
  name: 'Magic Spark',
  label: 'Enhance glow',
  description: 'Both four-point stars flare outward in a playful twinkle.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    return (
      part(
        'main',
        10.5,
        13,
        silhouette(style, 'M10.5 6 12.2 11.3 17.5 13l-5.3 1.7-1.7 5.3-1.7-5.3L3.5 13l5.3-1.7z'),
      ) + part('mini', 17.5, 6.5, stroke('M17.5 4.2v4.6M15.2 6.5h4.6', 1.75, colorTokens.primary))
    );
  },
  motion: {
    pop: {
      duration: 520,
      tracks: {
        main: [
          [0, {}],
          [0.22, { sx: 0.85, sy: 0.85, rotate: -10 }],
          [0.58, { sx: 1.15, sy: 1.15, rotate: 10 }],
          [1, {}],
        ],
        mini: [
          [0, {}],
          [0.22, { sx: 0.75, sy: 0.75 }],
          [0.58, { sx: 1.28, sy: 1.28 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 740, 0.5, { effectUrl: '/sounds/sparkles-2.mp3' }]],
    },
  },
});

export default sparkles2;
