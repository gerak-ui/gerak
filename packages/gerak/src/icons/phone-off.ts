import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const phoneOff: Icon = /* @__PURE__ */ defineIcon({
  name: 'Phone Off',
  label: 'Call silent',
  description: 'The handset recoils as the diagonal slash snaps across.',
  states: ['idle', 'decline'],
  preview: 'decline',
  art: (style) => {
    return (
      part(
        'handset',
        12,
        12,
        silhouette(
          style,
          'M6 4.5h3l1.2 3.2-1.6 1.4a11 11 0 0 0 4.3 4.3l1.4-1.6 3.2 1.2v3a1.6 1.6 0 0 1-1.6 1.6A12.8 12.8 0 0 1 4.4 6.1 1.6 1.6 0 0 1 6 4.5Z',
        ),
      ) + part('slash', 12, 12, stroke('M4.5 4.5l15 15', 1.75))
    );
  },
  motion: {
    decline: {
      duration: 500,
      tracks: {
        handset: [
          [0, {}],
          [0.26, { sx: 0.93, sy: 0.93 }],
          [0.64, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        slash: [
          [0, {}],
          [0.24, { sx: 0.78, sy: 0.78 }],
          [0.6, { sx: 1.1, sy: 1.1 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 320, 0.72, { effectUrl: '/sounds/phone-off.mp3' }]],
    },
  },
});

export default phoneOff;
