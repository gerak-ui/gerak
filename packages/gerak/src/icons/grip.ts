import { defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const dots = (x: number) =>
  `M${x} 5a1.4 1.4 0 1 0 .01 0ZM${x} 10.6a1.4 1.4 0 1 0 .01 0ZM${x} 16.2a1.4 1.4 0 1 0 .01 0Z`;
const solidDots = (x: number) =>
  `M${x} 4.125a2.275 2.275 0 1 0 .01 0ZM${x} 9.725a2.275 2.275 0 1 0 .01 0ZM${x} 15.325a2.275 2.275 0 1 0 .01 0Z`;
const art = (style: 'duotone' | 'outline' | 'solid', x: number) =>
  style === 'solid'
    ? fill(solidDots(x))
    : (style === 'duotone' ? duotoneFill(dots(x)) : '') + stroke(dots(x), 1.75);
export const grip: Icon = defineIcon({
  name: 'Grip',
  label: 'Soft grab',
  description: 'Two columns pinch together and lift with a delayed follow-through.',
  states: ['idle', 'grab'],
  preview: 'grab',
  art: (style) => part('near', 8, 12, art(style, 8)) + part('far', 16, 12, art(style, 16)),
  motion: {
    grab: {
      duration: 470,
      tracks: {
        near: [
          [0, {}],
          [0.12, { x: 1.2, sx: 0.86, sy: 1.05 }],
          [0.38, { x: 1, y: -2.1, sx: 1.04, sy: 1.08, rotate: -4 }],
          [0.65, { x: 0.35, y: 0.25, sy: 0.92 }],
          [0.82, { y: -0.15 }],
          [1, {}],
        ],
        far: [
          [0, {}],
          [0.18, { x: -1.2, sx: 0.86, sy: 1.05 }],
          [0.49, { x: -0.9, y: -1.9, sx: 1.04, sy: 1.08, rotate: -3 }],
          [0.73, { x: -0.25, y: 0.2, sy: 0.93 }],
          [0.88, { y: -0.1 }],
          [1, {}],
        ],
      },
      cues: [[0.17, 'wood', 400, 0.55, { effectUrl: '/sounds/grip.mp3' }]],
    },
  },
});
export default grip;
