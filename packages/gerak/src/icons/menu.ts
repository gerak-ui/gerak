import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary } = colorTokens;

const bar = (y: number, x0 = 4.2, x1 = 19.8) => `M${x0} ${y}h${x1 - x0}`;
const smallBar = (y: number, x0 = 4.2, x1 = 19.8) =>
  `M${x0} ${y - 1.5}h${x1 - x0}a1.5 1.5 0 0 1 0 3h${-(x1 - x0)}a1.5 1.5 0 0 1 0-3Z`;

const top = { y: 6.6, line: bar(6.6), solid: smallBar(6.6) };
const mid = { y: 12, line: bar(12), solid: smallBar(12) };
const low = { y: 17.4, line: bar(17.4), solid: smallBar(17.4) };

export const menu: Icon = /* @__PURE__ */ defineIcon({
  name: 'Menu',
  label: 'Bar stagger',
  description: 'The three bars settle out of step, then line back up.',
  states: ['idle', 'open'],
  preview: 'open',
  art: (style) => {
    const barArt = (b: { line: string; solid: string }) =>
      style === 'solid'
        ? fill(b.solid, primary)
        : (style === 'duotone' ? duotoneFill(b.solid, 0.3) : '') + stroke(b.line, 1.75);
    return (
      part('top', 12, top.y, barArt(top)) +
      part('mid', 12, mid.y, barArt(mid)) +
      part('low', 12, low.y, barArt(low))
    );
  },
  motion: {
    open: {
      duration: 520,
      tracks: {
        top: [
          [0, {}],
          [0.16, { y: -0.5, sx: 0.8 }],
          [0.44, { y: -1.05 }],
          [0.66, { y: 0.14 }],
          [0.84, { y: -0.04 }],
          [1, {}],
        ],
        mid: [
          [0, {}],
          [0.16, { sx: 0.88 }],
          [0.44, {}],
          [0.66, { sx: 1.02 }],
          [0.84, { sx: 0.995 }],
          [1, {}],
        ],
        low: [
          [0, {}],
          [0.16, { y: 0.5, sx: 0.8 }],
          [0.44, { y: 1.05 }],
          [0.66, { y: -0.14 }],
          [0.84, { y: 0.04 }],
          [1, {}],
        ],
      },
      cues: [
        [0.44, 'wood', 520, 0.74, { effectUrl: '/sounds/menu.mp3' }],
        [0.5, 'wood', 700, 0.2],
      ],
    },
  },
});

export default menu;
