import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const eyeClosed: Icon = /* @__PURE__ */ defineIcon({
  name: 'Eye Closed',
  label: 'Hide view',
  description: 'The closed eyelid dips softly while its eyelashes tuck downward.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'lid',
        12,
        11.5,
        silhouette(style, 'M4 11c2.5 3.5 5 5 8 5s5.5-1.5 8-5c-2.5 1.8-5 2.5-8 2.5S6.5 12.8 4 11z'),
      ) +
      part('lashes', 12, 15.5, stroke('M7.5 14.2 6.5 16.5M12 15.2v2.3M16.5 14.2l1 2.3', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 500,
      tracks: {
        lid: [
          [0, {}],
          [0.22, { sy: 0.85, y: 0.5 }],
          [0.58, { sy: 1.08, y: -0.4 }],
          [1, {}],
        ],
        lashes: [
          [0, {}],
          [0.22, { y: 0.8 }],
          [0.58, { y: -0.5 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 460, 0.5, { effectUrl: '/sounds/eye-closed.mp3' }]],
    },
  },
});

export default eyeClosed;
