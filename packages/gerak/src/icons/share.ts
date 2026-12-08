import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const tray = 'M5 12.5v5.1a2.4 2.4 0 0 0 2.4 2.4h9.2a2.4 2.4 0 0 0 2.4-2.4v-5.1';
export const share: Icon = defineIcon({
  name: 'Share',
  label: 'Up and away',
  description: 'An arrow springs out of its tray and returns as the tray flexes.',
  states: ['idle', 'share'],
  preview: 'share',
  art: (style) =>
    part(
      'tray',
      12,
      19,
      style === 'solid'
        ? stroke(tray, 2.6)
        : (style === 'duotone'
            ? duotoneFill(
                'M5 12.5v5.1a2.4 2.4 0 0 0 2.4 2.4h9.2a2.4 2.4 0 0 0 2.4-2.4v-5.1h-2v4.5a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-4.5Z',
              )
            : '') + stroke(tray, 1.75),
    ) +
    part(
      'arrow',
      12,
      11,
      style === 'solid'
        ? fill(
            'M11 15V6.9L8.7 9.2a1.05 1.05 0 0 1-1.5-1.5l4.05-4.05a1.05 1.05 0 0 1 1.5 0l4.05 4.05a1.05 1.05 0 0 1-1.5 1.5L13 6.9V15a1 1 0 0 1-2 0Z',
            colorTokens.primary,
          )
        : stroke('M12 15V4.5m-3.7 3.8L12 4.5l3.7 3.8', 1.75),
    ),
  motion: {
    share: {
      duration: 470,
      tracks: {
        arrow: [
          [0, {}],
          [0.12, { y: 1.1, sy: 0.91 }],
          [0.38, { y: -2.6, sy: 1.08 }],
          [0.62, { y: 0.3, sy: 0.97 }],
          [1, {}],
        ],
        tray: [
          [0, {}],
          [0.29, {}],
          [0.43, { sx: 1.07, sy: 0.92 }],
          [0.65, { sx: 0.98, sy: 1.03 }],
          [1, {}],
        ],
      },
      cues: [[0.16, 'air', 500, 0.65, { effectUrl: ['/sounds/share.mp3', '/sounds/share-2.mp3'] }]],
    },
  },
});
export default share;
