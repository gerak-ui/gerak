import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const fileCopy: Icon = /* @__PURE__ */ defineIcon({
  name: 'File Copy',
  label: 'Duplicate page',
  description: 'The front document slides cleanly over the backing copy.',
  states: ['idle', 'duplicate'],
  preview: 'duplicate',
  art: (style) => {
    return (
      part('back', 9, 9, stroke('M5.5 15V5.5A1.5 1.5 0 0 1 7 4h6.5', 1.75)) +
      part(
        'front',
        13.5,
        13.5,
        silhouette(style, 'M8.5 7.5h6l4 4V19a1.5 1.5 0 0 1-1.5 1.5H10A1.5 1.5 0 0 1 8.5 19Z') +
          stroke('M14.5 7.5v4h4', 1.75),
      )
    );
  },
  motion: {
    duplicate: {
      duration: 500,
      tracks: {
        back: [
          [0, {}],
          [0.24, { x: -0.9, y: -0.9 }],
          [0.6, { x: 0.3, y: 0.3 }],
          [1, {}],
        ],
        front: [
          [0, {}],
          [0.24, { x: 0.9, y: 0.9 }],
          [0.6, { x: -0.3, y: -0.3 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'paper', 460, 0.56, { effectUrl: '/sounds/file-copy.mp3' }]],
    },
  },
});

export default fileCopy;
