import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const alertCircle: Icon = /* @__PURE__ */ defineIcon({
  name: 'Alert Circle',
  label: 'Notice pulse',
  description: 'The exclamation mark hops inside the cushioned alert circle.',
  states: ['idle', 'alert'],
  preview: 'alert',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z')) +
      part('bang', 12, 12, stroke('M12 8v4.5', 1.75, ink) + dot(12, 15.8, ink, style !== 'outline'))
    );
  },
  motion: {
    alert: {
      duration: 500,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.04, sy: 1.04 }],
          [1, {}],
        ],
        bang: [
          [0, {}],
          [0.24, { y: -1.4 }],
          [0.58, { y: 0.6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 480, 0.56, { effectUrl: '/sounds/alert-circle.mp3' }]],
    },
  },
});

export default alertCircle;
