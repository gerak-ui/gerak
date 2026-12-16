import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const mapPin2: Icon = /* @__PURE__ */ defineIcon({
  name: 'Location Pin',
  label: 'Drop pin',
  description: 'The location pin drops briskly onto the ground ring with a bounce.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 19, stroke('M7.5 19h9', 1.75, colorTokens.primary)) +
      part(
        'pin',
        12,
        10.5,
        silhouette(
          style,
          'M12 4a5.5 5.5 0 0 0-5.5 5.5c0 4 5.5 8.5 5.5 8.5s5.5-4.5 5.5-8.5A5.5 5.5 0 0 0 12 4z',
        ) + dot(12, 9.5, ink, style !== 'outline'),
      )
    );
  },
  motion: {
    pop: {
      duration: 520,
      tracks: {
        ring: [
          [0, {}],
          [0.5, { sx: 1.15 }],
          [1, {}],
        ],
        pin: [
          [0, {}],
          [0.22, { y: -1.8 }],
          [0.56, { y: 1.2, sy: 0.93 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 500, 0.5, { effectUrl: '/sounds/map-pin-2.mp3' }]],
    },
  },
});

export default mapPin2;
