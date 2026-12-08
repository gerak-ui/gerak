import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const head = 'M12 3.1a4.15 4.15 0 1 0 0.01 0Z';
const shoulders = 'M4.15 20.9c0-3.86 3.51-6.55 7.85-6.55s7.85 2.69 7.85 6.55Z';

export const user: Icon = /* @__PURE__ */ defineIcon({
  name: 'User',
  label: 'Head nod',
  description: 'The head nods and the shoulders settle a beat behind it.',
  states: ['idle', 'hello'],
  preview: 'hello',
  art: (style) => {
    const headArt =
      style === 'solid'
        ? fill(head, primary)
        : (style === 'duotone' ? duotoneFill(head, 0.3) : '') + stroke(head, 1.75);
    const shouldersArt =
      style === 'solid'
        ? fill(shoulders, primary)
        : (style === 'duotone' ? duotoneFill(shoulders, 0.3) : '') + stroke(shoulders, 1.75);
    return part('head', 12, 7.25, headArt) + part('shoulders', 12, 20.9, shouldersArt);
  },
  motion: {
    hello: {
      duration: 560,
      tracks: {
        head: [
          [0, {}],
          [0.12, { y: -0.4, sy: 1.03 }],
          [0.32, { y: 1.15, sy: 0.95, rotate: -2.5 }],
          [0.5, { y: -0.3, sy: 1.02, rotate: 1.1 }],
          [0.68, { y: 0.14, rotate: -0.4 }],
          [0.84, { y: -0.03 }],
          [1, {}],
        ],
        shoulders: [
          [0, {}],
          [0.3, { sy: 1.008 }],
          [0.44, { sy: 0.95, y: 0.34 }],
          [0.6, { sy: 1.025, y: -0.1 }],
          [0.76, { sy: 0.996, y: 0.02 }],
          [1, {}],
        ],
      },
      cues: [
        [0.179, 'wood', 430, 0.72, { effectUrl: '/sounds/user.mp3' }],
        [0.235, 'wood', 300, 0.22],
      ],
    },
  },
});
export default user;
