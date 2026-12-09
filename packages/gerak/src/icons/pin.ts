import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const head =
  'M7.5 5.2c0-1.4 1.3-2.3 4.5-2.3s4.5.9 4.5 2.3c0 1.15-.7 1.9-1.7 2.4l.55 4.3 1.4 1.2c.7.6.3 1.7-.65 1.7H7.9c-.95 0-1.35-1.1-.65-1.7l1.4-1.2.55-4.3C8.2 7.1 7.5 6.35 7.5 5.2Z';
export const pin: Icon = defineIcon({
  name: 'Pin',
  label: 'Soft landing',
  description: 'A pushpin plants its point and its cap wobbles to rest.',
  states: ['idle', 'plant'],
  preview: 'plant',
  art: (style) =>
    part('point', 12, 14, stroke('M12 14.5v6.2', style === 'solid' ? 2.2 : 1.75)) +
    part(
      'head',
      12,
      14.5,
      silhouette(style, head) +
        (style === 'solid'
          ? stroke('M9.2 7.6h5.6', 1.4, colorTokens.surface)
          : stroke('M9.2 7.6h5.6', 1.75)),
    ),
  motion: {
    plant: {
      duration: 470,
      tracks: {
        point: [
          [0, {}],
          [0.12, { y: -1 }],
          [0.34, { y: 1.1 }],
          [0.58, { y: -0.2 }],
          [1, {}],
        ],
        head: [
          [0, {}],
          [0.12, { y: -1 }],
          [0.34, { y: 1.1, sy: 0.94 }],
          [0.45, { rotate: -7, y: 0.6 }],
          [0.65, { rotate: 3 }],
          [0.82, { rotate: -1 }],
          [1, {}],
        ],
      },
      cues: [[0.16, 'wood', 360, 0.72, { effectUrl: '/sounds/pin.mp3' }]],
    },
  },
});
export default pin;
