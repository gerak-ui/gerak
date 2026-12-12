import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const envelopeOpen: Icon = /* @__PURE__ */ defineIcon({
  name: 'Envelope Open',
  label: 'Flap open',
  description: 'The open envelope lifts its letter card cleanly upward.',
  states: ['idle', 'open'],
  preview: 'open',
  art: (style) => {
    return (
      part('top', 12, 7.5, stroke('M4 9.5 12 4l8 5.5', 1.75)) +
      part(
        'body',
        12,
        14.5,
        silhouette(style, 'M4 9.5l8 5 8-5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18Z'),
      )
    );
  },
  motion: {
    open: {
      duration: 520,
      tracks: {
        top: [
          [0, {}],
          [0.24, { y: -1.2 }],
          [0.6, { y: 0.4 }],
          [1, {}],
        ],
        body: [
          [0, {}],
          [0.24, { sx: 0.95, sy: 0.95 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'paper', 460, 0.56, { effectUrl: '/sounds/envelope-open.mp3' }]],
    },
  },
});

export default envelopeOpen;
