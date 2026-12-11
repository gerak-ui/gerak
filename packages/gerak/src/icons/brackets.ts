import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const frame = 'M4.5 6.5A2 2 0 0 1 6.5 4.5h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2Z';

export const brackets: Icon = /* @__PURE__ */ defineIcon({
  name: 'Brackets',
  label: 'Code snap',
  description: 'The angle brackets kick outward cleanly as the slash tilts in.',
  states: ['idle', 'snap'],
  preview: 'snap',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('frame', 12, 12, silhouette(style, frame)) +
      part('left', 8.5, 12, stroke('M10 9.5 7.5 12l2.5 2.5', 1.75, ink)) +
      part('slash', 12, 12, stroke('M12.8 8.8 11.2 15.2', 1.75, ink)) +
      part('right', 15.5, 12, stroke('M14 9.5 16.5 12 14 14.5', 1.75, ink))
    );
  },
  motion: {
    snap: {
      duration: 460,
      tracks: {
        frame: [
          [0, {}],
          [0.2, { sx: 0.94, sy: 0.94 }],
          [0.58, { sx: 1.04, sy: 1.04 }],
          [1, {}],
        ],
        left: [
          [0, {}],
          [0.22, { x: 0.8 }],
          [0.56, { x: -1.4 }],
          [1, {}],
        ],
        slash: [
          [0, {}],
          [0.24, { rotate: -10 }],
          [0.58, { rotate: 8 }],
          [1, {}],
        ],
        right: [
          [0, {}],
          [0.22, { x: -0.8 }],
          [0.56, { x: 1.4 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'switch', 680, 0.72, { effectUrl: '/sounds/brackets.mp3' }]],
    },
  },
});

export default brackets;
