import { defineIcon, duotoneFill, part, stroke, type Icon } from '../icon';

const ring = 'M12 3.4a8.6 8.6 0 1 0 .01 0ZM12 5.6a6.4 6.4 0 1 1-.01 0Z';
const track = 'M17.3 17.3A7.5 7.5 0 1 1 12 4.5';
const arc = 'M15.52 5.38A7.5 7.5 0 0 1 19.17 14.19';

export const loader: Icon = /* @__PURE__ */ defineIcon({
  name: 'Loader',
  label: 'Airy orbit',
  description: 'A pill arc winds back and orbits the track while the ring breathes outward.',
  states: ['idle', 'spin'],
  preview: 'spin',
  art: (style) =>
    part(
      'track',
      12,
      12,
      (style === 'duotone' ? duotoneFill(ring, 0.28).replace('/>', ' fill-rule="evenodd"/>') : '') +
        stroke(track, style === 'solid' ? 2.35 : 1.75),
    ) +
    part('arc', 12, 12, stroke(arc, style === 'solid' ? 2.9 : style === 'duotone' ? 2.15 : 1.75)),
  motion: {
    spin: {
      duration: 540,
      tracks: {
        arc: [
          [0, {}],
          [0.13, { rotate: -22, sx: 0.96, sy: 0.96 }],
          [0.58, { rotate: 374, sx: 1.04, sy: 1.04 }],
          [0.78, { rotate: 356, sx: 0.99, sy: 0.99 }],
          [1, { rotate: 360 }],
        ],
        track: [
          [0, {}],
          [0.13, {}],
          [0.28, { rotate: -10, sx: 0.96, sy: 0.96 }],
          [0.54, { rotate: 6, sx: 1.08, sy: 1.08 }],
          [0.78, { rotate: -2, sx: 0.99, sy: 0.99 }],
          [1, {}],
        ],
      },
      cues: [[0.075, 'air', 440, 0.72, { effectUrl: '/sounds/loader.mp3' }]],
    },
  },
});

export default loader;
