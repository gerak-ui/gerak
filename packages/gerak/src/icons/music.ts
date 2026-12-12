import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

export const music: Icon = /* @__PURE__ */ defineIcon({
  name: 'Music',
  label: 'Note bounce',
  description: 'The beamed eighth notes bounce together in an upbeat cadence.',
  states: ['idle', 'play'],
  preview: 'play',
  art: (style) => {
    return part(
      'notes',
      12,
      12,
      stroke('M9 17V6.5l10-2v10.5', 1.75) +
        silhouette(style, 'M5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z') +
        silhouette(style, 'M15 15a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z'),
    );
  },
  motion: {
    play: {
      duration: 520,
      tracks: {
        notes: [
          [0, {}],
          [0.22, { y: 0.8, rotate: -5 }],
          [0.56, { y: -1.8, rotate: 5 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 780, 0.72, { effectUrl: '/sounds/music.mp3' }]],
    },
  },
});

export default music;
