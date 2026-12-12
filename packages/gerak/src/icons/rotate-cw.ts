import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const rotateCw: Icon = /* @__PURE__ */ defineIcon({
  name: 'Rotate Clockwise',
  label: 'Turn clockwise',
  description: 'The circular arc spins clockwise with a crisp spring overshoot.',
  states: ['idle', 'spin'],
  preview: 'spin',
  art: (style) => {
    return part(
      'arc',
      12,
      12,
      stroke('M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9', 1.75) + silhouette(style, 'M19.5 4.5V9H15Z'),
    );
  },
  motion: {
    spin: {
      duration: 540,
      tracks: {
        arc: [
          [0, {}],
          [0.66, { rotate: 195 }],
          [1, { rotate: 180 }],
        ],
      },
      cues: [[0.145, 'air', 520, 0.72, { effectUrl: '/sounds/rotate-cw.mp3' }]],
    },
  },
});

export default rotateCw;
