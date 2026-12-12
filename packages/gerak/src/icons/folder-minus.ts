import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const folderMinus: Icon = /* @__PURE__ */ defineIcon({
  name: 'Folder Minus',
  label: 'Remove folder',
  description: 'The folder body cushions while the minus bar snaps across.',
  states: ['idle', 'remove'],
  preview: 'remove',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return part(
      'folder',
      12,
      12,
      silhouette(
        style,
        'M4 7a2 2 0 0 1 2-2h3.5l2 2H18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z',
      ) + part('minus', 12, 13, stroke('M9.5 13h5', 1.75, ink)),
    );
  },
  motion: {
    remove: {
      duration: 480,
      tracks: {
        folder: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        minus: [
          [0, {}],
          [0.24, { sx: 0.7 }],
          [0.58, { sx: 1.15 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 380, 0.72, { effectUrl: '/sounds/folder-minus.mp3' }]],
    },
  },
});

export default folderMinus;
