import { duotoneFill, fill, part, sparks, stroke, colorTokens, type Icon } from '../icon';
import { defineIcon } from '../icon';

const { primary: p } = colorTokens;
const wing =
  'M4.15 10.26 18.63 4.15Q19.63 3.73 20.06 4.1L9.63 14.8q-.24-.27-.58-.43L4.1 12.04q-1.68-.81.05-1.78Z';
const fold =
  'M9.63 14.8 20.06 4.1q.55.44.08 1.56l-6.04 14.22q-.75 1.73-1.73.12l-2.43-4.74q-.14-.29-.31-.46Z';
const rim =
  'M4.15 10.26 18.63 4.15q1-.42 1.43-.05.55.44.08 1.56l-6.04 14.22q-.75 1.73-1.73.12l-2.43-4.74q-.14-.29-.31-.46-.24-.27-.58-.43L4.1 12.04q-1.68-.81.05-1.78Z';
export const send: Icon = /* @__PURE__ */ defineIcon({
  name: 'Send',
  label: 'Air and chime',
  description: 'A folded paper dart leans back, then takes off.',
  states: ['idle', 'sending', 'sent'],
  preview: 'sent',
  art: (style) =>
    part(
      'dart',
      12,
      12,
      style === 'duotone'
        ? duotoneFill(wing, 0.24) +
            duotoneFill(fold, 0.46) +
            stroke('M9.63 14.8 19.73 4.43', 1.25) +
            stroke(rim, 1.75)
        : style === 'solid'
          ? fill(
              `${rim} M10.15 12.1l5.7-5.1a.95.95 0 0 1 1.27 1.42l-5.7 5.1a.95.95 0 0 1-1.27-1.42Z`,
              p,
              'fill-rule="evenodd"',
            ) + stroke(rim, 1.5)
          : stroke(rim, 1.75) + stroke('M9.63 14.8 19.73 4.43', 1.75),
    ) +
    part(
      'trail',
      6,
      17,
      stroke(
        'M3.15 17.6l2.8-2.8m-.9 6.15 3.25-3.25m1.2 3.3 1.6-1.6',
        style === 'duotone' ? 1.55 : 1.75,
      ),
      0,
    ),
  motion: {
    sending: {
      duration: 390,
      tracks: {
        dart: [
          [0, {}],
          [0.24, { x: -2.15, y: 2.15, rotate: -9 }],
          [0.5, { x: 2.5, y: -2.5, rotate: 3 }],
          [1, {}],
        ],
        trail: sparks,
      },
      cues: [[0.093, 'air', 420, 0.88]],
    },
    sent: {
      duration: 510,
      tracks: {
        dart: [
          [0, { opacity: 1 }],
          [0.15, { x: -2.25, y: 2, rotate: -10, opacity: 1 }],
          [0.25, { x: 2.2, y: -2.2, rotate: 3, opacity: 1 }],
          [0.39, { x: 8, y: -8, rotate: 6, sx: 0.88, sy: 0.88, opacity: 0 }],
          [0.49, { x: -5, y: 4.5, rotate: -8, sx: 0.84, sy: 0.84, opacity: 0 }],
          [0.73, { x: 0.75, y: -0.65, rotate: 2, opacity: 1 }],
          [1, { opacity: 1 }],
        ],
        trail: sparks,
      },
      cues: [
        [0.074, 'air', 550, 0.96, { effectUrl: '/sounds/send.mp3' }],
        [0.188, 'chime', 1175, 0.42],
      ],
    },
  },
});
export default send;
