import { colorTokens, defineIcon, fill, part, silhouette, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;
const box = 'M5.6 12.75h12.8v4.65q0 2.9-2.9 2.9h-7q-2.9 0-2.9-2.9Z';
const lid = 'M5.8 8.7h12.4q2.1 0 2.1 2.1v.45q0 1.5-1.5 1.5H5.2q-1.5 0-1.5-1.5v-.45q0-2.1 2.1-2.1Z';
const bow =
  'M12 8.7C10.11 8.4 7.7 7.77 7.7 5.95c0-1.15.79-1.75 1.73-1.57C10.82 4.64 11.55 6.31 12 8.7c.5-2.11 1.35-3.6 2.66-3.69.96-.08 1.64.51 1.64 1.43 0 1.64-2.34 2.13-4.3 2.26Z';
const bowCutouts =
  'M10.07 7.03c-.65-.14-1.02-.45-1.02-.87 0-.38.25-.53.53-.4.36.16.66.57.92 1.23.07.18-.05.23-.43.04Zm4.92-.28c-.04.35-.43.58-1.06.66-.33.04-.49-.02-.4-.19.31-.5.67-.81 1.02-.86.28-.04.48.1.44.39Z';

export const gift: Icon = /* @__PURE__ */ defineIcon({
  name: 'Gift',
  label: 'Ribbon pop',
  description: 'The lid pops up, the ribbon flicks after it, and the paper box softly settles.',
  states: ['idle', 'unwrap'],
  preview: 'unwrap',
  art: (style) =>
    part(
      'box',
      12,
      20.3,
      style === 'solid'
        ? fill(box + 'M11 14.6a1 1 0 0 1 2 0v2.75a1 1 0 0 1-2 0Z', primary, 'fill-rule="evenodd"') +
            stroke(box, 1.75)
        : silhouette(style, box) + stroke('M12 13.6v4.15', 1.75),
    ) +
    part(
      'lid',
      12,
      11,
      part(
        'bow',
        12,
        8.7,
        style === 'solid'
          ? fill(bow + bowCutouts, primary, 'fill-rule="evenodd"') + stroke(bow, 1.15)
          : silhouette(style, bow),
      ) +
        (style === 'solid'
          ? fill(lid) + stroke(lid, 1.75) + stroke('M12 9.85v1.55', 1.75, surface)
          : silhouette(style, lid) + stroke('M12 9.65v2.15', 1.75)),
    ),
  motion: {
    unwrap: {
      duration: 475,
      tracks: {
        box: [
          [0, {}],
          [0.12, { y: 0.34, sx: 1.07, sy: 0.91 }],
          [0.25, { y: 0.75, sx: 1.1, sy: 0.86 }],
          [0.45, { sx: 0.965, sy: 1.04 }],
          [0.69, { sx: 1.045, sy: 0.955 }],
          [0.83, { sx: 0.985, sy: 1.015 }],
          [1, {}],
        ],
        lid: [
          [0, {}],
          [0.12, { y: 0.65, rotate: 3 }],
          [0.25, { y: -1.3, rotate: -7 }],
          [0.36, { x: 0.65, y: -3.25, rotate: -11 }],
          [0.51, { x: 0.4, y: -1.8, rotate: -4 }],
          [0.65, { y: 0.24, rotate: 4 }],
          [0.8, { y: -0.38, rotate: -2 }],
          [1, {}],
        ],
        bow: [
          [0, {}],
          [0.17, { sy: 0.78, sx: 1.09, rotate: 4 }],
          [0.33, { sy: 0.72, sx: 1.13, rotate: 9 }],
          [0.44, { y: -0.15, sy: 1.19, sx: 0.93, rotate: -10 }],
          [0.67, { sy: 0.87, sx: 1.06, rotate: 7 }],
          [0.83, { sy: 1.04, rotate: -2 }],
          [1, {}],
        ],
      },
      cues: [[0.119, 'crystal', 750, 0.88, { effectUrl: '/sounds/gift.mp3' }]],
    },
  },
});

export default gift;
