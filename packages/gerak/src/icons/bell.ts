import { fill, part, silhouette, stroke, colorTokens, type Icon } from '../icon';
import { defineIcon } from '../icon';

const { primary: p } = colorTokens;
const clapper = 'M9.55 17.85h4.9v.45a2.45 2.45 0 0 1-4.9 0Z';
const seam = 'M6.69 14.75c1.61.31 3.4.46 5.31.46s3.7-.15 5.31-.46';
const dome =
  'M12 5.35c3.46 0 5.48 2.27 5.72 5.43l.14 1.65c.11 1.29.64 2.29 1.57 3.18.69.66.4 1.62-.51 1.87-1.93.53-4.29.79-6.92.79s-4.99-.26-6.92-.79c-.91-.25-1.2-1.21-.51-1.87.93-.89 1.46-1.89 1.57-3.18l.14-1.65C6.52 7.62 8.54 5.35 12 5.35Z';
const domeSolid =
  'M12 4.7c3.8 0 6.18 2.53 6.46 6l.14 1.68c.1 1.22.73 2.16 1.75 3.13.83.79.45 1.9-.65 2.16-2.18.52-4.77.6-7.7.6s-5.52-.08-7.7-.6c-1.1-.26-1.48-1.37-.65-2.16 1.02-.97 1.65-1.91 1.75-3.13l.14-1.68C5.82 7.23 8.2 4.7 12 4.7Z';
export const bell: Icon = /* @__PURE__ */ defineIcon({
  name: 'Bell',
  label: 'Brass ring',
  description: 'A crown-led swing with a little brass clapper.',
  states: ['idle', 'ring'],
  preview: 'ring',
  art: (style) =>
    part(
      'dome',
      12,
      4,
      [
        part(
          'clapper',
          12,
          16,
          style === 'duotone'
            ? fill(clapper)
            : style === 'solid'
              ? fill(
                  'M9.85 19.85h4.3a.45.45 0 0 1 .43.58 2.7 2.7 0 0 1-5.16 0 .45.45 0 0 1 .43-.58Z',
                )
              : stroke('M9.7 18.45a2.35 2.35 0 0 0 4.6 0', 1.75),
        ),
        style === 'solid'
          ? fill('M9.8 6V4.25a2.2 2.2 0 1 1 4.4 0V6Z')
          : stroke('M10.65 5.6V4.25a1.35 1.35 0 1 1 2.7 0V5.6', 1.75),
        style === 'solid' ? fill(domeSolid) : silhouette(style, dome),
        style === 'duotone'
          ? stroke(`M8.9 11.1c.13-1.2.72-2.09 1.64-2.55 ${seam}`, 1.25)
          : style === 'outline'
            ? stroke(seam, 1.75)
            : '',
      ].join(''),
    ) +
    part(
      'wave-left',
      5,
      9,
      stroke('M4.2 5.85A6.35 6.35 0 0 0 2.55 9.95', style === 'duotone' ? 1.45 : 1.75, p),
      0,
    ) +
    part(
      'wave-right',
      19,
      9,
      stroke('M19.8 5.85a6.35 6.35 0 0 1 1.65 4.1', style === 'duotone' ? 1.45 : 1.75, p),
      0,
    ),
  motion: {
    ring: {
      duration: 650,
      tracks: {
        dome: [
          [0, {}],
          [0.06, { rotate: 5 }],
          [0.16, { rotate: -21 }],
          [0.38, { rotate: 16 }],
          [0.58, { rotate: -9 }],
          [0.77, { rotate: 4 }],
          [0.92, { rotate: -1.2 }],
          [1, {}],
        ],
        clapper: [
          [0, {}],
          [0.13, { rotate: 18 }],
          [0.18, { rotate: -20 }],
          [0.32, { rotate: -11 }],
          [0.42, { rotate: 22 }],
          [0.62, { rotate: -12 }],
          [0.82, { rotate: 5 }],
          [1, {}],
        ],
        'wave-left': [
          [0, { opacity: 0 }],
          [0.13, { opacity: 0, x: 1 }],
          [0.18, { opacity: 1, x: -1 }],
          [0.46, { opacity: 0, x: -1.8 }],
          [1, { opacity: 0 }],
        ],
        'wave-right': [
          [0, { opacity: 0 }],
          [0.36, { opacity: 0, x: -1 }],
          [0.42, { opacity: 1, x: 1 }],
          [0.67, { opacity: 0, x: 1.8 }],
          [1, { opacity: 0 }],
        ],
      },
      cues: [
        [0.108, 'brass', 880, 0.93, { effectUrl: '/sounds/bell.mp3' }],
        [0.265, 'brass', 880, 0.43],
      ],
    },
  },
});
export default bell;
