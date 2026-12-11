import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const gem = 'M6.5 5.5h11l3 4.5-8.5 9.5L3.5 10Z';

export const diamond: Icon = /* @__PURE__ */ defineIcon({
  name: 'Diamond',
  label: 'Facet gleam',
  description: 'The faceted diamond lifts and sparkles cleanly.',
  states: ['idle', 'gleam'],
  preview: 'gleam',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return part(
      'gem',
      12,
      12,
      silhouette(style, gem) +
        part('facets', 12, 10, stroke('M3.5 10h17M8.5 5.5 12 19.5l3.5-14', 1.75, ink)),
    );
  },
  motion: {
    gleam: {
      duration: 500,
      tracks: {
        gem: [
          [0, {}],
          [0.16, { y: 0.9, sx: 1.06, sy: 0.9 }],
          [0.42, { y: -1.6, sx: 0.96, sy: 1.08, rotate: -4 }],
          [0.72, { y: 0.3, rotate: 2 }],
          [1, {}],
        ],
        facets: [
          [0, {}],
          [0.35, { opacity: 0.75 }],
          [0.65, { opacity: 1 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'crystal', 880, 0.72, { effectUrl: '/sounds/diamond.mp3' }]],
    },
  },
});

export default diamond;
