import { colorTokens, defineIcon, fill, part, silhouette, stroke, type Icon } from '../icon';

const casePath = 'M8.2 10h7.6q3.2 0 3.2 3.2v4.3q0 3.2-3.2 3.2H8.2Q5 20.7 5 17.5v-4.3Q5 10 8.2 10Z';
const caseSolid =
  'M8.2 9.125h7.6q4.075 0 4.075 4.075v4.3q0 4.075-4.075 4.075H8.2q-4.075 0-4.075-4.075v-4.3q0-4.075 4.075-4.075Z';
const keyhole =
  'M12 12.5a1.45 1.45 0 0 1 .76 2.69l.38 1.59q.18.75-.59.75h-1.1q-.77 0-.59-.75l.38-1.59A1.45 1.45 0 0 1 12 12.5Z';
const hoop = 'M7.5 9.15V7.7a4.5 4.5 0 0 1 9 0v2.55';
const hoopSolid =
  'M6.5 9.15V7.7a5.5 5.5 0 0 1 11 0v2.55h-2V7.7a3.5 3.5 0 0 0-7 0v1.45a1 1 0 0 1-2 0Z';

export const lock: Icon = /* @__PURE__ */ defineIcon({
  name: 'Lock',
  label: 'Brass snap',
  description: 'A spring shackle lifts and clicks back into the padlock.',
  states: ['idle', 'latch'],
  preview: 'latch',
  art: (style) =>
    part(
      'lock',
      12,
      20.7,
      part('shackle', 16.5, 10, style === 'solid' ? fill(hoopSolid) : stroke(hoop, 1.75)) +
        part(
          'case',
          12,
          20.7,
          (style === 'solid' ? fill(caseSolid) : silhouette(style, casePath)) +
            part(
              'keyhole',
              12,
              15.2,
              style === 'outline'
                ? stroke('M12 13.35a.6.6 0 1 0 .01 1.2.6.6 0 0 0-.01-1.2Zm0 1.2v2.1', 1.75)
                : fill(keyhole, style === 'solid' ? colorTokens.surface : colorTokens.primary),
            ),
        ),
    ),
  motion: {
    latch: {
      duration: 445,
      tracks: {
        lock: [
          [0, {}],
          [0.12, { y: 0.35, rotate: -4 }],
          [0.27, { y: -0.25, rotate: 3 }],
          [0.34, {}],
          [0.43, { sx: 1.085, sy: 0.9, rotate: -2 }],
          [0.61, { sx: 0.975, sy: 1.035, rotate: 1 }],
          [1, {}],
        ],
        shackle: [
          [0, {}],
          [0.08, { y: 0.4 }],
          [0.22, { rotate: 27, x: 0.1, y: -0.9 }],
          [0.34, {}],
          [0.49, { y: 0.28, rotate: -2 }],
          [0.68, { rotate: 1.4 }],
          [1, {}],
        ],
        keyhole: [
          [0, {}],
          [0.34, {}],
          [0.48, { rotate: 12, sy: 0.94 }],
          [0.69, { rotate: -4 }],
          [1, {}],
        ],
      },
      cues: [[0.151, 'switch', 295, 0.86, { effectUrl: '/sounds/lock.mp3' }]],
    },
  },
});

export default lock;
