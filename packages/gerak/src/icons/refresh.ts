import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary: p } = colorTokens;
const mainArc = 'M16.89 6.18A7.6 7.6 0 1 1 7.64 5.77';
const tipArc = 'M6.63 6.63A7.6 7.6 0 0 1 9.4 4.86';
const headPlate = 'M8.12 3.1 13.16 3.49 9.56 7.04Z';

export const refresh: Icon = /* @__PURE__ */ defineIcon({
  name: 'Refresh',
  label: 'Detent spin',
  description: 'A circular arrow snaps one crisp turn and rocks to a stop.',
  states: ['idle', 'turn'],
  preview: 'turn',
  art: (style) =>
    part(
      'rotor',
      12,
      12,
      stroke(mainArc, 1.75) +
        part(
          'tip',
          12,
          12,
          (style === 'duotone'
            ? duotoneFill(headPlate)
            : style === 'solid'
              ? fill(headPlate, p)
              : '') +
            stroke(tipArc, 1.75) +
            stroke(headPlate, 1.75),
        ),
    ),
  motion: {
    turn: {
      duration: 700,
      tracks: {
        rotor: [
          [0, {}],
          [0.08, { rotate: -6 }],
          [0.14, { rotate: -12 }],
          [0.84, { rotate: 372 }],
          [0.9, { rotate: 357.5 }],
          [0.96, { rotate: 361.2 }],
          [1, { rotate: 360 }],
        ],
        tip: [
          [0, {}],
          [0.14, { rotate: 4 }],
          [0.84, { rotate: -6 }],
          [0.9, { rotate: 3.5 }],
          [0.96, { rotate: -1.2 }],
          [1, {}],
        ],
      },
      cues: [[0.14, 'air', 470, 0.58, { effectUrl: '/sounds/refresh.mp3' }]],
    },
  },
});

export default refresh;
