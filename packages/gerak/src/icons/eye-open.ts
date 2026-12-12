import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const eyeOpen: Icon = /* @__PURE__ */ defineIcon({
  name: 'Eye Open',
  label: 'Blink open',
  description: 'The eyelids blink softly while the iris dot pulses cleanly.',
  states: ['idle', 'blink'],
  preview: 'blink',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'lid',
        12,
        12,
        silhouette(style, 'M3.5 12s3.3-5.5 8.5-5.5 8.5 5.5 8.5 5.5-3.3 5.5-8.5 5.5S3.5 12 3.5 12Z'),
      ) + part('iris', 12, 12, dot(12, 12, ink, style !== 'outline'))
    );
  },
  motion: {
    blink: {
      duration: 500,
      tracks: {
        lid: [
          [0, {}],
          [0.22, { sy: 0.25 }],
          [0.58, { sy: 1.08 }],
          [1, {}],
        ],
        iris: [
          [0, {}],
          [0.22, { sy: 0.4 }],
          [0.58, { sx: 1.25, sy: 1.25 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'air', 500, 0.56, { effectUrl: '/sounds/eye-open.mp3' }]],
    },
  },
});

export default eyeOpen;
