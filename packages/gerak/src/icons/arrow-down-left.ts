import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const arrowDownLeft: Icon = /* @__PURE__ */ defineIcon({
  name: 'Arrow Down Left',
  label: 'Diagonal land',
  description: 'The diagonal arrow lands cleanly toward the lower-left corner.',
  states: ['idle', 'land'],
  preview: 'land',
  art: (style) => {
    return part('arrow', 12, 12, stroke('M17 7 7 17', 1.75) + silhouette(style, 'M7 9.5V17h7.5Z'));
  },
  motion: {
    land: {
      duration: 480,
      tracks: {
        arrow: [
          [0, {}],
          [0.22, { x: 1.2, y: -1.2 }],
          [0.58, { x: -1.6, y: 1.6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 440, 0.56, { effectUrl: '/sounds/arrow-down-left.mp3' }]],
    },
  },
});

export default arrowDownLeft;
