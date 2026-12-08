import { colorTokens, defineIcon, dot, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const disc = 'M12 3.15a8.85 8.85 0 1 0 0.01 0Z';
const hook = 'M8.95 8.55a3.05 3.05 0 1 1 4.05 2.9c-.72.3-1.12.8-1.12 1.55v1.05';
const dotY = 16.6;

export const help: Icon = /* @__PURE__ */ defineIcon({
  name: 'Help',
  label: 'Question nod',
  description: 'The question mark nods while its dot taps a beat later.',
  states: ['idle', 'ask'],
  preview: 'ask',
  art: (style) => {
    const discArt =
      style === 'solid'
        ? fill(disc, primary)
        : (style === 'duotone' ? duotoneFill(disc, 0.3) : '') + stroke(disc, 1.75);
    const ink = style === 'solid' ? surface : primary;
    return (
      part('disc', 12, 12, discArt) +
      part('hook', 12, 12.6, stroke(hook, 1.75, ink)) +
      part('dot', 12, dotY, dot(12, dotY, ink, style === 'solid'))
    );
  },
  motion: {
    ask: {
      duration: 560,
      tracks: {
        disc: [
          [0, {}],
          [0.3, { sx: 1.008, sy: 1.008 }],
          [0.46, { sx: 1.045, sy: 0.955 }],
          [0.62, { sx: 0.985, sy: 1.015 }],
          [0.8, { sx: 1.003 }],
          [1, {}],
        ],
        hook: [
          [0, {}],
          [0.12, { rotate: -4, y: -0.2 }],
          [0.34, { rotate: 5.5, y: 0.1 }],
          [0.5, { rotate: -2.2 }],
          [0.66, { rotate: 0.9 }],
          [0.82, { rotate: -0.3 }],
          [1, {}],
        ],
        dot: [
          [0, {}],
          [0.3, {}],
          [0.42, { y: -0.55, sy: 1.08 }],
          [0.56, { y: 0.22, sy: 0.86 }],
          [0.7, { y: -0.08, sy: 1.03 }],
          [0.84, { y: 0.02 }],
          [1, {}],
        ],
      },
      cues: [
        [0.18, 'wood', 620, 0.7, { effectUrl: '/sounds/help.mp3' }],
        [0.31, 'wood', 880, 0.24],
      ],
    },
  },
});
export default help;
