import { colorTokens, defineIcon, fill, part, silhouette, stroke, type Icon } from '../icon';

const back = 'M5.5 15.4a2.9 2.9 0 0 1-2.2-2.8V6.7a3.2 3.2 0 0 1 3.3-3.3h6.5c1.4 0 2.5.8 2.9 1.9';
const backSolid =
  'M4.8 15.8a3.8 3.8 0 0 1-2.3-3.5V6.7a4.1 4.1 0 0 1 4.1-4.1h6.5c1.55 0 2.8.72 3.4 2H13c-4.9 0-8.2 3-8.2 7.4Z';
const front =
  'M11.1 7.25h4.15q.8 0 1.4.6l3.85 3.85q.6.6.6 1.4v4.5q0 2.9-2.9 2.9h-7.1q-2.9 0-2.9-2.9v-7.45q0-2.9 2.9-2.9Z';
const crease = 'M11.6 13.55h2.4m-2.4 3.25h5.6';

export const copy: Icon = /* @__PURE__ */ defineIcon({
  name: 'Copy',
  label: 'Paper click',
  description: 'A dog-eared duplicate peels off the stack, then snaps into place.',
  states: ['idle', 'copied'],
  preview: 'copied',
  art: (style) =>
    part('back', 7, 7, style === 'solid' ? fill(backSolid) : stroke(back, 1.75)) +
    part(
      'front',
      14.6,
      14,
      silhouette(style, front) +
        (style === 'solid' ? stroke(front, 1.25) : '') +
        stroke(
          crease,
          style === 'outline' ? 1.75 : 1.45,
          style === 'solid' ? colorTokens.surface : colorTokens.primary,
        ) +
        part(
          'corner',
          15.3,
          12.25,
          stroke(
            'M15.3 8.3v2.4q0 1.55 1.55 1.55h3.1',
            style === 'outline' ? 1.75 : 1.45,
            style === 'solid' ? colorTokens.surface : colorTokens.primary,
          ),
        ),
    ),
  motion: {
    copied: {
      duration: 430,
      tracks: {
        back: [
          [0, {}],
          [0.14, { x: -0.85, y: -0.35, rotate: -6 }],
          [0.32, { x: -1.05, y: -0.65, rotate: -8 }],
          [0.49, { x: 0.32, y: 0.25, rotate: 3 }],
          [0.69, { rotate: -1.5 }],
          [1, {}],
        ],
        front: [
          [0, {}],
          [0.12, { x: -1.7, y: -1.6, rotate: -10, sx: 0.93 }],
          [0.28, { x: 1.35, y: -0.55, rotate: 9, sy: 1.04 }],
          [0.43, { x: 0.65, y: 0.9, rotate: 3, sy: 0.93 }],
          [0.62, { x: -0.35, y: -0.35, rotate: -2, sy: 1.03 }],
          [1, {}],
        ],
        corner: [
          [0, {}],
          [0.2, { sy: 0.55, rotate: -7 }],
          [0.36, { sx: 1.12, sy: 1.12, rotate: 5 }],
          [0.53, { sy: 0.87 }],
          [1, {}],
        ],
      },
      cues: [[0.185, 'paper', 355, 0.78, { effectUrl: '/sounds/copy.mp3' }]],
    },
  },
});

export default copy;
