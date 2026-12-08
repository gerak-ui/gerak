import { colorTokens, defineIcon, dot, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const funnel = 'M3.6 4.6h12.4l-4.6 5.5v7.1l-3.2 1.9v-9Z';
const funnelSolid =
  'M3.25 3.725h13.1a0.6 0.6 0 0 1 0.51 0.914l-4.75 5.68v6.25a0.6 0.6 0 0 1-0.28 0.51l-2.96 1.86a0.6 0.6 0 0 1-0.92-0.51v-8.11L3.2 4.64a0.6 0.6 0 0 1 0.05-0.915Z';
const bars = 'M18.2 6.4h3.2M18.2 12h3.2M18.2 17.6h3.2';

export const filter: Icon = /* @__PURE__ */ defineIcon({
  name: 'Filter',
  label: 'Funnel tilt',
  description: 'The funnel tilts as the slider bars shift out of step.',
  states: ['idle', 'shift'],
  preview: 'shift',
  art: (style) => {
    const funnelArt =
      style === 'solid'
        ? fill(funnelSolid, primary)
        : (style === 'duotone' ? duotoneFill(funnel, 0.3) : '') + stroke(funnel, 1.75);
    const thumb = (y: number) =>
      style === 'solid'
        ? fill(`M18.2 ${y - 1.15}h3.3a1.15 1.15 0 0 1 0 2.3h-3.3a1.15 1.15 0 0 1 0-2.3Z`, primary)
        : dot(18.2, y, primary, false);
    return (
      part('funnel', 12, 10, funnelArt) +
      part('bars', 19.8, 12, stroke(bars, 1.75)) +
      part('top', 18.2, 6.4, thumb(6.4)) +
      part('mid', 18.2, 12, thumb(12)) +
      part('low', 18.2, 17.6, thumb(17.6))
    );
  },
  motion: {
    shift: {
      duration: 560,
      tracks: {
        funnel: [
          [0, {}],
          [0.12, { rotate: -4.5 }],
          [0.32, { rotate: 3.2 }],
          [0.5, { rotate: -1.6 }],
          [0.68, { rotate: 0.7 }],
          [0.84, { rotate: -0.2 }],
          [1, {}],
        ],
        top: [
          [0, {}],
          [0.08, { y: -0.4 }],
          [0.34, { x: 1.3, y: -0.1 }],
          [0.56, { x: 1.0 }],
          [1, {}],
        ],
        mid: [
          [0, {}],
          [0.16, {}],
          [0.42, { x: -1.2 }],
          [0.64, { x: -0.85 }],
          [1, {}],
        ],
        low: [
          [0, {}],
          [0.24, {}],
          [0.5, { x: 1.05, y: 0.15 }],
          [0.72, { x: 0.9 }],
          [1, {}],
        ],
        bars: [
          [0, {}],
          [0.34, { sx: 1.04 }],
          [0.52, { sx: 0.985 }],
          [1, {}],
        ],
      },
      cues: [
        [0.32, 'wood', 380, 0.72, { effectUrl: '/sounds/filter.mp3' }],
        [0.34, 'switch', 640, 0.2],
        [0.5, 'switch', 720, 0.16],
      ],
    },
  },
});
export default filter;
