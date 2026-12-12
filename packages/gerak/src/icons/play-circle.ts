import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const playCircle: Icon = /* @__PURE__ */ defineIcon({
  name: 'Play Circle',
  label: 'Ring play',
  description: 'The outer ring cushions as the play triangle nudges forward.',
  states: ['idle', 'play'],
  preview: 'play',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z')) +
      part('tri', 12, 12, stroke('M10.2 8.8 15.5 12l-5.3 3.2Z', 1.75, ink))
    );
  },
  motion: {
    play: {
      duration: 480,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.04, sy: 1.04 }],
          [1, {}],
        ],
        tri: [
          [0, {}],
          [0.24, { x: -0.6 }],
          [0.58, { x: 1.4, sx: 1.12, sy: 1.12 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'crystal', 700, 0.72, { effectUrl: '/sounds/play-circle.mp3' }]],
    },
  },
});

export default playCircle;
