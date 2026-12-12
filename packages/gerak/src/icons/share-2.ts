import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const share2: Icon = /* @__PURE__ */ defineIcon({
  name: 'Share Nodes',
  label: 'Node spread',
  description: 'The connected share nodes spring outward before settling.',
  states: ['idle', 'spread'],
  preview: 'spread',
  art: (style) => {
    return (
      part('links', 12, 12, stroke('M8.5 10.8l7-3.6M8.5 13.2l7 3.6', 1.75)) +
      part(
        'nodes',
        12,
        12,
        silhouette(style, 'M6.5 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5Z') +
          silhouette(style, 'M17.5 4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5Z') +
          silhouette(style, 'M17.5 15a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5Z'),
      )
    );
  },
  motion: {
    spread: {
      duration: 520,
      tracks: {
        links: [
          [0, {}],
          [0.24, { sx: 0.9 }],
          [0.6, { sx: 1.08 }],
          [1, {}],
        ],
        nodes: [
          [0, {}],
          [0.24, { sx: 0.88, sy: 0.88 }],
          [0.58, { sx: 1.1, sy: 1.1 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 500, 0.56, { effectUrl: '/sounds/share-2.mp3' }]],
    },
  },
});

export default share2;
