import { defineIcon, duotoneFill, part, stroke, type Icon } from '../icon';

const frame =
  'M18.5 13v4.1a1.9 1.9 0 0 1-1.9 1.9H6.9A1.9 1.9 0 0 1 5 17.1V7.4a1.9 1.9 0 0 1 1.9-1.9H11';
export const externalLink: Icon = defineIcon({
  name: 'External Link',
  label: 'Slip outward',
  description: 'An arrow slips through an open frame and returns.',
  states: ['idle', 'open'],
  preview: 'open',
  art: (style) =>
    part(
      'frame',
      5,
      19,
      (style === 'duotone'
        ? duotoneFill(
            'M5 8a2.5 2.5 0 0 1 2.5-2.5H11v3h4.5V13h3v3.5A2.5 2.5 0 0 1 16 19H7.5A2.5 2.5 0 0 1 5 16.5Z',
          )
        : '') + stroke(frame, style === 'solid' ? 2.5 : 1.75),
    ) + part('arrow', 14.5, 9.5, stroke('M10.5 13.5l8-8m-5 0h5v5', style === 'solid' ? 2.5 : 1.75)),
  motion: {
    open: {
      duration: 470,
      tracks: {
        arrow: [
          [0, {}],
          [0.12, { x: -1, y: 1 }],
          [0.38, { x: 1.8, y: -1.8 }],
          [0.65, { x: -0.2, y: 0.2 }],
          [1, {}],
        ],
        frame: [
          [0, {}],
          [0.3, {}],
          [0.46, { sx: 1.06, sy: 0.95 }],
          [0.7, { sx: 0.98, sy: 1.02 }],
          [1, {}],
        ],
      },
      cues: [
        [
          0.17,
          'air',
          510,
          0.6,
          { effectUrl: ['/sounds/external-link.mp3', '/sounds/external-link-2.mp3'] },
        ],
      ],
    },
  },
});
export default externalLink;
