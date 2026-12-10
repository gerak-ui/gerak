import { defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const pennant = 'M6.5 4.5c4-2.5 7 2.4 11 0v8c-4 2.4-7-2.5-11 0Z';
export const flag: Icon = defineIcon({
  name: 'Flag',
  label: 'Pennant ripple',
  description: 'A flag unfurls from its mast and ripples to a rest.',
  states: ['idle', 'wave'],
  preview: 'wave',
  art: (style) =>
    part(
      'mast',
      6.5,
      20,
      stroke('M6.5 4v16', style === 'solid' ? 2.5 : 1.75) +
        part(
          'pennant',
          6.5,
          4.5,
          style === 'solid'
            ? fill(pennant)
            : (style === 'duotone' ? duotoneFill(pennant) : '') + stroke(pennant, 1.75),
        ),
    ),
  motion: {
    wave: {
      duration: 520,
      tracks: {
        pennant: [
          [0, {}],
          [0.12, { sx: 0.82, rotate: -3 }],
          [0.35, { sx: 1.12, rotate: 4 }],
          [0.58, { sx: 0.96, rotate: -2 }],
          [1, {}],
        ],
        mast: [
          [0, {}],
          [0.3, {}],
          [0.46, { rotate: 3 }],
          [0.69, { rotate: -1 }],
          [1, {}],
        ],
      },
      cues: [[0.18, 'paper', 420, 0.6, { effectUrl: '/sounds/flag.mp3' }]],
    },
  },
});
export default flag;
