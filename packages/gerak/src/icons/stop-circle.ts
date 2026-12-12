import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const stopCircle: Icon = /* @__PURE__ */ defineIcon({
  name: 'Stop Circle',
  label: 'Ring stop',
  description: 'The stop block compresses inside the rounded media ring.',
  states: ['idle', 'stop'],
  preview: 'stop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z')) +
      part('box', 12, 12, stroke('M9.5 9.5h5v5h-5Z', 1.75, ink))
    );
  },
  motion: {
    stop: {
      duration: 480,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        box: [
          [0, {}],
          [0.24, { sx: 0.82, sy: 0.82 }],
          [0.58, { sx: 1.08, sy: 1.08 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 360, 0.56, { effectUrl: '/sounds/stop-circle.mp3' }]],
    },
  },
});

export default stopCircle;
