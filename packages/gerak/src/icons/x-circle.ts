import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const xCircle: Icon = /* @__PURE__ */ defineIcon({
  name: 'X Circle',
  label: 'Circle dismiss',
  description: 'The circle recoils as the cross snaps tightly inside.',
  states: ['idle', 'dismiss'],
  preview: 'dismiss',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z')) +
      part('cross', 12, 12, stroke('M9.5 9.5l5 5M14.5 9.5l-5 5', 1.75, ink))
    );
  },
  motion: {
    dismiss: {
      duration: 480,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        cross: [
          [0, {}],
          [0.24, { sx: 0.72, sy: 0.72, rotate: -14 }],
          [0.58, { sx: 1.14, sy: 1.14, rotate: 6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 380, 0.56, { effectUrl: '/sounds/x-circle.mp3' }]],
    },
  },
});

export default xCircle;
