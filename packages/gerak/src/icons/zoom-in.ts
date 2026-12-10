import { defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const lens = 'M10 3.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13Z';
const ring =
  'M10 2.6a7.4 7.4 0 1 1 0 14.8 7.4 7.4 0 0 1 0-14.8ZM10 4.4a5.6 5.6 0 1 0 0 11.2 5.6 5.6 0 0 0 0-11.2Z';
export const zoomIn: Icon = defineIcon({
  name: 'Zoom In',
  label: 'Magnify',
  description: 'A magnifier pushes forward as its plus mark grows.',
  states: ['idle', 'zoom'],
  preview: 'zoom',
  art: (style) =>
    part(
      'lens',
      16,
      16,
      (style === 'solid'
        ? fill(ring, undefined, 'fill-rule="evenodd"')
        : (style === 'duotone' ? duotoneFill(lens) : '') + stroke(lens, 1.75)) +
        stroke('M14.7 14.7 20.5 20.5', style === 'solid' ? 2.5 : 1.75) +
        part('mark', 10, 10, stroke('M7.5 10h5M10 7.5v5', style === 'solid' ? 2 : 1.75)),
    ),
  motion: {
    zoom: {
      duration: 470,
      tracks: {
        lens: [
          [0, {}],
          [0.12, { x: 0.5, y: 0.5, rotate: 7, sx: 0.94, sy: 0.94 }],
          [0.38, { x: -0.45, y: -0.45, rotate: -7, sx: 1.07, sy: 1.07 }],
          [0.66, { x: 0.1, y: 0.1, rotate: 2, sx: 0.98, sy: 0.98 }],
          [0.83, { rotate: -0.5 }],
          [1, {}],
        ],
        mark: [
          [0, {}],
          [0.3, {}],
          [0.49, { sx: 1.35, sy: 1.35 }],
          [0.72, { sx: 0.96, sy: 0.96 }],
          [1, {}],
        ],
      },
      cues: [
        [
          0.17,
          'crystal',
          520,
          0.55,
          { effectUrl: ['/sounds/zoom-in.mp3', '/sounds/zoom-in-2.mp3'] },
        ],
      ],
    },
  },
});
export default zoomIn;
