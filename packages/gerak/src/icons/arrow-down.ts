import { defineIcon, duotoneFill, part, stroke, type Icon } from '../icon';

export const arrowDown: Icon = defineIcon({
  name: 'Arrow down',
  label: 'Downward flick',
  description: 'The arrowhead pulls back and darts downward as the shaft follows.',
  states: ['idle', 'forward'],
  preview: 'forward',
  art: (style) =>
    `<g transform="rotate(90 12 12)">${
      part(
        'shaft',
        5,
        12,
        (style === 'duotone' ? duotoneFill('M5 10.6h12v2.8H5a1.4 1.4 0 0 1 0-2.8Z') : '') +
          stroke('M5 12h13', style === 'solid' ? 2.5 : 1.75),
      ) + part('head', 18, 12, stroke('M13.5 7.5 18 12l-4.5 4.5', style === 'solid' ? 2.5 : 1.75))
    }</g>`,
  motion: {
    forward: {
      duration: 460,
      tracks: {
        head: [
          [0, {}],
          [0.12, { x: -1.2 }],
          [0.36, { x: 2 }],
          [0.62, { x: -0.25 }],
          [1, {}],
        ],
        shaft: [
          [0, {}],
          [0.28, {}],
          [0.45, { sx: 1.14 }],
          [0.68, { sx: 0.98 }],
          [1, {}],
        ],
      },
      cues: [
        [
          0.16,
          'air',
          500,
          0.6,
          { effectUrl: ['/sounds/arrow-right.mp3', '/sounds/arrow-right-2.mp3'] },
        ],
      ],
    },
  },
});
export default arrowDown;
