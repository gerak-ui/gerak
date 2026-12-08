import { colorTokens, defineIcon, fill, part, silhouette, stroke, type Icon } from '../icon';

const bin = 'M5.8 10.1 7 18.2Q7.35 20.7 9.9 20.7h4.2q2.55 0 2.9-2.5l1.2-8.1';
const binSolid =
  'M6.17 9.22h11.66q1.4 0 1.19 1.4l-1.15 7.72q-.47 3.24-3.77 3.24H9.9q-3.3 0-3.77-3.24l-1.15-7.72q-.21-1.4 1.19-1.4Z';
const slots = 'M9.7 12.3l.45 5.05m4.15-5.05-.45 5.05';
const slotsSolid =
  'M8.81 12.38a.9.9 0 0 1 1.79-.16l.45 5.05a.9.9 0 0 1-1.79.16Zm4.59-.16a.9.9 0 0 1 1.79.16l-.45 5.05a.9.9 0 0 1-1.79-.16Z';
const lid = 'M3.85 6.95q.5-.85 1.85-.85h12.6q1.35 0 1.85.85';
const lidSolid =
  'M3.08 6.5q.76-1.28 2.62-1.28h12.6q1.86 0 2.62 1.28a.88.88 0 0 1-.77 1.33H3.85a.88.88 0 0 1-.77-1.33Z';
const handle = 'M9.25 5.55v-.6q0-1.97 1.97-1.97h1.56q1.97 0 1.97 1.97v.6';

export const trash: Icon = /* @__PURE__ */ defineIcon({
  name: 'Trash',
  label: 'Cushioned tin lid',
  description: 'The bin lid lands with a cushioned thock, tips up on the rebound, and settles.',
  states: ['idle', 'drop'],
  preview: 'drop',
  art: (style) =>
    part(
      'bin',
      12,
      20.7,
      style === 'solid'
        ? fill(binSolid + slotsSolid, colorTokens.primary, 'fill-rule="evenodd"')
        : silhouette(style, bin) + stroke(slots, style === 'duotone' ? 1.45 : 1.75),
    ) +
    part(
      'lid',
      19.9,
      6.5,
      part('handle', 12, 5.6, stroke(handle, 1.75)) +
        (style === 'solid' ? fill(lidSolid) : stroke(lid, 1.75)),
    ),
  motion: {
    drop: {
      duration: 440,
      tracks: {
        lid: [
          [0, {}],
          [0.09, { rotate: 12, y: -0.35 }],
          [0.2, { y: 1.47 }],
          [0.41, { rotate: 17, y: -0.04 }],
          [0.64, { rotate: 3, y: 0.48 }],
          [0.78, { rotate: 5 }],
          [1, {}],
        ],
        handle: [
          [0, {}],
          [0.2, {}],
          [0.27, { sy: 0.71, rotate: -6 }],
          [0.46, { sy: 1.1, rotate: 3 }],
          [1, {}],
        ],
        bin: [
          [0, {}],
          [0.2, {}],
          [0.28, { sx: 1.09, sy: 0.89, rotate: 3 }],
          [0.47, { sx: 0.965, sy: 1.04, rotate: -2 }],
          [0.73, { rotate: 0.7 }],
          [1, {}],
        ],
      },
      cues: [[0.088, 'wood', 142, 0.87, { effectUrl: '/sounds/trash.mp3' }]],
    },
  },
});

export default trash;
