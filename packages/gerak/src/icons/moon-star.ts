import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const moonStar: Icon = /* @__PURE__ */ defineIcon({
  name: 'Night Mode',
  label: 'Dark theme',
  description: 'The crescent moon rocks lightly as its companion star twinkles.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'moon',
        10.5,
        12.5,
        silhouette(style, 'M14.5 18.2a6.8 6.8 0 0 1-5.8-12A6.8 6.8 0 1 0 14.5 18.2z'),
      ) + part('star', 16.5, 7, stroke('M16.5 4.8v4.4M14.3 7h4.4', 1.75, colorTokens.primary))
    );
  },
  motion: {
    pop: {
      duration: 540,
      tracks: {
        moon: [
          [0, {}],
          [0.24, { rotate: -9 }],
          [0.6, { rotate: 7 }],
          [1, {}],
        ],
        star: [
          [0, {}],
          [0.24, { sx: 0.75, sy: 0.75, rotate: -14 }],
          [0.6, { sx: 1.2, sy: 1.2, rotate: 14 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 700, 0.5, { effectUrl: '/sounds/moon-star.mp3' }]],
    },
  },
});

export default moonStar;
