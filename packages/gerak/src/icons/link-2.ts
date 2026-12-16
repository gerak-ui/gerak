import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const link2: Icon = /* @__PURE__ */ defineIcon({
  name: 'Link Chain',
  label: 'Join link',
  description: 'Both horizontal chain links slide inward and lock onto the center bar.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'links',
        12,
        12,
        stroke('M9 8H7a4 4 0 0 0 0 8h2M15 8h2a4 4 0 0 1 0 8h-2', 1.75, colorTokens.primary),
      ) + part('bar', 12, 12, silhouette(style, 'M8 10.5h8v3H8z') + stroke('M8.5 12h7', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 500,
      tracks: {
        links: [
          [0, {}],
          [0.22, { sx: 1.08 }],
          [0.58, { sx: 0.93 }],
          [1, {}],
        ],
        bar: [
          [0, {}],
          [0.22, { sx: 0.85 }],
          [0.58, { sx: 1.12 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'switch', 620, 0.5, { effectUrl: '/sounds/link-2.mp3' }]],
    },
  },
});

export default link2;
