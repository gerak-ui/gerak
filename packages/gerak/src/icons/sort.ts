import { defineIcon, duotoneFill, part, stroke, type Icon } from '../icon';

const pill = (x1: number, x2: number, y: number) =>
  `M${x1} ${y - 1.35}h${x2 - x1}a1.35 1.35 0 0 1 0 2.7H${x1}a1.35 1.35 0 0 1 0-2.7Z`;

export const sort: Icon = /* @__PURE__ */ defineIcon({
  name: 'Sort',
  label: 'Card swap',
  description: 'Short and long bars weave past each other while the caret flips into order.',
  states: ['asc', 'desc'],
  preview: 'desc',
  art: (style) => {
    const width = style === 'solid' ? 2.55 : 1.75;
    return (
      part(
        'top-bar',
        7,
        7.5,
        (style === 'duotone' ? duotoneFill(pill(4.25, 9.5, 7.5)) : '') +
          stroke('M4.25 7.5h5.25', width),
      ) +
      part(
        'mid-bar',
        8,
        12,
        (style === 'duotone' ? duotoneFill(pill(4.25, 11.5, 12)) : '') +
          stroke('M4.25 12h7.25', width),
      ) +
      part(
        'bottom-bar',
        9,
        16.5,
        (style === 'duotone' ? duotoneFill(pill(4.25, 13.5, 16.5)) : '') +
          stroke('M4.25 16.5h9.25', width),
      ) +
      part(
        'caret',
        17.75,
        12,
        stroke('M17.75 7.5v9m-2.5-2.5 2.5 2.5 2.5-2.5', style === 'solid' ? 2.3 : 1.75),
      )
    );
  },
  rest: {
    desc: {
      'top-bar': { y: 9 },
      'bottom-bar': { y: -9 },
      caret: { rotate: 180 },
    },
  },
  motion: {
    desc: {
      duration: 450,
      tracks: {
        'top-bar': [
          [0, { y: 0 }],
          [0.14, { x: -1.2, y: -0.6 }],
          [0.46, { x: -0.4, y: 9.7, sx: 1.05 }],
          [0.72, { x: 0, y: 8.75 }],
          [1, { y: 9 }],
        ],
        'mid-bar': [
          [0, {}],
          [0.24, { sx: 0.9 }],
          [0.52, { sx: 1.06 }],
          [0.78, { sx: 0.99 }],
          [1, {}],
        ],
        'bottom-bar': [
          [0, { y: 0 }],
          [0.16, { x: 1.0, y: 0.5 }],
          [0.48, { x: 0.3, y: -9.6, sx: 1.04 }],
          [0.74, { x: 0, y: -8.75 }],
          [1, { y: -9 }],
        ],
        caret: [
          [0, { rotate: 0 }],
          [0.28, { rotate: -10, y: 0.6 }],
          [0.64, { rotate: 194, y: -0.3 }],
          [0.84, { rotate: 176 }],
          [1, { rotate: 180 }],
        ],
      },
      cues: [[0.075, 'paper', 360, 0.72, { effectUrl: '/sounds/sort.mp3' }]],
    },
    asc: {
      duration: 440,
      tracks: {
        'top-bar': [
          [0, { y: 9 }],
          [0.14, { x: -1.2, y: 9.6 }],
          [0.46, { x: -0.4, y: -0.7, sx: 1.05 }],
          [0.72, { x: 0, y: 0.25 }],
          [1, { y: 0 }],
        ],
        'mid-bar': [
          [0, {}],
          [0.24, { sx: 0.9 }],
          [0.52, { sx: 1.06 }],
          [0.78, { sx: 0.99 }],
          [1, {}],
        ],
        'bottom-bar': [
          [0, { y: -9 }],
          [0.16, { x: 1.0, y: -9.5 }],
          [0.48, { x: 0.3, y: 0.6, sx: 1.04 }],
          [0.74, { x: 0, y: -0.25 }],
          [1, { y: 0 }],
        ],
        caret: [
          [0, { rotate: 180 }],
          [0.28, { rotate: 190, y: -0.6 }],
          [0.64, { rotate: -14, y: 0.3 }],
          [0.84, { rotate: 4 }],
          [1, { rotate: 0 }],
        ],
      },
      cues: [[0.075, 'paper', 310, 0.68, { effectUrl: '/sounds/sort.mp3' }]],
    },
  },
});

export default sort;
