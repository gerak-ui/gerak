import { colorTokens, defineIcon, fill, part, silhouette, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const back =
  'M3.85 8.2a2 2 0 0 1 2-2h3.6l1.75 2.1h7a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H5.85a2 2 0 0 1-2-2Z';
const tab = 'M5.85 6.2h3.6l1.75 2.1H5.85Z';
const flap = 'M3.85 11.3h16.3l-1.15 7.1a1.9 1.9 0 0 1-1.88 1.6H6.88a1.9 1.9 0 0 1-1.88-1.6Z';

export const folder: Icon = /* @__PURE__ */ defineIcon({
  name: 'Folder',
  label: 'Tab lift',
  description: 'The tab lifts and the front flap peeks open before settling flat.',
  states: ['idle', 'peek'],
  preview: 'peek',
  art: (style) =>
    part(
      'back',
      12,
      14.7,
      silhouette(style, back) + (style === 'solid' ? stroke(back, 1.75) : ''),
    ) +
    part(
      'tab',
      9.25,
      7.25,
      style === 'solid' ? fill(tab, primary) + stroke(tab, 1.75) : stroke(tab, 1.75),
    ) +
    part(
      'flap',
      12,
      20,
      style === 'solid'
        ? fill(flap, primary) + stroke(flap, 1.75) + stroke('M3.85 11.3h16.3', 1.75, surface)
        : silhouette(style, flap),
    ),
  motion: {
    peek: {
      duration: 540,
      tracks: {
        tab: [
          [0, {}],
          [0.1, { y: -0.55 }],
          [0.26, { y: -1.15, rotate: -3 }],
          [0.46, { y: -0.3, rotate: 1.4 }],
          [0.64, { y: -0.08 }],
          [1, {}],
        ],
        flap: [
          [0, {}],
          [0.16, {}],
          [0.34, { sy: 0.78, y: 0.32, rotate: -1.5 }],
          [0.52, { sy: 1.06, y: -0.08, rotate: 0.6 }],
          [0.72, { sy: 0.98 }],
          [1, {}],
        ],
        back: [
          [0, {}],
          [0.32, { sy: 0.99 }],
          [0.42, { sy: 1.018 }],
          [0.62, { sy: 0.996 }],
          [1, {}],
        ],
      },
      cues: [
        [0.26, 'paper', 300, 0.52],
        [0.38, 'wood', 420, 0.68, { effectUrl: '/sounds/folder.mp3' }],
      ],
    },
  },
});
export default folder;
