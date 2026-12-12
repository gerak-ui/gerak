import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const hardDisk: Icon = /* @__PURE__ */ defineIcon({
  name: 'Hard Disk',
  label: 'Disk blink',
  description: 'The drive enclosure settles while its status indicator blinks.',
  states: ['idle', 'active'],
  preview: 'active',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'bay',
        12,
        13,
        silhouette(style, 'M4 13.5h16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z') +
          stroke('M4 13.5 6.2 6.5A2 2 0 0 1 8.1 5h7.8a2 2 0 0 1 1.9 1.5L20 13.5', 1.75),
      ) +
      part(
        'leds',
        15.5,
        16.5,
        dot(14.5, 16.5, ink, style !== 'outline') + dot(17.2, 16.5, ink, style !== 'outline'),
      )
    );
  },
  motion: {
    active: {
      duration: 500,
      tracks: {
        bay: [
          [0, {}],
          [0.24, { y: 1.1 }],
          [0.6, { y: -0.4 }],
          [1, {}],
        ],
        leds: [
          [0, {}],
          [0.28, { sx: 1.3, sy: 1.3 }],
          [0.64, { sx: 0.85, sy: 0.85 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'switch', 440, 0.72, { effectUrl: '/sounds/hard-disk.mp3' }]],
    },
  },
});

export default hardDisk;
