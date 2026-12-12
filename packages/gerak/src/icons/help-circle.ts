import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const helpCircle: Icon = /* @__PURE__ */ defineIcon({
  name: 'Help Circle',
  label: 'Question tilt',
  description: 'The question mark tilts playfully inside the cushioned circle.',
  states: ['idle', 'ask'],
  preview: 'ask',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('ring', 12, 12, silhouette(style, 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z')) +
      part(
        'mark',
        12,
        12,
        stroke('M9.8 9.5a2.3 2.3 0 1 1 3.2 2.1c-.7.3-1 .8-1 1.6v.6', 1.75, ink) +
          dot(12, 16.5, ink, style !== 'outline'),
      )
    );
  },
  motion: {
    ask: {
      duration: 520,
      tracks: {
        ring: [
          [0, {}],
          [0.24, { sx: 0.95, sy: 0.95 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        mark: [
          [0, {}],
          [0.24, { rotate: -10 }],
          [0.58, { rotate: 8 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 620, 0.56, { effectUrl: '/sounds/help-circle.mp3' }]],
    },
  },
});

export default helpCircle;
