import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const fileUp: Icon = /* @__PURE__ */ defineIcon({
  name: 'File Up',
  label: 'Upload page',
  description: 'The document page cushions as the upload arrow lifts upward.',
  states: ['idle', 'upload'],
  preview: 'upload',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return part(
      'page',
      12,
      12,
      silhouette(style, 'M6 4h8l4 4v11a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19Z') +
        stroke('M14 4v4h4', 1.75, ink) +
        part('arrow', 12, 14, stroke('M12 17v-5.5M9.8 13.7 12 11.5l2.2 2.2', 1.75, ink)),
    );
  },
  motion: {
    upload: {
      duration: 500,
      tracks: {
        page: [
          [0, {}],
          [0.24, { sx: 0.95, sy: 0.95 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        arrow: [
          [0, {}],
          [0.24, { y: 1.1 }],
          [0.58, { y: -1.6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'lift', 580, 0.56, { effectUrl: '/sounds/file-up.mp3' }]],
    },
  },
});

export default fileUp;
