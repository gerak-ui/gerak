import { defineIcon, part, silhouette, type Icon } from '../icon';

const tile = (x: number, y: number) =>
  `M${x + 1.6} ${y}h3.3a1.6 1.6 0 0 1 1.6 1.6v3.3a1.6 1.6 0 0 1-1.6 1.6h-3.3a1.6 1.6 0 0 1-1.6-1.6v-3.3a1.6 1.6 0 0 1 1.6-1.6Z`;

export const layoutGrid: Icon = /* @__PURE__ */ defineIcon({
  name: 'Layout Grid',
  label: 'Tile snap',
  description: 'Four rounded tiles gather toward the center and snap out in a diagonal wave.',
  states: ['idle', 'arrange'],
  preview: 'arrange',
  art: (style) =>
    part('tl', 7.5, 7.5, silhouette(style, tile(4.25, 4.25))) +
    part('tr', 16.5, 7.5, silhouette(style, tile(13.25, 4.25))) +
    part('bl', 7.5, 16.5, silhouette(style, tile(4.25, 13.25))) +
    part('br', 16.5, 16.5, silhouette(style, tile(13.25, 13.25))),
  motion: {
    arrange: {
      duration: 470,
      tracks: {
        tl: [
          [0, {}],
          [0.13, { x: 1.05, y: 1.05, sx: 0.91, sy: 0.91 }],
          [0.34, { x: -0.85, y: -0.85, sx: 1.07, sy: 1.07, rotate: -4 }],
          [0.62, { x: 0.15, y: 0.15, sx: 0.98, sy: 0.98 }],
          [1, {}],
        ],
        tr: [
          [0, {}],
          [0.15, { x: -1.05, y: 1.05, sx: 0.91, sy: 0.91 }],
          [0.42, { x: 0.85, y: -0.85, sx: 1.07, sy: 1.07, rotate: 4 }],
          [0.68, { x: -0.15, y: 0.15, sx: 0.98, sy: 0.98 }],
          [1, {}],
        ],
        bl: [
          [0, {}],
          [0.15, { x: 1.05, y: -1.05, sx: 0.91, sy: 0.91 }],
          [0.42, { x: -0.85, y: 0.85, sx: 1.07, sy: 1.07, rotate: -4 }],
          [0.68, { x: 0.15, y: -0.15, sx: 0.98, sy: 0.98 }],
          [1, {}],
        ],
        br: [
          [0, {}],
          [0.18, { x: -1.05, y: -1.05, sx: 0.9, sy: 0.9 }],
          [0.52, { x: 1.0, y: 1.0, sx: 1.09, sy: 1.09, rotate: 5 }],
          [0.78, { x: -0.2, y: -0.2, sx: 0.98, sy: 0.98 }],
          [1, {}],
        ],
      },
      cues: [
        [
          0.075,
          'wood',
          460,
          0.74,
          { effectUrl: ['/sounds/layout-grid.mp3', '/sounds/layout-grid-2.mp3'] },
        ],
      ],
    },
  },
});

export default layoutGrid;
