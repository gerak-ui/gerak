import { defineIcon, duotoneFill, part, stroke, type Icon } from '../icon';

export const list: Icon = defineIcon({
  name: 'List',
  label: 'Settle in line',
  description: 'Rows slide into place and their bullets follow in a wave.',
  states: ['idle', 'align'],
  preview: 'align',
  art: (style) => {
    const width = style === 'solid' ? 2.6 : 1.75;
    return (
      part(
        'rows',
        13,
        12,
        (style === 'duotone'
          ? duotoneFill(
              'M9.5 4.6h9a1.4 1.4 0 0 1 0 2.8h-9a1.4 1.4 0 0 1 0-2.8Z M9.5 10.6h9a1.4 1.4 0 0 1 0 2.8h-9a1.4 1.4 0 0 1 0-2.8Z M9.5 16.6h9a1.4 1.4 0 0 1 0 2.8h-9a1.4 1.4 0 0 1 0-2.8Z',
            )
          : '') + stroke('M9.5 6h9M9.5 12h9M9.5 18h9', width),
      ) +
      part('top', 5.5, 6, stroke('M5.5 6h.01', width)) +
      part('middle', 5.5, 12, stroke('M5.5 12h.01', width)) +
      part('bottom', 5.5, 18, stroke('M5.5 18h.01', width))
    );
  },
  motion: {
    align: {
      duration: 490,
      tracks: {
        rows: [
          [0, {}],
          [0.12, { x: 1.4, sx: 0.95 }],
          [0.37, { x: -1.1, sx: 1.07 }],
          [0.64, { x: 0.2 }],
          [1, {}],
        ],
        top: [
          [0, {}],
          [0.32, {}],
          [0.48, { sx: 1.4, sy: 1.4 }],
          [0.72, {}],
          [1, {}],
        ],
        middle: [
          [0, {}],
          [0.4, {}],
          [0.56, { sx: 1.4, sy: 1.4 }],
          [0.8, {}],
          [1, {}],
        ],
        bottom: [
          [0, {}],
          [0.48, {}],
          [0.64, { sx: 1.4, sy: 1.4 }],
          [0.88, {}],
          [1, {}],
        ],
      },
      cues: [[0.18, 'paper', 420, 0.55, { effectUrl: ['/sounds/list.mp3', '/sounds/list-2.mp3'] }]],
    },
  },
});
export default list;
