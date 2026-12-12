import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

export const minimize: Icon = /* @__PURE__ */ defineIcon({
  name: 'Minimize',
  label: 'Corner tuck',
  description: 'The four corner brackets tuck inward around the center tile.',
  states: ['idle', 'collapse'],
  preview: 'collapse',
  art: (style) => {
    return (
      part('tl', 6, 6, stroke('M4 8.5h3A1.5 1.5 0 0 0 8.5 7V4', 1.75)) +
      part('tr', 18, 6, stroke('M20 8.5h-3A1.5 1.5 0 0 1 15.5 7V4', 1.75)) +
      part('bl', 6, 18, stroke('M4 15.5h3A1.5 1.5 0 0 1 8.5 17v3', 1.75)) +
      part('br', 18, 18, stroke('M20 15.5h-3a1.5 1.5 0 0 0-1.5 1.5v3', 1.75)) +
      part(
        'core',
        12,
        12,
        silhouette(
          style,
          'M10 10.5A1 1 0 0 1 11 9.5h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1Z',
        ),
      )
    );
  },
  motion: {
    collapse: {
      duration: 480,
      tracks: {
        tl: [
          [0, {}],
          [0.22, { x: -0.6, y: -0.6 }],
          [0.56, { x: 1.2, y: 1.2 }],
          [1, {}],
        ],
        tr: [
          [0, {}],
          [0.22, { x: 0.6, y: -0.6 }],
          [0.56, { x: -1.2, y: 1.2 }],
          [1, {}],
        ],
        bl: [
          [0, {}],
          [0.22, { x: -0.6, y: 0.6 }],
          [0.56, { x: 1.2, y: -1.2 }],
          [1, {}],
        ],
        br: [
          [0, {}],
          [0.22, { x: 0.6, y: 0.6 }],
          [0.56, { x: -1.2, y: -1.2 }],
          [1, {}],
        ],
        core: [
          [0, {}],
          [0.26, { sx: 0.86, sy: 0.86 }],
          [0.62, { sx: 1.06, sy: 1.06 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 460, 0.72, { effectUrl: '/sounds/minimize.mp3' }]],
    },
  },
});

export default minimize;
