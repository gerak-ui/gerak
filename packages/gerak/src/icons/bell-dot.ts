import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const bellDot: Icon = /* @__PURE__ */ defineIcon({
  name: 'Notification Dot',
  label: 'New alert',
  description: 'The notification bell rocks gently as the unread dot pops.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'bell',
        12,
        12.5,
        silhouette(style, 'M6.5 15.5h11l-1-4V9.5a4.5 4.5 0 0 0-9 0v2z') +
          stroke('M10.5 17.5a1.5 1.5 0 0 0 3 0', 1.75, ink),
      ) + part('dot', 17.5, 6, dot(17.5, 6, colorTokens.primary, style !== 'outline'))
    );
  },
  motion: {
    pop: {
      duration: 520,
      tracks: {
        bell: [
          [0, {}],
          [0.22, { rotate: -8 }],
          [0.58, { rotate: 7 }],
          [1, {}],
        ],
        dot: [
          [0, {}],
          [0.22, { sx: 0.75, sy: 0.75 }],
          [0.58, { sx: 1.25, sy: 1.25 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 700, 0.5, { effectUrl: '/sounds/bell-dot.mp3' }]],
    },
  },
});

export default bellDot;
