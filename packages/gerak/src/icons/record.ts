import { colorTokens, defineIcon, duotoneFill, part, silhouette, stroke, type Icon } from '../icon';

const { primary } = colorTokens;

const ring = 'M12 4.05a7.95 7.95 0 1 1 0 15.9 7.95 7.95 0 0 1 0-15.9Z';
const button = 'M12 7.55a4.45 4.45 0 1 1 0 8.9 4.45 4.45 0 0 1 0-8.9Z';
const latch = 'M9.55 9.55h4.9a1.05 1.05 0 0 1 1.05 1.05v2.8a1.05 1.05 0 0 1-1.05 1.05h-4.9a1.05 1.05 0 0 1-1.05-1.05v-2.8a1.05 1.05 0 0 1 1.05-1.05Z';

export const record: Icon = /* @__PURE__ */ defineIcon({
  name: 'Record',
  label: 'Latch click',
  description: 'The record button latches into a stop square and springs back round.',
  states: ['idle', 'recording'],
  preview: 'recording',
  art: (style) =>
    part(
      'ring',
      12,
      12,
      style === 'solid'
        ? silhouette(style, ring) + stroke(ring, 1.5, primary)
        : (style === 'duotone' ? duotoneFill(ring) : '') + stroke(ring, 1.75, primary),
    ) +
    part(
      'button',
      12,
      12,
      style === 'solid' ? '' : silhouette(style, button),
    ) +
    part(
      'latch',
      12,
      12,
      style === 'solid' ? stroke(latch, 1.75, colorTokens.surface) : stroke(latch, 1.75, primary),
      0,
    ),
  rest: {
    idle: {
      ring: { opacity: 1, sx: 1, sy: 1 },
      button: { opacity: 1, sx: 1, sy: 1 },
      latch: { opacity: 0, sx: 1, sy: 1 },
    },
    recording: {
      ring: { opacity: 1, sx: 1, sy: 1 },
      button: { opacity: 0, sx: 1, sy: 1 },
      latch: { opacity: 1, sx: 1, sy: 1 },
    },
  },
  motion: {
    recording: {
      duration: 420,
      tracks: {
        ring: [
          [0, {}],
          [0.14, { sx: 0.95, sy: 0.95 }],
          [0.42, { sx: 1.06, sy: 1.06 }],
          [0.64, { sx: 0.99, sy: 0.99 }],
          [1, {}],
        ],
        button: [
          [0, {}],
          [0.13, { sx: 1.1, sy: 0.92 }],
          [0.36, { sx: 0.55, sy: 0.55 }],
          [0.46, { opacity: 0, sx: 0.5, sy: 0.5 }],
          [1, { opacity: 0, sx: 0.5, sy: 0.5 }],
        ],
        latch: [
          [0, { opacity: 0, sx: 0.4, sy: 0.4 }],
          [0.3, { opacity: 0, sx: 0.45, sy: 0.45 }],
          [0.5, { opacity: 1, sx: 1.16, sy: 1.16 }],
          [0.7, { opacity: 1, sx: 0.97, sy: 0.97 }],
          [1, { opacity: 1 }],
        ],
      },
      cues: [[0.29, 'switch', 320, 0.86, { effectUrl: '/sounds/record.mp3' }]],
    },
    idle: {
      duration: 400,
      tracks: {
        ring: [
          [0, {}],
          [0.16, { sx: 0.965, sy: 0.965 }],
          [0.48, { sx: 1.05, sy: 1.05 }],
          [0.7, { sx: 0.995, sy: 0.995 }],
          [1, {}],
        ],
        button: [
          [0, { opacity: 0, sx: 0.4, sy: 0.4 }],
          [0.2, { opacity: 0, sx: 0.45, sy: 0.45 }],
          [0.44, { opacity: 1, sx: 1.12, sy: 1.12 }],
          [0.66, { opacity: 1, sx: 0.96, sy: 0.96 }],
          [1, {}],
        ],
        latch: [
          [0, { opacity: 1 }],
          [0.2, { opacity: 1, sx: 1.08, sy: 0.92 }],
          [0.4, { opacity: 0, sx: 0.6, sy: 0.6 }],
          [1, { opacity: 0, sx: 0.6, sy: 0.6 }],
        ],
      },
      cues: [[0.27, 'switch', 288, 0.84, { effectUrl: '/sounds/record.mp3' }]],
    },
  },
});

export default record;
