import {
  colorTokens,
  defineIcon,
  duotoneFill,
  fill,
  part,
  sparks,
  stroke,
  type Icon,
} from '../icon';

const { primary: p } = colorTokens;

// One closed bolt. Solid and duotone fill the same outline the stroke traces,
// so all three variants share a silhouette.
const bolt = 'M13.5 2.6 4.9 13.4h6.05L10.5 21.4l8.6-10.8h-6.05Z';

export const zap: Icon = /* @__PURE__ */ defineIcon({
  name: 'Zap',
  label: 'Felted static',
  description: 'The bolt recoils off its mark, strikes through, and throws off sparks.',
  states: ['idle', 'charged'],
  preview: 'charged',
  art: (style) =>
    part(
      'bolt',
      12,
      12,
      style === 'solid'
        ? fill(bolt, p)
        : (style === 'duotone' ? duotoneFill(bolt) : '') + stroke(bolt, 1.75, p),
    ) +
    part(
      'sparks',
      12,
      12,
      stroke(
        'M15.3 3.4h2.1m1.9 4.2 1.5 1.5M5.3 15.9 4 17.2m13.9 1.5 1.6 1.6M11.6 21.4v1.5',
        style === 'duotone' ? 1.45 : 1.75,
        p,
      ),
      0,
    ),
  rest: {
    idle: { bolt: { x: 0, y: 0, rotate: 0, sx: 1, sy: 1 }, sparks: { opacity: 0 } },
    charged: { bolt: { x: 0, y: 0, rotate: 0, sx: 1, sy: 1 }, sparks: { opacity: 0 } },
  },
  motion: {
    charged: {
      duration: 520,
      tracks: {
        bolt: [
          [0, {}],
          [0.08, { x: -0.55, y: 0.55, rotate: -5, sx: 0.95, sy: 0.95 }],
          [0.22, { x: 0.5, y: -0.5, rotate: 4, sx: 1.07, sy: 1.07 }],
          [0.36, { x: -0.24, y: 0.24, rotate: -2, sx: 1.02, sy: 1.02 }],
          [0.52, { x: 0.1, y: -0.1, rotate: 0.9, sx: 0.995, sy: 0.995 }],
          [0.7, { x: -0.04, y: 0.04, rotate: -0.3, sx: 1.002, sy: 1.002 }],
          [1, {}],
        ],
        sparks: [
          [0, { opacity: 0, sx: 0.5, sy: 0.5 }],
          [0.18, { opacity: 0, sx: 0.6, sy: 0.6 }],
          [0.32, { opacity: 1, sx: 1, sy: 1 }],
          [0.6, { opacity: 0.5, sx: 1.22, sy: 1.22 }],
          [0.8, { opacity: 0, sx: 1.38, sy: 1.38 }],
          [1, { opacity: 0, sx: 1.38, sy: 1.38 }],
        ],
      },
      cues: [
        [0.2, 'switch', 1480, 0.9, { effectUrl: '/sounds/zap.mp3' }],
        [0.38, 'air', 720, 0.3],
      ],
    },
  },
});

export default zap;
