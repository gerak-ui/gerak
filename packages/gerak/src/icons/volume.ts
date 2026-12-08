import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const cone =
  'M4.8 8.75h2.15l3.85-3.2c.57-.47 1.42-.07 1.42.67v11.56c0 .74-.85 1.14-1.42.67l-3.85-3.2H4.8c-1.05 0-1.9-.85-1.9-1.9v-2.7c0-1.05.85-1.9 1.9-1.9Z';
const coneSolid =
  'M4.8 7.88h1.84l3.6-3c1.14-.94 2.86-.13 2.86 1.34v11.56c0 1.47-1.72 2.28-2.86 1.34l-3.6-3H4.8a2.77 2.77 0 0 1-2.77-2.77v-2.7A2.77 2.77 0 0 1 4.8 7.88Z';

export const volume: Icon = /* @__PURE__ */ defineIcon({
  name: 'Volume',
  label: 'Speaker detent',
  description: 'A rounded speaker lets two sound waves bloom, then folds back into mute.',
  states: ['off', 'on'],
  preview: 'on',
  art: (style) =>
    part('speaker', 6, 12, silhouette(style, style === 'solid' ? coneSolid : cone)) +
    part('near', 14, 12, stroke('M15.72 9.6a3.8 3.8 0 0 1 0 4.8', 1.75), 0) +
    part('far', 15, 12, stroke('M18.75 7.15a7.65 7.65 0 0 1 0 9.7', 1.75), 0) +
    part(
      'mute',
      12,
      12,
      stroke('M5 6 15.8 16.6', 3.75, colorTokens.surface) + stroke('M5 6 15.8 16.6', 1.75),
    ),
  rest: { on: { near: { opacity: 1 }, far: { opacity: 1 }, mute: { opacity: 0 } } },
  motion: {
    on: {
      duration: 320,
      tracks: {
        speaker: [
          [0, {}],
          [0.16, { sx: 0.93, sy: 1.025 }],
          [0.31, { sx: 1.04, sy: 0.97 }],
          [0.57, { sx: 0.985, sy: 1.015 }],
          [1, {}],
        ],
        mute: [
          [0, { opacity: 1 }],
          [0.31, { opacity: 0, sx: 0.6, sy: 0.6 }],
          [1, { opacity: 0 }],
        ],
        near: [
          [0, { opacity: 0 }],
          [0.31, { opacity: 0, x: -0.55, sy: 0.8 }],
          [0.56, { opacity: 1, x: 0.5, sy: 1.08 }],
          [1, { opacity: 1 }],
        ],
        far: [
          [0, { opacity: 0 }],
          [0.42, { opacity: 0, x: -0.65, sy: 0.77 }],
          [0.7, { opacity: 1, x: 0.48, sy: 1.06 }],
          [1, { opacity: 1 }],
        ],
      },
      cues: [[0.099, 'switch', 345, 0.72, { effectUrl: '/sounds/volume.mp3' }]],
    },
    off: {
      duration: 240,
      tracks: {
        near: [
          [0, { opacity: 1 }],
          [0.42, { opacity: 0, x: -0.9, sy: 0.7 }],
          [1, { opacity: 0 }],
        ],
        far: [
          [0, { opacity: 1 }],
          [0.31, { opacity: 0, x: -1.9, sy: 0.73 }],
          [1, { opacity: 0 }],
        ],
        mute: [
          [0, { opacity: 0 }],
          [0.42, { opacity: 0, sx: 0.76, sy: 0.76 }],
          [0.7, { opacity: 1, sx: 1.09, sy: 1.09 }],
          [1, { opacity: 1 }],
        ],
      },
      cues: [],
    },
  },
});
export default volume;
