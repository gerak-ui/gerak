import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const downloadCloud: Icon = /* @__PURE__ */ defineIcon({
  name: 'Cloud Download',
  label: 'Fetch file',
  description: 'The download arrow drops cleanly downward out of the cloud.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'cloud',
        12,
        10,
        silhouette(
          style,
          'M6.5 15h11a3.8 3.8 0 0 0 .4-7.5 5.2 5.2 0 0 0-10-1A3.8 3.8 0 0 0 6.5 15z',
        ),
      ) + part('arrow', 12, 16.5, stroke('M12 12.5v6.5M9.5 16.5l2.5 2.5 2.5-2.5', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 520,
      tracks: {
        cloud: [
          [0, {}],
          [0.24, { y: -0.5, sy: 0.96 }],
          [0.6, { y: 0.4, sy: 1.03 }],
          [1, {}],
        ],
        arrow: [
          [0, {}],
          [0.22, { y: -1.4 }],
          [0.58, { y: 1.6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 580, 0.5, { effectUrl: '/sounds/download-cloud.mp3' }]],
    },
  },
});

export default downloadCloud;
