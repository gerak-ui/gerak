import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const crescent = 'M19.49 15.34A8.2 8.2 0 1 1 8.66 4.51A4.9 4.9 0 1 0 16.48 13.99Z';
const star =
  'M15.4 7.8Q15.61 9.19 17 9.4Q15.61 9.61 15.4 11Q15.19 9.61 13.8 9.4Q15.19 9.19 15.4 7.8Z';
const starOutline = 'M15.4 7.4Q15.8 9 17.4 9.4Q15.8 9.8 15.4 11.4Q15 9.8 13.4 9.4Q15 9 15.4 7.4';
const starLength = 12;

export const moon: Icon = /* @__PURE__ */ defineIcon({
  name: 'Moon',
  label: 'Night lantern',
  description: 'A crescent swings on its horn like a lantern while a small star lights up.',
  states: ['idle', 'night'],
  preview: 'night',
  art: (style) => {
    const crescentArt =
      style === 'outline'
        ? stroke(crescent, 1.75)
        : style === 'duotone'
          ? duotoneFill(crescent, 0.3) + stroke(crescent, 1.75)
          : fill(crescent, primary);
    const starArt =
      style === 'outline'
        ? stroke(starOutline, 1.75, primary, `stroke-dasharray="${starLength}"`)
        : fill(star, primary);
    return part('crescent', 8.2, 4.2, crescentArt) + part('star', 15.4, 9.4, starArt);
  },
  rest: { night: { star: { opacity: 1, dash: 0 } } },
  motion: {
    night: {
      duration: 680,
      tracks: {
        crescent: [
          [0, {}],
          [0.12, { rotate: 9, sy: 0.985 }],
          [0.28, { rotate: -7.5 }],
          [0.44, { rotate: 4.6 }],
          [0.6, { rotate: -2.6 }],
          [0.74, { rotate: 1.4 }],
          [0.86, { rotate: -0.6 }],
          [1, {}],
        ],
        star: [
          [0, { opacity: 0, rotate: -45, sx: 0.4, sy: 0.4, dash: starLength }],
          [0.34, { opacity: 0, rotate: 0, sx: 0.45, sy: 0.45, dash: starLength }],
          [0.42, { opacity: 1, rotate: 0, sx: 0.65, sy: 0.65, dash: starLength }],
          [0.58, { opacity: 1, rotate: 0, sx: 1.1, sy: 1.1, dash: 0 }],
          [0.7, { opacity: 1, sx: 1.4, sy: 1.4 }],
          [0.84, { opacity: 1, sx: 0.92, sy: 0.92 }],
          [1, { opacity: 1, sx: 1, sy: 1 }],
        ],
      },
      cues: [
        [0.0816, 'chime', 659, 0.7, { effectUrl: '/sounds/moon.mp3' }],
        [0.3944, 'crystal', 1568, 0.24],
      ],
    },
  },
});
export default moon;
