import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const { primary } = colorTokens;
const handset =
  'M6.1 4.8c1-.7 2.4-.45 3.1.55l1.2 1.8c.65 1 .45 2.3-.5 3.05l-.9.72a11 11 0 0 0 4.05 4.05l.72-.9c.75-.95 2.05-1.15 3.05-.5l1.8 1.2c1 .7 1.25 2.1.55 3.1l-.55.8c-.7 1-2.05 1.45-3.2 1.05-5.7-1.8-9.85-5.95-11.65-11.65-.4-1.15.05-2.5 1.05-3.2Z';
const waveNear = 'M17.2 6.4c1.25.4 2.15 1.3 2.55 2.55';
const waveFar = 'M18.5 4.1c2.25.7 3.75 2.25 4.45 4.5';

export const phone: Icon = /* @__PURE__ */ defineIcon({
  name: 'Phone',
  label: 'Ring once',
  description: 'The handset rocks into a single warm ring pulse, then settles quietly.',
  states: ['idle', 'ring'],
  preview: 'ring',
  art: (style) =>
    part('handset', 12, 12, silhouette(style, handset)) +
    part('wave-near', 18, 8, stroke(waveNear, style === 'duotone' ? 1.4 : 1.75, primary), 0) +
    part('wave-far', 20.5, 6.3, stroke(waveFar, style === 'duotone' ? 1.4 : 1.75, primary), 0),
  motion: {
    ring: {
      duration: 520,
      tracks: {
        handset: [
          [0, {}],
          [0.1, { rotate: -5, y: 0.1 }],
          [0.22, { rotate: -9, y: 0.25 }],
          [0.32, { rotate: 9, y: -0.15, sx: 1.03 }],
          [0.44, { rotate: 5, y: -0.1 }],
          [0.58, { rotate: -4, y: 0.05 }],
          [0.76, { rotate: 1.2 }],
          [0.9, { rotate: -0.3 }],
          [1, {}],
        ],
        'wave-near': [
          [0, { opacity: 0, sx: 0.8 }],
          [0.32, { opacity: 0, sx: 0.8 }],
          [0.36, { opacity: 1, sx: 1 }],
          [0.58, { opacity: 0, sx: 1.15 }],
          [1, { opacity: 0 }],
        ],
        'wave-far': [
          [0, { opacity: 0, sx: 0.8 }],
          [0.4, { opacity: 0, sx: 0.8 }],
          [0.45, { opacity: 0.82, sx: 1 }],
          [0.68, { opacity: 0, sx: 1.18 }],
          [1, { opacity: 0 }],
        ],
      },
      cues: [[0.1664, 'brass', 659, 0.62, { effectUrl: '/sounds/phone.mp3' }]],
    },
  },
});

export default phone;
