import { fill, part, pulse, silhouette, stroke, colorTokens, type Icon } from '../icon';
import { defineIcon } from '../icon';

const { primary: p, surface } = colorTokens;
const ribbon =
  'M7.4 3.4h9.2a2.25 2.25 0 0 1 2.25 2.25v13.2c0 .85-.9 1.34-1.58.88l-4.72-3.19a.98.98 0 0 0-1.1 0l-4.72 3.19c-.68.46-1.58-.03-1.58-.88V5.65A2.25 2.25 0 0 1 7.4 3.4Z';
const star =
  'M11.58 6.8a.46.46 0 0 1 .84 0l.94 2.01 2.2.26a.46.46 0 0 1 .26.8l-1.63 1.51.42 2.18a.46.46 0 0 1-.68.49L12 12.97l-1.93 1.08a.46.46 0 0 1-.68-.49l.42-2.18-1.63-1.51a.46.46 0 0 1 .26-.8l2.2-.26z';
export const bookmark: Icon = /* @__PURE__ */ defineIcon({
  name: 'Bookmark',
  label: 'Paper fold',
  description: 'A soft ribbon with a star that appears when saved.',
  states: ['unsaved', 'saved'],
  preview: 'saved',
  art: (style) =>
    part(
      'ribbon',
      12,
      4,
      [
        silhouette(style, ribbon) + (style === 'solid' ? stroke(ribbon, 1.75) : ''),
        part(
          'crease',
          12,
          9,
          stroke('M9.05 8.5h5.9m-5.9 3.25h3.4', 1.75, style === 'solid' ? surface : p),
        ),
        part(
          'star',
          12,
          10.5,
          style === 'outline'
            ? stroke(
                'M12 6.9l1.15 2.5 2.73.34-2.02 1.88.52 2.7L12 13l-2.38 1.32.52-2.7-2.02-1.88 2.73-.34Z',
                1.75,
              )
            : fill(star, style === 'solid' ? surface : p),
          0,
        ),
      ].join(''),
    ),
  rest: { saved: { star: { opacity: 1 }, crease: { opacity: 0 } } },
  motion: {
    saved: {
      duration: 435,
      tracks: {
        ribbon: [
          [0, {}],
          [0.11, { y: -1, sx: 1.03, sy: 0.93 }],
          [0.25, { y: 1.75, sx: 0.89, sy: 1.12 }],
          [0.48, { y: -0.7, sx: 1.06, sy: 0.91 }],
          [1, {}],
        ],
        star: [
          [0, { opacity: 0, sx: 0.35, sy: 0.35 }],
          [0.23, { opacity: 0, sx: 0.35, sy: 0.35 }],
          [0.48, { opacity: 1, sx: 1.22, sy: 1.22, rotate: -12 }],
          [0.71, { opacity: 1, sx: 0.94, sy: 0.94, rotate: 4 }],
          [1, { opacity: 1 }],
        ],
        crease: [
          [0, { opacity: 1 }],
          [0.35, { opacity: 0 }],
          [1, { opacity: 0 }],
        ],
      },
      cues: [
        [
          0.109,
          'paper',
          240,
          0.95,
          { effectUrl: ['/sounds/bookmark-save.mp3', '/sounds/bookmark-save-2.mp3'] },
        ],
      ],
    },
    unsaved: {
      duration: 360,
      tracks: {
        ribbon: pulse(1.06, 0.88),
        star: [
          [0, { opacity: 1 }],
          [0.32, { opacity: 0, y: 2, sx: 0.6, sy: 0.6 }],
          [1, { opacity: 0 }],
        ],
        crease: [
          [0, { opacity: 0 }],
          [0.48, { opacity: 1 }],
          [1, { opacity: 1 }],
        ],
      },
      cues: [
        [
          0.071,
          'paper',
          188,
          0.88,
          { effectUrl: ['/sounds/bookmark-remove.mp3', '/sounds/bookmark-remove-2.mp3'] },
        ],
      ],
    },
  },
});
export default bookmark;
