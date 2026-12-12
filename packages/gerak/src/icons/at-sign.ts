import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const atSign: Icon = /* @__PURE__ */ defineIcon({
  name: 'At Sign',
  label: 'Mention pop',
  description: 'The @ spiral cushions and springs outward cleanly.',
  states: ['idle', 'mention'],
  preview: 'mention',
  art: (style) => {
    return (
      part('core', 12, 12, silhouette(style, 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7Z')) +
      part('orbit', 12, 12, stroke('M15.5 12v1.5a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.2 6.6', 1.75))
    );
  },
  motion: {
    mention: {
      duration: 500,
      tracks: {
        core: [
          [0, {}],
          [0.24, { sx: 0.84, sy: 0.84 }],
          [0.58, { sx: 1.14, sy: 1.14 }],
          [1, {}],
        ],
        orbit: [
          [0, {}],
          [0.24, { rotate: -10 }],
          [0.6, { rotate: 6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'crystal', 760, 0.72, { effectUrl: '/sounds/at-sign.mp3' }]],
    },
  },
});

export default atSign;
