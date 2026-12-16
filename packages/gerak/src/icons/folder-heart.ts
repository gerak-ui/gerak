import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const folderHeart: Icon = /* @__PURE__ */ defineIcon({
  name: 'Folder Favorite',
  label: 'Love folder',
  description: 'The folder lifts lightly as the heart emblem pulses inside.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('folder', 12, 12.5, silhouette(style, 'M3.5 6.5h6l2 2h9v10.5h-17z')) +
      part(
        'heart',
        12,
        14,
        stroke(
          'M12 16.5s-3-1.8-3-3.6a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 1.8-3 3.6-3 3.6z',
          1.75,
          ink,
        ),
      )
    );
  },
  motion: {
    pop: {
      duration: 520,
      tracks: {
        folder: [
          [0, {}],
          [0.22, { y: 0.6, sy: 0.95 }],
          [0.58, { y: -0.6, sy: 1.03 }],
          [1, {}],
        ],
        heart: [
          [0, {}],
          [0.22, { sx: 0.8, sy: 0.8 }],
          [0.58, { sx: 1.24, sy: 1.24 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'lift', 620, 0.5, { effectUrl: '/sounds/folder-heart.mp3' }]],
    },
  },
});

export default folderHeart;
