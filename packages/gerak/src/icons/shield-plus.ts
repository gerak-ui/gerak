import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const shieldPlus: Icon = /* @__PURE__ */ defineIcon({
  name: 'Shield Add',
  label: 'Add guard',
  description: 'The shield firms upward as the protection plus snaps in.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'shield',
        12,
        12,
        silhouette(style, 'M12 4 5.5 6.8v4.8c0 4.2 2.8 7.4 6.5 8.4 3.7-1 6.5-4.2 6.5-8.4V6.8z'),
      ) + part('plus', 12, 11.5, stroke('M12 9v5M9.5 11.5h5', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 500,
      tracks: {
        shield: [
          [0, {}],
          [0.22, { sy: 0.94, y: 0.5 }],
          [0.58, { sy: 1.04 }],
          [1, {}],
        ],
        plus: [
          [0, {}],
          [0.22, { sx: 0.8, sy: 0.8 }],
          [0.58, { sx: 1.2, sy: 1.2 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 480, 0.5, { effectUrl: '/sounds/shield-plus.mp3' }]],
    },
  },
});

export default shieldPlus;
