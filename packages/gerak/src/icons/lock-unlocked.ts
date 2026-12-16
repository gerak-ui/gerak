import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const lockUnlocked: Icon = /* @__PURE__ */ defineIcon({
  name: 'Unlock',
  label: 'Open lock',
  description: 'The unlocked padlock shackle pops upward with a light bounce.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'body',
        12,
        15,
        silhouette(style, 'M5.5 11h13v8.5h-13z') + dot(12, 15.2, ink, style !== 'outline'),
      ) + part('shackle', 12, 7.5, stroke('M8.5 11V8a3.5 3.5 0 0 1 6.7-1.4', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 520,
      tracks: {
        body: [
          [0, {}],
          [0.22, { y: 0.7, sy: 0.94 }],
          [0.58, { y: -0.5, sy: 1.04 }],
          [1, {}],
        ],
        shackle: [
          [0, {}],
          [0.22, { y: 0.4 }],
          [0.56, { y: -1.8, rotate: 8 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'switch', 620, 0.5, { effectUrl: '/sounds/lock-unlocked.mp3' }]],
    },
  },
});

export default lockUnlocked;
