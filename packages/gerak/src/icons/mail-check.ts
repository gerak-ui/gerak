import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const mailCheck: Icon = /* @__PURE__ */ defineIcon({
  name: 'Mail Check',
  label: 'Mail verified',
  description: 'The envelope cushions as a crisp checkmark pops at the corner.',
  states: ['idle', 'deliver'],
  preview: 'deliver',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'env',
        11.5,
        11.5,
        silhouette(
          style,
          'M4 7.5A1.5 1.5 0 0 1 5.5 6h12A1.5 1.5 0 0 1 19 7.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 15Z',
        ) + stroke('M4.5 7.5 11.5 12l7-4.5', 1.75, ink),
      ) + part('check', 17.5, 16.5, stroke('M15 16.5l1.6 1.6 3.2-3.2', 1.75))
    );
  },
  motion: {
    deliver: {
      duration: 520,
      tracks: {
        env: [
          [0, {}],
          [0.24, { sx: 0.95, sy: 0.95 }],
          [0.6, { sx: 1.03, sy: 1.03 }],
          [1, {}],
        ],
        check: [
          [0, {}],
          [0.24, { sx: 0.7, sy: 0.7 }],
          [0.58, { sx: 1.2, sy: 1.2 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 800, 0.72, { effectUrl: '/sounds/mail-check.mp3' }]],
    },
  },
});

export default mailCheck;
