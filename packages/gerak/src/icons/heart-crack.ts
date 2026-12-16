import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const heartCrack: Icon = /* @__PURE__ */ defineIcon({
  name: 'Heartbreak',
  label: 'Unheart',
  description: 'The heart dips slightly as the hairline crack snaps down the center.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'heart',
        12,
        12.5,
        silhouette(
          style,
          'M12 19s-7-4.4-7-9.2A4 4 0 0 1 12 7a4 4 0 0 1 7 2.8C19 14.6 12 19 12 19z',
        ),
      ) + part('crack', 12, 12, stroke('M12 7l-1.2 3.5 2.4 2L11.5 16', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 500,
      tracks: {
        heart: [
          [0, {}],
          [0.22, { sx: 0.94, sy: 0.94 }],
          [0.58, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        crack: [
          [0, {}],
          [0.22, { sy: 0.8 }],
          [0.58, { sy: 1.15 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 500, 0.5, { effectUrl: '/sounds/heart-crack.mp3' }]],
    },
  },
});

export default heartCrack;
