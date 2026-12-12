import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const pauseCircle: Icon = /* @__PURE__ */ defineIcon({
  name: 'Pause Circle',
  label: 'Ring pause',
  description: 'Twin pause bars cushion inside the rounded media ring.',
  states: ['idle', 'pause'],
  preview: 'pause',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z')) +
      part('bars', 12, 12, stroke('M10 9.5v5M14 9.5v5', 1.75, ink))
    );
  },
  motion: {
    pause: {
      duration: 480,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        bars: [
          [0, {}],
          [0.24, { sy: 0.8 }],
          [0.58, { sy: 1.1 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'switch', 520, 0.56, { effectUrl: '/sounds/pause-circle.mp3' }]],
    },
  },
});

export default pauseCircle;
