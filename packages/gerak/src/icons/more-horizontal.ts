import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary } = colorTokens;

// Three discs on a shared baseline. The middle one leads and its neighbours hop
// a beat behind with a smaller lift, so the row reads as one contained gesture.
const lead = 5.85;
const middle = 12;
const trail = 18.15;

const disc = (x: number) => `M${x} 9.55a2.45 2.45 0 1 0 .01 0Z`;

const art = (style: 'duotone' | 'outline' | 'solid', x: number) =>
  style === 'solid'
    ? fill(disc(x), primary)
    : style === 'duotone'
      ? duotoneFill(disc(x)) + stroke(disc(x), 1.75)
      : stroke(disc(x), 1.75);

export const moreHorizontal: Icon = /* @__PURE__ */ defineIcon({
  name: 'More Horizontal',
  label: 'Felt pips',
  description: 'The pips hop in sequence and the last one lands late.',
  states: ['idle', 'menu'],
  preview: 'menu',
  art: (style) =>
    part('lead', lead, 12, art(style, lead)) +
    part('middle', middle, 12, art(style, middle)) +
    part('trail', trail, 12, art(style, trail)),
  rest: {
    idle: {
      lead: { x: 0, y: 0, sx: 1, sy: 1 },
      middle: { x: 0, y: 0, sx: 1, sy: 1 },
      trail: { x: 0, y: 0, sx: 1, sy: 1 },
    },
    menu: {
      lead: { x: 0, y: 0, sx: 1, sy: 1 },
      middle: { x: 0, y: 0, sx: 1, sy: 1 },
      trail: { x: 0, y: 0, sx: 1, sy: 1 },
    },
  },
  motion: {
    menu: {
      duration: 620,
      tracks: {
        lead: [
          [0, {}],
          [0.1, { y: 0.4, sy: 0.86 }],
          [0.3, { y: -1.15, sy: 1.1 }],
          [0.48, { y: 0.12, sy: 0.97 }],
          [1, {}],
        ],
        middle: [
          [0, {}],
          [0.16, { y: 0.44, sy: 0.84 }],
          [0.42, { y: -1.5, sy: 1.12 }],
          [0.62, { y: 0.14, sy: 0.97 }],
          [1, {}],
        ],
        trail: [
          [0, {}],
          [0.28, { y: 0.4, sy: 0.86 }],
          [0.56, { y: -1.05, sy: 1.08 }],
          [0.76, { y: 0.1, sy: 0.97 }],
          [1, {}],
        ],
      },
      cues: [
        [0.14, 'wood', 460, 0.6],
        [0.36, 'wood', 540, 0.68],
        [0.58, 'wood', 620, 0.6, { effectUrl: '/sounds/more-horizontal.mp3' }],
      ],
    },
  },
});

export default moreHorizontal;
