import { fill, part, pulse, silhouette, stroke, colorTokens, type Icon } from '../icon';
import { defineIcon } from '../icon';

const { primary: p } = colorTokens;
const rim =
  'M5.3 13.1h2.15c.5 0 .96.23 1.25.63l.93 1.27c.23.32.59.5.98.5h2.78c.39 0 .75-.18.98-.5l.93-1.27c.29-.4.75-.63 1.25-.63h2.15a2.05 2.05 0 0 1 2.05 2.05v3a2.75 2.75 0 0 1-2.75 2.75h-12a2.75 2.75 0 0 1-2.75-2.75v-3A2.05 2.05 0 0 1 5.3 13.1Z';
export const upload: Icon = /* @__PURE__ */ defineIcon({
  name: 'Upload',
  label: 'Lift and click',
  description: 'A springy tray and an arrow that rises and lands.',
  states: ['idle', 'uploading', 'done'],
  preview: 'done',
  art: (style) =>
    part(
      'tray',
      12,
      21,
      style === 'solid'
        ? fill(
            `${rim} M9.3 17.35h5.4a.9.9 0 0 1 0 1.8H9.3a.9.9 0 0 1 0-1.8Z`,
            p,
            'fill-rule="evenodd"',
          ) + stroke(rim, 1.5)
        : silhouette(style, rim) + stroke('M9.3 18.25h5.4', style === 'duotone' ? 1.25 : 1.75),
    ) +
    part(
      'arrow',
      12,
      9,
      style === 'solid'
        ? fill(
            'M10.8 11.76V7.68L9.43 9.01a1.16 1.16 0 1 1-1.62-1.66l3.36-3.28a1.19 1.19 0 0 1 1.66 0l3.36 3.28a1.16 1.16 0 0 1-1.62 1.66L13.2 7.68v4.08a1.2 1.2 0 1 1-2.4 0Z',
          )
        : stroke('M12 11.95V3.95m-3.85 3.8L12 3.95l3.85 3.8', style === 'duotone' ? 1.95 : 1.75),
    ),
  motion: {
    uploading: {
      duration: 400,
      tracks: {
        tray: pulse(),
        arrow: [
          [0, {}],
          [0.18, { y: 1.4, sy: 0.87 }],
          [0.5, { y: -2.2, sy: 1.13 }],
          [0.73, { y: -0.58 }],
          [1, {}],
        ],
      },
      cues: [[0.072, 'lift', 425, 0.9]],
    },
    done: {
      duration: 475,
      tracks: {
        tray: [
          [0, {}],
          [0.18, { sy: 0.82, sx: 1.065 }],
          [0.42, { sy: 1.06 }],
          [0.73, { sy: 0.94 }],
          [1, {}],
        ],
        arrow: [
          [0, {}],
          [0.17, { y: 1.3, sy: 0.86 }],
          [0.4, { y: -2.2, sy: 1.12 }],
          [0.57, { y: -1.4 }],
          [0.73, { y: 0.42 }],
          [1, {}],
        ],
      },
      cues: [
        [0.078, 'lift', 376, 0.97, { effectUrl: '/sounds/upload.mp3' }],
        [0.347, 'wood', 560, 0.85],
      ],
    },
  },
});
export default upload;
