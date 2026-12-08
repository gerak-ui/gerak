import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const page =
  'M6.5 3.5h7.8l4.2 4.2v11a1.8 1.8 0 0 1-1.8 1.8H6.5a1.8 1.8 0 0 1-1.8-1.8V5.3a1.8 1.8 0 0 1 1.8-1.8Z';
export const file: Icon = defineIcon({
  name: 'File',
  label: 'Paper pat',
  description: 'A page lifts and lands; its folded corner follows.',
  states: ['idle', 'pat'],
  preview: 'pat',
  art: (style) =>
    part(
      'page',
      12,
      19,
      silhouette(style, page) +
        (style === 'solid' ? stroke(page, 1.75) : '') +
        part(
          'corner',
          14.3,
          3.5,
          style === 'solid'
            ? stroke('M14.3 3.5v4.2h4.2', 1.75, colorTokens.surface)
            : stroke('M14.3 3.5v4.2h4.2', 1.75),
        ),
    ),
  motion: {
    pat: {
      duration: 460,
      tracks: {
        page: [
          [0, {}],
          [0.14, { y: -1.1, rotate: -2 }],
          [0.32, { y: 0.7, sy: 0.94 }],
          [0.52, { y: -0.2, sy: 1.035 }],
          [1, {}],
        ],
        corner: [
          [0, {}],
          [0.3, {}],
          [0.44, { sx: 0.68, sy: 1.12, rotate: -7 }],
          [0.67, { sx: 1.04, rotate: 1.5 }],
          [1, {}],
        ],
      },
      cues: [[0.147, 'paper', 300, 0.7, { effectUrl: '/sounds/file.mp3' }]],
    },
  },
});
export default file;
