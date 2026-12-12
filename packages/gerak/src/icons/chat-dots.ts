import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const chatDots: Icon = /* @__PURE__ */ defineIcon({
  name: 'Chat Dots',
  label: 'Dot bounce',
  description: 'Three dots hop inside the cushioned speech bubble.',
  states: ['idle', 'type'],
  preview: 'type',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'bubble',
        12,
        12,
        silhouette(
          style,
          'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H9.5L5.5 20v-3H6.5A2.5 2.5 0 0 1 4 14.5Z',
        ),
      ) +
      part('d1', 8.5, 10.5, dot(8.5, 10.5, ink, style !== 'outline')) +
      part('d2', 12, 10.5, dot(12, 10.5, ink, style !== 'outline')) +
      part('d3', 15.5, 10.5, dot(15.5, 10.5, ink, style !== 'outline'))
    );
  },
  motion: {
    type: {
      duration: 540,
      tracks: {
        bubble: [
          [0, {}],
          [0.24, { sx: 0.96, sy: 0.96 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        d1: [
          [0, {}],
          [0.22, { y: -1.8 }],
          [0.45, {}],
          [1, {}],
        ],
        d2: [
          [0, {}],
          [0.15, {}],
          [0.38, { y: -1.8 }],
          [0.62, {}],
          [1, {}],
        ],
        d3: [
          [0, {}],
          [0.3, {}],
          [0.55, { y: -1.8 }],
          [0.8, {}],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 620, 0.56, { effectUrl: '/sounds/chat-dots.mp3' }]],
    },
  },
});

export default chatDots;
