import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const phoneOut: Icon = /* @__PURE__ */ defineIcon({
  name: 'Phone Out',
  label: 'Outgoing call',
  description: 'The outgoing arrow launches cleanly away from the handset.',
  states: ['idle', 'dial'],
  preview: 'dial',
  art: (style) => {
    return (
      part(
        'handset',
        10,
        14,
        silhouette(
          style,
          'M6 5h3l1.2 3.2-1.6 1.4a11 11 0 0 0 4.3 4.3l1.4-1.6 3.2 1.2v3a1.6 1.6 0 0 1-1.6 1.6A12.8 12.8 0 0 1 4.4 6.6 1.6 1.6 0 0 1 6 5Z',
        ),
      ) + part('arrow', 17.5, 6.5, stroke('M15 9l5-5', 1.75) + stroke('M16 4h4v4', 1.75))
    );
  },
  motion: {
    dial: {
      duration: 520,
      tracks: {
        handset: [
          [0, {}],
          [0.24, { rotate: -5 }],
          [0.6, { rotate: 4 }],
          [1, {}],
        ],
        arrow: [
          [0, {}],
          [0.24, { x: -1, y: 1 }],
          [0.58, { x: 1.6, y: -1.6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 640, 0.56, { effectUrl: '/sounds/phone-out.mp3' }]],
    },
  },
});

export default phoneOut;
