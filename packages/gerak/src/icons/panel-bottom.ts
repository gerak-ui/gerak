import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const panelBottom: Icon = /* @__PURE__ */ defineIcon({
  name: 'Panel Bottom',
  label: 'Toggle drawer',
  description: 'The bottom panel divider slides upward and settles cleanly.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('frame', 12, 12, silhouette(style, 'M4.5 5h15v14h-15z')) +
      part('bar', 12, 15, stroke('M4.5 15h15', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 500,
      tracks: {
        frame: [
          [0, {}],
          [0.24, { sy: 0.96 }],
          [0.6, { sy: 1.03 }],
          [1, {}],
        ],
        bar: [
          [0, {}],
          [0.22, { y: 1.2 }],
          [0.58, { y: -1.4 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 560, 0.5, { effectUrl: '/sounds/panel-bottom.mp3' }]],
    },
  },
});

export default panelBottom;
