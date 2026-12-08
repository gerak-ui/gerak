import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const { primary: p } = colorTokens;
const cone =
  'M4.2 9.5h4.2l8.4-4.1v13.2l-8.4-4.1H4.2a1.5 1.5 0 0 1-1.5-1.5V11a1.5 1.5 0 0 1 1.5-1.5Z';
const handle = 'M8.65 14.62 10.05 19.2q.45 1.35 1.8.95l.4-.1q1.35-.45.95-1.8L12 16.25';
const flareNear = 'M19.1 9.2q2.2 2.8 0 5.6';
const flareFar = 'M21.3 7q4 5 0 10';

export const megaphone: Icon = /* @__PURE__ */ defineIcon({
  name: 'Megaphone',
  label: 'Announce',
  description: 'The cone tilts forward and sends out a soft burst that ripples after it.',
  states: ['idle', 'announce'],
  preview: 'announce',
  art: (style) =>
    part(
      'cone',
      8.4,
      12,
      silhouette(style, cone) +
        stroke('M8.4 9.5v5', style === 'duotone' ? 1.25 : 1.75, p) +
        part('handle', 8.65, 14.62, stroke(handle, 1.75, p)),
    ) +
    part('wave-near', 19, 12, stroke(flareNear, style === 'duotone' ? 1.45 : 1.75, p), 0) +
    part('wave-far', 21, 12, stroke(flareFar, style === 'duotone' ? 1.45 : 1.75, p), 0),
  motion: {
    announce: {
      duration: 440,
      tracks: {
        cone: [
          [0, {}],
          [0.12, { rotate: -5, x: -0.2 }],
          [0.31, { rotate: 7, x: 0.65 }],
          [0.48, { rotate: -2.5, x: -0.15 }],
          [0.72, { rotate: 0.8 }],
          [1, {}],
        ],
        handle: [
          [0, {}],
          [0.28, { rotate: -2 }],
          [0.45, { rotate: 3 }],
          [0.7, { rotate: -0.8 }],
          [1, {}],
        ],
        'wave-near': [
          [0, { opacity: 0, sx: 0.75 }],
          [0.3, { opacity: 0, sx: 0.75 }],
          [0.4, { opacity: 1, sx: 1 }],
          [0.63, { opacity: 0, sx: 1.18 }],
          [1, { opacity: 0 }],
        ],
        'wave-far': [
          [0, { opacity: 0, sx: 0.7 }],
          [0.4, { opacity: 0, sx: 0.7 }],
          [0.51, { opacity: 0.82, sx: 1 }],
          [0.75, { opacity: 0, sx: 1.22 }],
          [1, { opacity: 0 }],
        ],
      },
      cues: [[0.136, 'air', 420, 0.82, { effectUrl: '/sounds/megaphone.mp3' }]],
    },
  },
});

export default megaphone;
