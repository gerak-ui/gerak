import { defineIcon, duotoneFill, part, stroke, type Icon } from '../icon';

export const redo: Icon = defineIcon({
  name: 'Redo',
  label: 'Sweep forward',
  description: 'An arrow winds back and sweeps forward into place.',
  states: ['idle', 'sweep'],
  preview: 'sweep',
  art: (style) =>
    `<g transform="translate(24 0) scale(-1 1)">${part(
      'arc',
      12,
      14,
      (style === 'duotone'
        ? duotoneFill(
            'M5.5 9h7.5c4.7 0 7 2.3 7 6s-2.3 6-7 6h-1v-2h1c3.4 0 5-1.4 5-4s-1.6-4-5-4H5.5Z',
          )
        : '') +
        stroke('M5.5 10H13c4 0 6 1.8 6 5s-2 5-6 5h-1', style === 'solid' ? 2.5 : 1.75) +
        part('head', 5.5, 10, stroke('M9 6.5 5.5 10 9 13.5', style === 'solid' ? 2.5 : 1.75)),
    )}</g>`,
  motion: {
    sweep: {
      duration: 480,
      tracks: {
        arc: [
          [0, {}],
          [0.12, { rotate: 12, sx: 0.96, sy: 0.96 }],
          [0.38, { rotate: -19, sx: 1.04, sy: 1.04 }],
          [0.64, { rotate: 5, sx: 0.98, sy: 0.98 }],
          [0.82, { rotate: -1 }],
          [1, {}],
        ],
        head: [
          [0, {}],
          [0.3, {}],
          [0.48, { rotate: -13, sx: 1.08, sy: 0.95 }],
          [0.72, { rotate: 4 }],
          [1, {}],
        ],
      },
      cues: [[0.18, 'paper', 440, 0.6, { effectUrl: ['/sounds/undo.mp3', '/sounds/undo-2.mp3'] }]],
    },
  },
});
export default redo;
