import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const body =
  'M4 8.5A1.5 1.5 0 0 1 5.5 7h13A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5Z';

export const briefcase: Icon = /* @__PURE__ */ defineIcon({
  name: 'Briefcase',
  label: 'Case latch',
  description: 'The briefcase settles while the top handle and clasp pop.',
  states: ['idle', 'latch'],
  preview: 'latch',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'handle',
        12,
        5.5,
        stroke('M9 7V5.2A1.2 1.2 0 0 1 10.2 4h3.6A1.2 1.2 0 0 1 15 5.2V7', 1.75),
      ) +
      part(
        'body',
        12,
        13,
        silhouette(style, body) +
          part('clasp', 12, 12.5, stroke('M4 12h16M11 12v1.8h2V12', 1.75, ink)),
      )
    );
  },
  motion: {
    latch: {
      duration: 500,
      tracks: {
        handle: [
          [0, {}],
          [0.24, { y: -1.1 }],
          [0.62, { y: 0.4 }],
          [1, {}],
        ],
        body: [
          [0, {}],
          [0.24, { y: 1.1, sx: 1.05, sy: 0.92 }],
          [0.58, { y: -0.6, sx: 0.98, sy: 1.04 }],
          [1, {}],
        ],
        clasp: [
          [0, {}],
          [0.3, { sy: 0.85 }],
          [0.65, { sy: 1.15 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 420, 0.72, { effectUrl: '/sounds/briefcase.mp3' }]],
    },
  },
});

export default briefcase;
