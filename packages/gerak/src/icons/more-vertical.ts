import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const disc = (y: number) => `M12 ${y - 2.45}a2.45 2.45 0 1 0 .01 0Z`;
const art = (style: 'duotone' | 'outline' | 'solid', y: number) =>
  style === 'solid'
    ? fill(disc(y), colorTokens.primary)
    : (style === 'duotone' ? duotoneFill(disc(y)) : '') + stroke(disc(y), 1.75);

export const moreVertical: Icon = defineIcon({
  name: 'More vertical',
  label: 'Felt pips',
  description: 'Three vertical pips press and spring outward in sequence.',
  states: ['idle', 'menu'],
  preview: 'menu',
  art: (style) =>
    part('top', 12, 5.85, art(style, 5.85)) +
    part('middle', 12, 12, art(style, 12)) +
    part('bottom', 12, 18.15, art(style, 18.15)),
  motion: {
    menu: {
      duration: 620,
      tracks: {
        top: [
          [0, {}],
          [0.1, { x: -0.4, sx: 0.86 }],
          [0.3, { x: 1.15, sx: 1.1 }],
          [0.48, { x: -0.12 }],
          [1, {}],
        ],
        middle: [
          [0, {}],
          [0.16, { x: -0.44, sx: 0.84 }],
          [0.42, { x: 1.5, sx: 1.12 }],
          [0.62, { x: -0.14 }],
          [1, {}],
        ],
        bottom: [
          [0, {}],
          [0.28, { x: -0.4, sx: 0.86 }],
          [0.56, { x: 1.05, sx: 1.08 }],
          [0.76, { x: -0.1 }],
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
export default moreVertical;
