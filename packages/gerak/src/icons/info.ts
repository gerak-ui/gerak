import { colorTokens, defineIcon, dot, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const disc = 'M12 3.15a8.85 8.85 0 1 0 0.01 0Z';
const dotY = 7.6;
const stem = 'M12 10.53v3.5';

export const info: Icon = /* @__PURE__ */ defineIcon({
  name: 'Info',
  label: 'Dot hop',
  description: 'The dot hops off its stem and lands back while the disc absorbs the bounce.',
  states: ['idle', 'note'],
  preview: 'note',
  art: (style) => {
    const discArt =
      style === 'solid'
        ? fill(disc, primary)
        : (style === 'duotone' ? duotoneFill(disc, 0.3) : '') + stroke(disc, 1.75);
    const markArt =
      style === 'solid'
        ? [
            dot(12, dotY, surface),
            `<path d="${stem}" fill="none" stroke="${surface}" stroke-width="1.75" stroke-linecap="round"/>`,
          ].join('')
        : dot(12, dotY, primary, false) + stroke(stem, 1.75);
    return part('disc', 12, 12, discArt) + part('mark', 12, dotY, markArt);
  },
  motion: {
    note: {
      duration: 520,
      tracks: {
        disc: [
          [0, {}],
          [0.26, { sx: 1.012, sy: 1.012 }],
          [0.42, { sx: 1.06, sy: 0.94 }],
          [0.56, { sx: 0.978, sy: 1.022 }],
          [0.72, { sx: 1.004, sy: 0.996 }],
          [1, {}],
        ],
        mark: [
          [0, {}],
          [0.12, { y: 0.32, sy: 0.9 }],
          [0.34, { y: -2.45, sy: 1.14 }],
          [0.5, { y: 0.44, sy: 0.82 }],
          [0.62, { y: -0.26, sy: 1.07 }],
          [0.76, { y: 0.07, sy: 0.98 }],
          [1, {}],
        ],
      },
      cues: [
        [0.26, 'wood', 720, 0.72, { effectUrl: '/sounds/info.mp3' }],
        [0.312, 'wood', 410, 0.2],
      ],
    },
  },
});
export default info;
