import { defineIcon, duotoneFill, part, stroke, type Icon } from '../icon';

const upper = 'M10.9 8.6l2.2-2.2a4.25 4.25 0 0 1 6 6l-2.3 2.3a4.25 4.25 0 0 1-5.5.45';
const lower = 'M13.1 15.4l-2.2 2.2a4.25 4.25 0 0 1-6-6l2.3-2.3a4.25 4.25 0 0 1 5.5-.45';
const upperClosed = 'M10.9 8.6l2.2-2.2a4.25 4.25 0 0 1 6 6l-2.3 2.3a4.25 4.25 0 0 1-6-6Z';
const lowerClosed = 'M13.1 15.4l-2.2 2.2a4.25 4.25 0 0 1-6-6l2.3-2.3a4.25 4.25 0 0 1 6 6Z';
const upperBody =
  'M10.3 7.95 12.5 5.75a5.13 5.13 0 0 1 7.25 7.25l-2.3 2.3a5.13 5.13 0 0 1-6.63.54l1.03-1.42a3.38 3.38 0 0 0 4.36-.36l2.3-2.3a3.38 3.38 0 0 0-4.77-4.77l-2.2 2.2Z';
const lowerBody =
  'M13.7 16.05 11.5 18.25a5.13 5.13 0 0 1-7.25-7.25l2.3-2.3a5.13 5.13 0 0 1 6.63-.54l-1.03 1.42a3.38 3.38 0 0 0-4.36.36l-2.3 2.3a3.38 3.38 0 0 0 4.77 4.77l2.2-2.2Z';

export const link: Icon = defineIcon({
  name: 'Link',
  label: 'Chain catch',
  description: 'Two rounded links draw together and catch before easing apart.',
  states: ['idle', 'connect'],
  preview: 'connect',
  art: (style) =>
    part(
      'upper-link',
      14,
      9,
      style === 'solid'
        ? stroke(upperClosed, 2.8)
        : (style === 'duotone' ? duotoneFill(upperBody) : '') + stroke(upper, 1.75),
    ) +
    part(
      'lower-link',
      10,
      15,
      style === 'solid'
        ? stroke(lowerClosed, 2.8)
        : (style === 'duotone' ? duotoneFill(lowerBody) : '') + stroke(lower, 1.75),
    ),
  motion: {
    connect: {
      duration: 440,
      tracks: {
        'upper-link': [
          [0, {}],
          [0.12, { x: 0.7, y: -0.7 }],
          [0.31, { x: -1.1, y: 1.1, rotate: -4 }],
          [0.55, { x: 0.22, y: -0.22, rotate: 1.5 }],
          [1, {}],
        ],
        'lower-link': [
          [0, {}],
          [0.15, { x: -0.5, y: 0.5 }],
          [0.37, { x: 0.8, y: -0.8, rotate: 4 }],
          [0.61, { x: -0.15, y: 0.15, rotate: -1.3 }],
          [1, {}],
        ],
      },
      cues: [
        [0.136, 'switch', 430, 0.7, { effectUrl: ['/sounds/link.mp3', '/sounds/link-2.mp3'] }],
      ],
    },
  },
});
export default link;
