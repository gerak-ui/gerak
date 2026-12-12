import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const arrowUpRight: Icon = /* @__PURE__ */ defineIcon({
  name: 'Arrow Up Right',
  label: 'Diagonal launch',
  description: 'The diagonal arrow launches toward the upper-right corner.',
  states: ['idle', 'launch'],
  preview: 'launch',
  art: (style) => {
    return part('arrow', 12, 12, stroke('M7 17 17 7', 1.75) + silhouette(style, 'M9.5 7H17v7.5Z'));
  },
  motion: {
    launch: {
      duration: 480,
      tracks: {
        arrow: [
          [0, {}],
          [0.22, { x: -1.2, y: 1.2 }],
          [0.58, { x: 1.6, y: -1.6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'lift', 580, 0.56, { effectUrl: '/sounds/arrow-up-right.mp3' }]],
    },
  },
});

export default arrowUpRight;
