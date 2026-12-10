import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary } = colorTokens;

// A round dial with one hand from the centre toward the rim. The hand turns
// about the dial's centre, so solid keeps it in the surface colour.
const dial = 'M12 3.6a8.4 8.4 0 1 1 0 16.8 8.4 8.4 0 0 1 0-16.8Z';
const hand = 'M12 12V6.4';

export const clockTick: Icon = /* @__PURE__ */ defineIcon({
  name: 'Clock Tick',
  label: 'Tick',
  description: 'The dial breathes in, then the hand ticks forward and settles.',
  states: ['idle', 'ticking'],
  preview: 'ticking',
  art: (style) =>
    part(
      'dial',
      12,
      12,
      style === 'solid'
        ? fill(dial, primary)
        : (style === 'duotone' ? duotoneFill(dial) : '') + stroke(dial, 1.75),
    ) +
    part(
      'hand',
      12,
      12,
      stroke(hand, 1.75, style === 'solid' ? colorTokens.surface : primary),
    ),
  rest: {
    idle: { dial: { sx: 1, sy: 1 }, hand: { rotate: 0 } },
    ticking: { dial: { sx: 1, sy: 1 }, hand: { rotate: 30 } },
  },
  motion: {
    ticking: {
      duration: 460,
      tracks: {
        dial: [
          [0, { sx: 1, sy: 1 }],
          [0.14, { sx: 0.96, sy: 0.96 }],
          [0.5, { sx: 1.03, sy: 1.03 }],
          [0.72, { sx: 0.99, sy: 0.99 }],
          [1, { sx: 1, sy: 1 }],
        ],
        hand: [
          [0, { rotate: 0 }],
          [0.14, { rotate: -12 }],
          [0.44, { rotate: 38 }],
          [0.62, { rotate: 26 }],
          [0.8, { rotate: 32 }],
          [1, { rotate: 30 }],
        ],
      },
      cues: [[0.4, 'wood', 460, 0.72, { effectUrl: '/sounds/clock-tick.mp3' }]],
    },
    idle: {
      duration: 300,
      tracks: {
        dial: [[0, { sx: 1, sy: 1 }], [1, { sx: 1, sy: 1 }]],
        hand: [
          [0, { rotate: 30 }],
          [0.7, { rotate: -6 }],
          [1, { rotate: 0 }],
        ],
      },
      cues: [],
    },
  },
});

export default clockTick;
