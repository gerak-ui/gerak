import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const layers2: Icon = /* @__PURE__ */ defineIcon({
  name: 'Layers Stack',
  label: 'Stack layers',
  description: 'Two stacked planes separate vertically and settle back neatly.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('top', 12, 9.5, silhouette(style, 'M12 4.5 20 9l-8 4.5L4 9z')) +
      part('bottom', 12, 15.5, stroke('M4 14l8 4.5L20 14', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 520,
      tracks: {
        top: [
          [0, {}],
          [0.22, { y: -1.4 }],
          [0.58, { y: 0.8 }],
          [1, {}],
        ],
        bottom: [
          [0, {}],
          [0.22, { y: 1 }],
          [0.58, { y: -0.5 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 600, 0.5, { effectUrl: '/sounds/layers-2.mp3' }]],
    },
  },
});

export default layers2;
