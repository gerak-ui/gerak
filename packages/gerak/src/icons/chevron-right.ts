import { defineIcon, duotoneFill, part, stroke, type Icon } from '../icon';

const wedge = 'M5.75 9.25 12 15.25l6.25-6-1.8-1.75L12 11.75 7.55 7.5Z';

export const chevronRight: Icon = /* @__PURE__ */ defineIcon({
  name: 'Chevron Right',
  label: 'Felt flip',
  description:
    'Two hinged arms flex as the rightward chevron flips cleanly between closed and open.',
  states: ['closed', 'open'],
  preview: 'open',
  art: (style) => {
    const width = style === 'solid' ? 2.7 : 1.75;
    return `<g transform="rotate(-90 12 12)">${part(
      'chevron',
      12,
      12,
      (style === 'duotone' ? duotoneFill(wedge) : '') +
        part('left-arm', 12, 15.25, stroke('M5.75 9.25 12 15.25', width)) +
        part('right-arm', 12, 15.25, stroke('M18.25 9.25 12 15.25', width)),
    )}</g>`;
  },
  rest: {
    open: {
      chevron: { rotate: 180 },
    },
  },
  motion: {
    open: {
      duration: 380,
      tracks: {
        chevron: [
          [0, { rotate: 0 }],
          [0.12, { y: 1.1, rotate: -6 }],
          [0.48, { y: -0.5, rotate: 194 }],
          [0.74, { y: 0.15, rotate: 176 }],
          [1, { rotate: 180 }],
        ],
        'left-arm': [
          [0, {}],
          [0.16, { rotate: 11 }],
          [0.56, { rotate: -5 }],
          [0.8, { rotate: 1.5 }],
          [1, {}],
        ],
        'right-arm': [
          [0, {}],
          [0.16, { rotate: -11 }],
          [0.56, { rotate: 5 }],
          [0.8, { rotate: -1.5 }],
          [1, {}],
        ],
      },
      cues: [
        [
          0.055,
          'switch',
          420,
          0.74,
          { effectUrl: ['/sounds/chevron-down.mp3', '/sounds/chevron-down-2.mp3'] },
        ],
      ],
    },
    closed: {
      duration: 360,
      tracks: {
        chevron: [
          [0, { rotate: 180 }],
          [0.12, { y: -1.0, rotate: 186 }],
          [0.48, { y: 0.5, rotate: -12 }],
          [0.74, { y: -0.15, rotate: 3 }],
          [1, { rotate: 0 }],
        ],
        'left-arm': [
          [0, {}],
          [0.16, { rotate: 10 }],
          [0.56, { rotate: -4.5 }],
          [0.8, { rotate: 1 }],
          [1, {}],
        ],
        'right-arm': [
          [0, {}],
          [0.16, { rotate: -10 }],
          [0.56, { rotate: 4.5 }],
          [0.8, { rotate: -1 }],
          [1, {}],
        ],
      },
      cues: [
        [
          0.055,
          'switch',
          340,
          0.7,
          { effectUrl: ['/sounds/chevron-down-2.mp3', '/sounds/chevron-down.mp3'] },
        ],
      ],
    },
  },
});

export default chevronRight;
