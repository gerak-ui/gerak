import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const infoCircle: Icon = /* @__PURE__ */ defineIcon({
  name: 'Info Circle',
  label: 'Info pop',
  description: 'The information stem and dot pop upward inside the circle.',
  states: ['idle', 'reveal'],
  preview: 'reveal',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z')) +
      part(
        'stem',
        12,
        12,
        dot(12, 8.2, ink, style !== 'outline') + stroke('M12 11.5v4.5', 1.75, ink),
      )
    );
  },
  motion: {
    reveal: {
      duration: 500,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.95, sy: 0.95 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        stem: [
          [0, {}],
          [0.24, { y: -1.2 }],
          [0.6, { y: 0.4 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 640, 0.56, { effectUrl: '/sounds/info-circle.mp3' }]],
    },
  },
});

export default infoCircle;
