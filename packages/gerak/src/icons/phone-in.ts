import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const phoneIn: Icon = /* @__PURE__ */ defineIcon({
  name: 'Phone In',
  label: 'Incoming call',
  description: 'The incoming arrow hops toward the cushioned handset.',
  states: ['idle', 'ring'],
  preview: 'ring',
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
      ) + part('arrow', 17.5, 6.5, stroke('M20 4l-5 5', 1.75) + stroke('M15 5v4h4', 1.75))
    );
  },
  motion: {
    ring: {
      duration: 520,
      tracks: {
        handset: [
          [0, {}],
          [0.24, { rotate: -6 }],
          [0.6, { rotate: 4 }],
          [1, {}],
        ],
        arrow: [
          [0, {}],
          [0.24, { x: 1.2, y: -1.2 }],
          [0.58, { x: -1.4, y: 1.4 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 680, 0.56, { effectUrl: '/sounds/phone-in.mp3' }]],
    },
  },
});

export default phoneIn;
