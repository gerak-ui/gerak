import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary } = colorTokens;

const tray = 'M4.6 14.9v2.6a2.35 2.35 0 0 0 2.35 2.35h10.1a2.35 2.35 0 0 0 2.35-2.35v-2.6';
const trayBase =
  'M3.725 14.025h16.55v3.475a3.225 3.225 0 0 1-3.225 3.225H6.95a3.225 3.225 0 0 1-3.225-3.225Z';
const traySlot = 'M8.6 17.15h6.8a.9.9 0 0 1 0 1.8H8.6a.9.9 0 0 1 0-1.8Z';
const shaft = 'M12 3.9v9.2';
const head = 'M8.75 9.85 12 13.1l3.25-3.25';

export const download: Icon = /* @__PURE__ */ defineIcon({
  name: 'Download',
  label: 'Arrow drop',
  description: 'An arrow drops into the tray, which cushions it and settles.',
  states: ['idle', 'drop'],
  preview: 'drop',
  art: (style) => {
    const trayArt =
      style === 'solid'
        ? fill(trayBase + traySlot, primary, 'fill-rule="evenodd"')
        : (style === 'duotone' ? duotoneFill(tray, 0.3) : '') + stroke(tray, 1.75);
    return (
      part('tray', 12, 18, trayArt) +
      part('arrow', 12, 8.2, stroke(shaft, 1.75) + stroke(head, 1.75))
    );
  },
  motion: {
    drop: {
      duration: 520,
      tracks: {
        arrow: [
          [0, {}],
          [0.1, { y: -1.15 }],
          [0.38, { y: 1.55 }],
          [0.52, { y: 0.95 }],
          [0.66, { y: 1.2 }],
          [0.8, { y: 1.08 }],
          [1, {}],
        ],
        tray: [
          [0, {}],
          [0.36, {}],
          [0.44, { sy: 0.86, sx: 1.07 }],
          [0.6, { sy: 1.06, sx: 0.97 }],
          [0.74, { sy: 0.98 }],
          [1, {}],
        ],
      },
      cues: [
        [0.38, 'wood', 300, 0.8, { effectUrl: '/sounds/download.mp3' }],
        [0.44, 'air', 620, 0.18],
      ],
    },
  },
});
export default download;
