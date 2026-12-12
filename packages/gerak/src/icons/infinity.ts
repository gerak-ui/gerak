import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const loop =
  'M12 12C14.2 8.2 19.5 7.5 19.5 12C19.5 16.5 14.2 15.8 12 12C9.8 8.2 4.5 7.5 4.5 12C4.5 16.5 9.8 15.8 12 12Z';

export const infinity: Icon = /* @__PURE__ */ defineIcon({
  name: 'Infinity',
  label: 'Ribbon trace',
  description: 'A soft highlight ribbon glides continuously around the figure-eight loop.',
  states: ['idle', 'loop'],
  preview: 'loop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('loop', 12, 12, silhouette(style, loop)) +
      part('trace', 12, 12, stroke(loop, 1.75, ink, 'pathLength="100" stroke-dasharray="28 72"'), 0)
    );
  },
  motion: {
    loop: {
      duration: 620,
      tracks: {
        loop: [
          [0, {}],
          [0.22, { sx: 0.94, sy: 1.06 }],
          [0.58, { sx: 1.05, sy: 0.96 }],
          [1, {}],
        ],
        trace: [
          [0, { opacity: 0, dash: 0 }],
          [0.14, { opacity: 1, dash: -14 }],
          [0.82, { opacity: 1, dash: -86 }],
          [1, { opacity: 0, dash: -100 }],
        ],
      },
      cues: [[0.145, 'air', 440, 0.56, { effectUrl: '/sounds/infinity.mp3' }]],
    },
  },
});

export default infinity;
