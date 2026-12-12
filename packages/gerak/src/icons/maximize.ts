import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

export const maximize: Icon = /* @__PURE__ */ defineIcon({
  name: 'Maximize',
  label: 'Corner expand',
  description: 'All four corner brackets spring outward to expand the frame.',
  states: ['idle', 'expand'],
  preview: 'expand',
  art: (style) => {
    return (
      part('tl', 6, 6, stroke('M8.5 4H5.5A1.5 1.5 0 0 0 4 5.5v3', 1.75)) +
      part('tr', 18, 6, stroke('M15.5 4h3A1.5 1.5 0 0 1 20 5.5v3', 1.75)) +
      part('bl', 6, 18, stroke('M8.5 20H5.5A1.5 1.5 0 0 1 4 18.5v-3', 1.75)) +
      part('br', 18, 18, stroke('M15.5 20h3a1.5 1.5 0 0 0 1.5-1.5v-3', 1.75)) +
      part(
        'core',
        12,
        12,
        silhouette(
          style,
          'M9 9.5A1.5 1.5 0 0 1 10.5 8h3A1.5 1.5 0 0 1 15 9.5v5a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 14.5Z',
        ),
      )
    );
  },
  motion: {
    expand: {
      duration: 480,
      tracks: {
        tl: [
          [0, {}],
          [0.22, { x: 0.6, y: 0.6 }],
          [0.56, { x: -1.4, y: -1.4 }],
          [1, {}],
        ],
        tr: [
          [0, {}],
          [0.22, { x: -0.6, y: 0.6 }],
          [0.56, { x: 1.4, y: -1.4 }],
          [1, {}],
        ],
        bl: [
          [0, {}],
          [0.22, { x: 0.6, y: -0.6 }],
          [0.56, { x: -1.4, y: 1.4 }],
          [1, {}],
        ],
        br: [
          [0, {}],
          [0.22, { x: -0.6, y: -0.6 }],
          [0.56, { x: 1.4, y: 1.4 }],
          [1, {}],
        ],
        core: [
          [0, {}],
          [0.24, { sx: 0.9, sy: 0.9 }],
          [0.58, { sx: 1.12, sy: 1.12 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'lift', 620, 0.72, { effectUrl: '/sounds/maximize.mp3' }]],
    },
  },
});

export default maximize;
