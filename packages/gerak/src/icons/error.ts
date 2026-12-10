import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const disc = 'M12 3.15a8.85 8.85 0 1 0 0.01 0Z';
const cross = 'M8.6 8.6l6.8 6.8M15.4 8.6l-6.8 6.8';

export const error: Icon = /* @__PURE__ */ defineIcon({
  name: 'Error',
  label: 'Padded knock',
  description: 'The cross presses into the disc, then rights itself on the decay.',
  states: ['idle', 'error'],
  preview: 'error',
  art: (style) => {
    const discArt =
      style === 'solid'
        ? fill(disc, primary)
        : (style === 'duotone' ? duotoneFill(disc, 0.3) : '') + stroke(disc, 1.75);
    const ink = style === 'solid' ? surface : primary;
    return part('disc', 12, 12, discArt) + part('mark', 12, 12, stroke(cross, 1.75, ink));
  },
  rest: {
    idle: {
      disc: { x: 0, y: 0, rotate: 0, sx: 1, sy: 1 },
      mark: { y: 0, rotate: 0, sx: 1, sy: 1 },
    },
    error: {
      disc: { x: 0, y: 0, rotate: 0, sx: 1, sy: 1 },
      mark: { y: 0, rotate: 0, sx: 1, sy: 1 },
    },
  },
  motion: {
    error: {
      duration: 560,
      tracks: {
        disc: [
          [0, {}],
          [0.3, { sx: 1.008, sy: 1.008 }],
          [0.46, { sx: 1.045, sy: 0.955 }],
          [0.62, { sx: 0.985, sy: 1.015 }],
          [0.8, { sx: 1.003 }],
          [1, {}],
        ],
        mark: [
          [0, {}],
          [0.12, { y: -0.3, rotate: -1.5, sx: 0.94, sy: 0.94 }],
          [0.3, { y: 0.42, rotate: 1.2, sx: 1.1, sy: 0.9 }],
          [0.46, { y: -0.16, rotate: -0.5, sx: 0.97, sy: 1.02 }],
          [0.64, { y: 0.06, rotate: 0.2, sx: 1.008, sy: 0.996 }],
          [1, {}],
        ],
      },
      cues: [
        [0.18, 'wood', 380, 0.72, { effectUrl: '/sounds/error.mp3' }],
        [0.3, 'wood', 540, 0.22],
      ],
    },
  },
});

export default error;
