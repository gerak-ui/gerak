import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const bookmarkPlus: Icon = /* @__PURE__ */ defineIcon({
  name: 'Bookmark Add',
  label: 'Save bookmark',
  description: 'The bookmark ribbon hops as the plus mark snaps into place.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ribbon', 12, 12, silhouette(style, 'M6.5 4.5h11v15l-5.5-3.5-5.5 3.5z')) +
      part('plus', 12, 10.5, stroke('M12 8.5v4M10 10.5h4', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 500,
      tracks: {
        ribbon: [
          [0, {}],
          [0.22, { sy: 0.94, y: 0.6 }],
          [0.58, { sy: 1.05, y: -0.8 }],
          [1, {}],
        ],
        plus: [
          [0, {}],
          [0.22, { sx: 0.8, sy: 0.8 }],
          [0.58, { sx: 1.2, sy: 1.2 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'lift', 620, 0.5, { effectUrl: '/sounds/bookmark-plus.mp3' }]],
    },
  },
});

export default bookmarkPlus;
