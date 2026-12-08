import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const envelope =
  'M6.3 5.9h11.4q2.8 0 2.8 2.8v6.6q0 2.8-2.8 2.8H6.3q-2.8 0-2.8-2.8V8.7q0-2.8 2.8-2.8Z';
const envelopeSolid =
  'M6.3 5.025h11.4q3.675 0 3.675 3.675v6.6q0 3.675-3.675 3.675H6.3q-3.675 0-3.675-3.675V8.7q0-3.675 3.675-3.675Z';
const fold = 'M6.4 8.7l4.3 3.55q1.3 1.075 2.6 0l4.3-3.55';
const flap = fold + 'Z';

export const mail: Icon = /* @__PURE__ */ defineIcon({
  name: 'Mail',
  label: 'Paper pat',
  description: 'A wax-sealed envelope flips its flap and lands with a soft paper pat.',
  states: ['idle', 'seal'],
  preview: 'seal',
  art: (style) =>
    part(
      'envelope',
      12,
      16,
      (style === 'solid' ? fill(envelopeSolid) : stroke(envelope, 1.75)) +
        stroke(
          'M6.55 15.25l1.3-1.04m9.6 1.04-1.3-1.04',
          style === 'outline' ? 1.75 : 1.4,
          style === 'solid' ? colorTokens.surface : colorTokens.primary,
        ) +
        part(
          'flap',
          12,
          8.7,
          (style === 'duotone' ? duotoneFill(flap, 0.56) : '') +
            stroke(fold, 1.75, style === 'solid' ? colorTokens.surface : colorTokens.primary) +
            part(
              'seal',
              12,
              12.7,
              style === 'outline'
                ? stroke('M11.49 12.23a.74.74 0 1 1 1.02 1.07.74.74 0 0 1-1.02-1.07Z', 1.75)
                : fill(
                    'M12 11.15q1.5-.06 1.67 1.39.17 1.59-1.46 1.76-1.65.16-1.84-1.3-.22-1.68 1.63-1.85Z',
                    style === 'solid' ? colorTokens.surface : colorTokens.primary,
                  ),
            ),
        ),
    ),
  motion: {
    seal: {
      duration: 445,
      tracks: {
        flap: [
          [0, {}],
          [0.13, { sy: -0.63, rotate: -4 }],
          [0.24, { sy: 0.12 }],
          [0.32, { sy: 1.06 }],
          [0.48, { sy: 0.81 }],
          [0.64, { sy: 1.035 }],
          [1, {}],
        ],
        seal: [
          [0, {}],
          [0.32, {}],
          [0.39, { sx: 1.2, sy: 0.72, y: 0.35 }],
          [0.55, { sx: 0.92, sy: 1.08 }],
          [1, {}],
        ],
        envelope: [
          [0, {}],
          [0.14, { rotate: -8, y: -0.65 }],
          [0.32, { rotate: 1, y: 0.2 }],
          [0.4, { rotate: 4, y: 0.9, sy: 0.9 }],
          [0.61, { rotate: -2.5, y: -0.35, sy: 1.025 }],
          [0.82, { rotate: 0.8 }],
          [1, {}],
        ],
      },
      cues: [[0.142, 'paper', 270, 0.78, { effectUrl: '/sounds/mail.mp3' }]],
    },
  },
});

export default mail;
