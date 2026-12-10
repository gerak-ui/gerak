import { defineIcon, duotoneFill, part, stroke, type Icon } from '../icon';

export const logOut: Icon = defineIcon({
  name: 'Log Out',
  label: 'Exit',
  description: 'An arrow slides out of a soft door frame and the frame follows.',
  states: ['idle', 'exit'],
  preview: 'exit',
  art: (style) =>
    part(
      'frame',
      5.5,
      12,
      (style === 'duotone'
        ? duotoneFill('M12 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5v-2H7V6h5Z')
        : '') + stroke('M12 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5', style === 'solid' ? 2.5 : 1.75),
    ) +
    part(
      'arrow',
      15,
      12,
      stroke('M10 12h10m-3.5-3.5L20 12l-3.5 3.5', style === 'solid' ? 2.5 : 1.75),
    ),
  motion: {
    exit: {
      duration: 470,
      tracks: {
        arrow: [
          [0, {}],
          [0.12, { x: -2, sx: 0.93 }],
          [0.36, { x: 1.4, sx: 1.08 }],
          [0.52, { x: 2.1, opacity: 0 }],
          [0.54, { x: -1.5, opacity: 0 }],
          [0.76, { x: 0.2, opacity: 1 }],
          [1, {}],
        ],
        frame: [
          [0, {}],
          [0.3, {}],
          [0.46, { sx: 1.12, sy: 0.92 }],
          [0.68, { sx: 0.97, sy: 1.04 }],
          [0.84, { sx: 1.01 }],
          [1, {}],
        ],
      },
      cues: [
        [0.17, 'air', 450, 0.6, { effectUrl: ['/sounds/log-in.mp3', '/sounds/log-in-2.mp3'] }],
      ],
    },
  },
});
export default logOut;
