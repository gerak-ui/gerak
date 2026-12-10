import { defineIcon, duotoneFill, part, stroke, type Icon } from '../icon';

export const logIn: Icon = defineIcon({
  name: 'Log In',
  label: 'Enter',
  description: 'An arrow slides into a soft door frame and the frame follows.',
  states: ['idle', 'enter'],
  preview: 'enter',
  art: (style) =>
    part(
      'frame',
      18.5,
      12,
      (style === 'duotone'
        ? duotoneFill('M12 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5v-2h5V6h-5Z')
        : '') + stroke('M12 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5', style === 'solid' ? 2.5 : 1.75),
    ) +
    part(
      'arrow',
      9,
      12,
      stroke('M4 12h10m-3.5-3.5L14 12l-3.5 3.5', style === 'solid' ? 2.5 : 1.75),
    ),
  motion: {
    enter: {
      duration: 470,
      tracks: {
        arrow: [
          [0, {}],
          [0.12, { x: -1.4, sx: 0.94 }],
          [0.37, { x: 3.7, sx: 1.08 }],
          [0.52, { x: 5.2, opacity: 0 }],
          [0.54, { x: -2, opacity: 0 }],
          [0.76, { x: 0.3, opacity: 1 }],
          [1, {}],
        ],
        frame: [
          [0, {}],
          [0.3, {}],
          [0.45, { sx: 0.86, sy: 1.06 }],
          [0.67, { sx: 1.05, sy: 0.98 }],
          [0.84, { sx: 0.99 }],
          [1, {}],
        ],
      },
      cues: [
        [0.17, 'air', 450, 0.6, { effectUrl: ['/sounds/log-in.mp3', '/sounds/log-in-2.mp3'] }],
      ],
    },
  },
});
export default logIn;
