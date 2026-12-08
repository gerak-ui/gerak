import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const core = 'M12 5.55a6.45 6.45 0 1 0 0.01 0Z';
const rays =
  'M20.35 12h2M17.9 17.9l1.41 1.41M12 20.35v2M6.1 17.9l-1.41 1.41M3.65 12h-2M6.1 6.1 4.69 4.69M12 3.65v-2M17.9 6.1l1.41-1.41';
const sparkle =
  'M12 1.4Q12.6 3.65 14.85 4.25Q12.6 4.85 12 7.1Q11.4 4.85 9.15 4.25Q11.4 3.65 12 1.4Z';

export const sun: Icon = /* @__PURE__ */ defineIcon({
  name: 'Sun',
  label: 'Warm bloom',
  description: 'The sun pulls in and blooms while its rays lift off and a sparkle rides the rim.',
  states: ['idle', 'shine'],
  preview: 'shine',
  art: (style) => {
    const coreArt =
      style === 'outline'
        ? stroke(core, 1.75)
        : style === 'duotone'
          ? duotoneFill(core, 0.3) + stroke(core, 1.75)
          : fill(core, primary);
    return (
      part('core', 12, 12, coreArt) +
      part('rays', 12, 12, stroke(rays, 1.75)) +
      part(
        'glints',
        12,
        12,
        style === 'outline'
          ? stroke(sparkle, 1.75)
          : style === 'solid'
            ? fill(sparkle, surface)
            : fill(sparkle, primary),
        0,
      )
    );
  },
  motion: {
    shine: {
      duration: 640,
      tracks: {
        core: [
          [0, {}],
          [0.08, { sx: 1.03, sy: 1.03 }],
          [0.24, { sx: 0.86, sy: 0.86 }],
          [0.4, { sx: 1.2, sy: 1.2 }],
          [0.54, { sx: 0.96, sy: 0.96 }],
          [0.7, { sx: 1.06, sy: 1.06 }],
          [0.82, { sx: 0.99, sy: 0.99 }],
          [1, {}],
        ],
        rays: [
          [0, { sx: 0.72, sy: 0.72, opacity: 0 }],
          [0.1, { sx: 0.74, sy: 0.74, opacity: 1 }],
          [0.3, { sx: 0.88, sy: 0.88, opacity: 1 }],
          [0.42, { sx: 1.22, sy: 1.22 }],
          [0.56, { sx: 0.96, sy: 0.96 }],
          [0.72, { sx: 1.04, sy: 1.04 }],
          [0.86, { sx: 0.995, sy: 0.995 }],
          [1, {}],
        ],
        glints: [
          [0, { opacity: 0, rotate: -70 }],
          [0.28, { opacity: 0, rotate: -30 }],
          [0.4, { opacity: 1, rotate: 30 }],
          [0.66, { opacity: 1, rotate: 210 }],
          [0.86, { opacity: 0.5, rotate: 320 }],
          [1, { opacity: 0, rotate: 360 }],
        ],
      },
      cues: [
        [0.192, 'chime', 523, 0.78, { effectUrl: '/sounds/sun.mp3' }],
        [0.269, 'crystal', 1046, 0.24],
      ],
    },
  },
});
export default sun;
