import { colorTokens, defineIcon, fill, part, silhouette, stroke, type Icon } from '../icon';

const lens =
  'M16.75 9.85c0 3.91-2.93 6.8-6.9 6.8-3.71 0-6.45-2.58-6.45-6.28 0-3.9 2.78-6.77 6.72-6.77 3.91 0 6.63 2.59 6.63 6.25Z';
const lensSolid =
  'M17.625 9.85c0 4.47-3.31 7.675-7.775 7.675-4.2 0-7.325-2.92-7.325-7.155 0-4.43 3.19-7.645 7.595-7.645 4.4 0 7.505 2.95 7.505 7.125ZM14.9 9.9c0-2.66-1.96-4.42-4.78-4.42-2.9 0-4.87 1.98-4.87 4.84 0 2.7 1.89 4.43 4.6 4.43 2.87 0 5.05-1.99 5.05-4.85Z';
const grip = 'M17.1 16.6l3.55 3.28a.78.78 0 0 1-1.05 1.15l-3.58-3.26a.79.79 0 0 1 1.08-1.17Z';

export const search: Icon = /* @__PURE__ */ defineIcon({
  name: 'Search',
  label: 'Glass sweep',
  description: 'A magnifier sweeps across a spot, catches the light and eases to a stop.',
  states: ['idle', 'scan'],
  preview: 'scan',
  art: (style) =>
    part(
      'glass',
      10.1,
      10.1,
      part(
        'grip',
        15.2,
        15.2,
        stroke('M14.95 15.15l1.8 1.7', 1.75) +
          (style === 'solid' ? fill(grip) + stroke(grip, 1.75) : silhouette(style, grip)),
      ) +
        (style === 'solid'
          ? fill(lensSolid, colorTokens.primary, 'fill-rule="evenodd"')
          : silhouette(style, lens)) +
        part(
          'glint',
          10.1,
          10.1,
          stroke('M6.85 10a3.3 3.3 0 0 1 2.4-2.6', style === 'outline' ? 1.75 : 1.5),
        ),
    ),
  motion: {
    scan: {
      duration: 445,
      tracks: {
        glass: [
          [0, {}],
          [0.1, { x: 1.2, y: 0.55, rotate: 4, sx: 0.96, sy: 0.96 }],
          [0.33, { x: -1.45, y: -0.7, rotate: -11 }],
          [0.43, { x: -1.25, y: -0.65, rotate: -6, sx: 1.06, sy: 1.06 }],
          [0.71, { x: 0.24, y: 0.1, rotate: 2 }],
          [1, {}],
        ],
        grip: [
          [0, {}],
          [0.2, { rotate: 5 }],
          [0.42, { rotate: 9, sy: 0.96 }],
          [0.65, { rotate: -4 }],
          [1, {}],
        ],
        glint: [
          [0, {}],
          [0.16, { opacity: 0.55, rotate: -12 }],
          [0.46, { rotate: 100, sx: 1.2, sy: 1.2 }],
          [0.58, { opacity: 0.35, rotate: 115 }],
          [0.72, { opacity: 0 }],
          [1, {}],
        ],
      },
      cues: [[0.147, 'wood', 237, 0.72, { effectUrl: '/sounds/search.mp3' }]],
    },
  },
});

export default search;
