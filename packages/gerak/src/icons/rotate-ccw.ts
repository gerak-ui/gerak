import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const rotateCcw: Icon = /* @__PURE__ */ defineIcon({
  name: 'Rotate Counter',
  label: 'Turn counter',
  description: 'The circular arc spins counter-clockwise with a crisp spring overshoot.',
  states: ['idle', 'spin'],
  preview: 'spin',
  art: (style) => {
    return part(
      'arc',
      12,
      12,
      stroke('M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9', 1.75) + silhouette(style, 'M4.5 4.5V9H9Z'),
    );
  },
  motion: {
    spin: {
      duration: 540,
      tracks: {
        arc: [
          [0, {}],
          [0.66, { rotate: -195 }],
          [1, { rotate: -180 }],
        ],
      },
      cues: [[0.145, 'air', 480, 0.72, { effectUrl: '/sounds/rotate-ccw.mp3' }]],
    },
  },
});

export default rotateCcw;
