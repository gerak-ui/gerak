import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

export const messagePlus: Icon = /* @__PURE__ */ defineIcon({
  name: 'Message Plus',
  label: 'Compose bubble',
  description: 'The speech bubble cushions as a crisp plus mark pops inside.',
  states: ['idle', 'compose'],
  preview: 'compose',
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
      ) + part('plus', 12, 10.5, stroke('M12 8v5M9.5 10.5h5', 1.75, ink))
    );
  },
  motion: {
    compose: {
      duration: 500,
      tracks: {
        bubble: [
          [0, {}],
          [0.24, { sx: 0.94, sy: 0.94 }],
          [0.6, { sx: 1.04, sy: 1.04 }],
          [1, {}],
        ],
        plus: [
          [0, {}],
          [0.24, { sx: 0.72, sy: 0.72, rotate: -12 }],
          [0.58, { sx: 1.18, sy: 1.18, rotate: 6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'crystal', 720, 0.72, { effectUrl: '/sounds/message-plus.mp3' }]],
    },
  },
});

export default messagePlus;
