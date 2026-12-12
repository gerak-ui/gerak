import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const folderDown: Icon = /* @__PURE__ */ defineIcon({
  name: 'Folder Down',
  label: 'Download folder',
  description: 'The folder cushions while the download arrow drops inside.',
  states: ['idle', 'download'],
  preview: 'download',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return part(
      'folder',
      12,
      12,
      silhouette(
        style,
        'M4 7a2 2 0 0 1 2-2h3.5l2 2H18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z',
      ) + part('arrow', 12, 13, stroke('M12 11v5M9.8 13.8 12 16l2.2-2.2', 1.75, ink)),
    );
  },
  motion: {
    download: {
      duration: 500,
      tracks: {
        folder: [
          [0, {}],
          [0.24, { sx: 0.95, sy: 0.95 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        arrow: [
          [0, {}],
          [0.24, { y: -1.1 }],
          [0.58, { y: 1.5 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 440, 0.56, { effectUrl: '/sounds/folder-down.mp3' }]],
    },
  },
});

export default folderDown;
