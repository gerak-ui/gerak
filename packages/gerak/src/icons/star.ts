import { colorTokens, defineIcon, fill, part, silhouette, stroke, type Icon } from '../icon';

const badge =
  'M11.49 4.57Q12 3.6 12.51 4.57L14.3 7.96Q14.81 8.93 15.9 9.12L19.67 9.77Q20.75 9.96 19.98 10.75L17.32 13.49Q16.55 14.28 16.71 15.37L17.25 19.15Q17.41 20.24 16.42 19.76L12.99 18.07Q12 17.58 11.01 18.07L7.58 19.76Q6.59 20.24 6.75 19.15L7.29 15.37Q7.45 14.28 6.68 13.49L4.02 10.75Q3.25 9.96 4.33 9.77L8.1 9.12Q9.19 8.93 9.7 7.96Z';
const badgeSolid =
  'M11.29 3.6Q12 2.25 12.71 3.6L14.51 7.01Q15.22 8.36 16.73 8.62L20.53 9.28Q22.03 9.54 20.97 10.64L18.28 13.4Q17.22 14.5 17.44 16.01L17.98 19.82Q18.2 21.34 16.83 20.66L13.37 18.96Q12 18.29 10.63 18.96L7.17 20.66Q5.8 21.34 6.02 19.82L6.56 16.01Q6.78 14.5 5.72 13.4L3.03 10.64Q1.97 9.54 3.47 9.28L7.27 8.62Q8.78 8.36 9.49 7.01Z';
const reflection =
  'M11.44 9.1q.41-.98.82 0l.53 1.25 1.38.55q1.07.43 0 .85l-1.38.55-.53 1.25q-.41.98-.82 0l-.53-1.25-1.38-.55q-1.07-.42 0-.85l1.38-.55Z';

export const star: Icon = /* @__PURE__ */ defineIcon({
  name: 'Star',
  label: 'Frosted glass plink',
  description: 'A frosted glass star springs up with a reflection that follows its wobble.',
  states: ['idle', 'shine'],
  preview: 'shine',
  art: (style) =>
    part(
      'badge',
      12,
      13,
      (style === 'solid' ? fill(badgeSolid) : silhouette(style, badge)) +
        part(
          'reflection',
          11.85,
          11.3,
          style === 'outline'
            ? stroke(
                'M11.85 9.35q.51 1.28 1.95 1.95-1.44.67-1.95 1.95-.51-1.28-1.95-1.95 1.44-.67 1.95-1.95Z',
                1.75,
              )
            : fill(reflection, style === 'solid' ? colorTokens.surface : colorTokens.primary),
        ),
    ),
  motion: {
    shine: {
      duration: 455,
      tracks: {
        badge: [
          [0, {}],
          [0.075, { y: 0.95, rotate: -10, sx: 1.07, sy: 0.81 }],
          [0.29, { y: -1.3, rotate: 13, sx: 0.96, sy: 1.14 }],
          [0.49, { y: 0.45, rotate: -7, sx: 1.045, sy: 0.92 }],
          [0.68, { y: -0.18, rotate: 3, sy: 1.03 }],
          [0.84, { rotate: -1 }],
          [1, {}],
        ],
        reflection: [
          [0, {}],
          [0.12, { sx: 0.64, sy: 0.64, opacity: 0.75 }],
          [0.42, { sx: 1.25, sy: 1.25, x: 0.6, y: -0.5, rotate: 35 }],
          [0.64, { sx: 0.88, sy: 0.88, x: -0.45, rotate: -9 }],
          [1, {}],
        ],
      },
      cues: [[0.034, 'crystal', 660, 0.82, { effectUrl: '/sounds/star.mp3' }]],
    },
  },
});

export default star;
