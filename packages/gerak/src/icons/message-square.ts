import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const messageSquare: Icon = /* @__PURE__ */ defineIcon({
  name: 'Message Box',
  label: 'New message',
  description: 'The square chat bubble pops upward with its text lines.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return part(
      'bubble',
      12,
      12,
      silhouette(style, 'M4.5 5.5h15v10.5H8.5L4.5 19.5z') +
        stroke('M8.5 9.5h7M8.5 12.5h4.5', 1.75, ink),
    );
  },
  motion: {
    pop: {
      duration: 500,
      tracks: {
        bubble: [
          [0, {}],
          [0.22, { sy: 0.92, sx: 1.06, y: 0.6 }],
          [0.58, { sy: 1.05, sx: 0.97, y: -0.6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'lift', 600, 0.5, { effectUrl: '/sounds/message-square.mp3' }]],
    },
  },
});

export default messageSquare;
