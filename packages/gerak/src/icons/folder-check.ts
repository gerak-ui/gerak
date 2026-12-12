import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

export const folderCheck: Icon = /* @__PURE__ */ defineIcon({
  name: 'Folder Check',
  label: 'Saved folder',
  description: 'The folder body cushions while a crisp checkmark pops into center.',
  states: ['idle', 'verify'],
  preview: 'verify',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'folder',
        12,
        12,
        silhouette(
          style,
          'M4 7a2 2 0 0 1 2-2h3.5l2 2H18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z',
        ),
      ) + part('check', 12, 13, stroke('M9.5 13l1.7 1.7 3.6-3.6', 1.75, ink))
    );
  },
  motion: {
    verify: {
      duration: 500,
      tracks: {
        folder: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.04, sy: 1.04 }],
          [1, {}],
        ],
        check: [
          [0, {}],
          [0.24, { sx: 0.72, sy: 0.72 }],
          [0.58, { sx: 1.18, sy: 1.18 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 800, 0.72, { effectUrl: '/sounds/folder-check.mp3' }]],
    },
  },
});

export default folderCheck;
