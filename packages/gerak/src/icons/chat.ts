import { colorTokens, defineIcon, dot, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const bubble =
  'M12 3.8c4.75 0 8.6 3.16 8.6 7.06 0 3.9-3.85 7.06-8.6 7.06a10.6 10.6 0 0 1-2.05-.2l-3.9 1.94a.62.62 0 0 1-.9-.62l.36-3.28C4.1 14.53 3.4 12.8 3.4 10.86 3.4 6.96 7.25 3.8 12 3.8Z';

export const chat: Icon = /* @__PURE__ */ defineIcon({
  name: 'Chat',
  label: 'Bubble pop',
  description: 'The bubble pops open and three typing dots answer in turn.',
  states: ['idle', 'typing'],
  preview: 'typing',
  art: (style) => {
    const ink = (x: number) =>
      style === 'outline'
        ? dot(x, 10.86, primary, false)
        : dot(x, 10.86, style === 'solid' ? surface : primary);
    return (
      part(
        'bubble',
        12,
        11,
        style === 'solid'
          ? fill(bubble, primary) + stroke(bubble, 1.45, primary)
          : (style === 'duotone' ? duotoneFill(bubble, 0.3) : '') + stroke(bubble, 1.75),
      ) +
      part('dot-a', 8.07, 10.86, ink(8.07)) +
      part('dot-b', 12, 10.86, ink(12)) +
      part('dot-c', 15.93, 10.86, ink(15.93))
    );
  },
  motion: {
    typing: {
      duration: 640,
      tracks: {
        bubble: [
          [0, { sx: 1.15, sy: 0.79, y: 0.8 }],
          [0.14, { sx: 1.11, sy: 0.84, y: 0.6 }],
          [0.36, { sx: 0.94, sy: 1.1, y: -0.9 }],
          [0.55, { sx: 1.045, sy: 0.965, y: 0.2 }],
          [0.73, { sx: 0.985, sy: 1.015 }],
          [1, {}],
        ],
        'dot-a': [
          [0, { y: 0 }],
          [0.22, { y: -1.15 }],
          [0.42, { y: 0 }],
          [1, {}],
        ],
        'dot-b': [
          [0, {}],
          [0.26, {}],
          [0.46, { y: -1.15 }],
          [0.66, { y: 0 }],
          [1, {}],
        ],
        'dot-c': [
          [0, {}],
          [0.46, {}],
          [0.66, { y: -1.15 }],
          [0.86, { y: 0 }],
          [1, {}],
        ],
      },
      cues: [[0.24, 'air', 520, 0.8, { effectUrl: '/sounds/chat.mp3' }]],
    },
  },
});

export default chat;
