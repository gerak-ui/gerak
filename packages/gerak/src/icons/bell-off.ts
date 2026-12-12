import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

export const bellOff: Icon = /* @__PURE__ */ defineIcon({
  name: 'Bell Off',
  label: 'Silence alerts',
  description: 'The bell recoils slightly as the diagonal slash snaps across.',
  states: ['idle', 'silence'],
  preview: 'silence',
  art: (style) => {
    return (
      part(
        'bell',
        12,
        12,
        silhouette(style, 'M6.5 15.5V11a5.5 5.5 0 0 1 11 0v4.5l1.5 1.5H5Z') +
          stroke('M10 19.5a2.2 2.2 0 0 0 4 0', 1.75),
      ) + part('slash', 12, 12, stroke('M4.5 4.5l15 15', 1.75))
    );
  },
  motion: {
    silence: {
      duration: 500,
      tracks: {
        bell: [
          [0, {}],
          [0.24, { rotate: -6, sx: 0.94, sy: 0.94 }],
          [0.6, { rotate: 3, sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        slash: [
          [0, {}],
          [0.24, { sx: 0.78, sy: 0.78 }],
          [0.58, { sx: 1.1, sy: 1.1 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 360, 0.72, { effectUrl: '/sounds/bell-off.mp3' }]],
    },
  },
});

export default bellOff;
