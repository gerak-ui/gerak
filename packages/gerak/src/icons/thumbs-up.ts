import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const hand =
  'M8.8 10.2 11.6 6c.55-.85.7-1.75.75-2.8.04-.7.72-1.12 1.35-.85 1.6.7 1.95 2.05 1.3 4.5l-.5 1.8h3.1c1.5 0 2.35 1.05 2 2.5l-1.5 6.15a2.6 2.6 0 0 1-2.55 2H9.4c-.7 0-1.3-.25-1.8-.7';
const cuff = 'M4 10.2h3.4v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z';
export const thumbsUp: Icon = defineIcon({
  name: 'Thumbs Up',
  label: 'Thumb pop',
  description: 'A hand lifts into a thumbs-up while the cuff catches up.',
  states: ['idle', 'approve'],
  preview: 'approve',
  art: (style) =>
    part('cuff', 5.4, 16, silhouette(style, cuff)) +
    part(
      'hand',
      8.5,
      18,
      style === 'solid'
        ? silhouette(style, hand + 'Z') + stroke('M8.4 10.2v8.9', 1.75, colorTokens.surface)
        : stroke(hand + 'Z', 1.75),
    ),
  motion: {
    approve: {
      duration: 450,
      tracks: {
        hand: [
          [0, {}],
          [0.12, { rotate: -8, y: 0.7 }],
          [0.34, { y: -2, rotate: 8, sx: 1.04 }],
          [0.57, { y: 0.25, rotate: -2 }],
          [1, {}],
        ],
        cuff: [
          [0, {}],
          [0.24, {}],
          [0.43, { y: -0.7, rotate: 3 }],
          [0.65, { y: 0.1, rotate: -1 }],
          [1, {}],
        ],
      },
      cues: [
        [
          0.153,
          'wood',
          340,
          0.7,
          { effectUrl: ['/sounds/thumbs-up.mp3', '/sounds/thumbs-up-2.mp3'] },
        ],
      ],
    },
  },
});
export default thumbsUp;
