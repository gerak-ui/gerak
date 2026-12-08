import {
  colorTokens,
  defineIcon,
  duotoneFill,
  fill,
  part,
  silhouette,
  stroke,
  type Icon,
} from '../icon';

const body =
  'M12 6.1C10.2 4.1 8.7 3.4 6.8 3.7 4.3 4 2.9 6 3 8.9c.2 4.5 5 7.1 8 10.9.5.7 1.5.7 2 0 3-3.8 7.8-6.4 8-10.9.1-2.9-1.3-4.9-3.8-5.2-1.9-.3-3.4.4-5.2 2.4Z';
const glint = 'M6.5 8.4c.2-.9.7-1.4 1.5-1.6';

export const heart: Icon = /* @__PURE__ */ defineIcon({
  name: 'Heart',
  label: 'Felted pop',
  description: 'A stitched felt heart compresses, pops up and blushes.',
  states: ['unliked', 'liked'],
  preview: 'liked',
  art: (style) =>
    part(
      'heart',
      12,
      12,
      (style === 'solid'
        ? fill(
            `${body} M7.66 6.2c-1.26.28-2.12 1.1-2.34 2.25a.875.875 0 0 0 1.72.33c.1-.5.47-.79 1-.9a.875.875 0 0 0-.38-1.68Z`,
            colorTokens.primary,
            'fill-rule="evenodd"',
          ) + stroke(body, 1.5)
        : silhouette(style, body) + stroke(glint, style === 'duotone' ? 1.35 : 1.75)) +
        part(
          'stitch',
          16,
          12,
          stroke(
            'M18 9.65l-.45.65m-.85 1.1-.55.62',
            style === 'outline' ? 1.75 : 1.25,
            style === 'solid' ? colorTokens.surface : colorTokens.primary,
          ),
        ) +
        part(
          'blush',
          12,
          12,
          style === 'duotone'
            ? duotoneFill(
                'M5 9.8c1.1 2.9 4.9 5.7 7 8.3 2.1-2.6 5.9-5.4 7-8.3-3.5 2-10.5 2-14 0Z',
                0.55,
              )
            : stroke(
                'M9.25 12.4q2.75 3.7 5.5 0',
                1.75,
                style === 'solid' ? colorTokens.surface : colorTokens.primary,
              ),
          0,
        ) +
        part(
          'pulse',
          19,
          6,
          stroke('M17.8 4.2l.6-1.55m1.8 3.15 1.45-.6', style === 'outline' ? 1.75 : 1.4),
          0,
        ),
    ),
  rest: { liked: { blush: { opacity: 1 } } },
  motion: {
    liked: {
      duration: 475,
      tracks: {
        heart: [
          [0, {}],
          [0.1, { sx: 1.08, sy: 0.79, y: 1.35, rotate: -7 }],
          [0.29, { sx: 0.98, sy: 1.15, y: -1.2, rotate: 5 }],
          [0.49, { sx: 1.055, sy: 0.94, y: 0.25, rotate: -2.5 }],
          [0.72, { sx: 0.985, sy: 1.025, y: -0.2, rotate: 1 }],
          [1, {}],
        ],
        stitch: [
          [0, {}],
          [0.15, { rotate: 6, y: -0.3 }],
          [0.39, { rotate: -9, y: 0.35 }],
          [0.66, { rotate: 3 }],
          [1, {}],
        ],
        pulse: [
          [0, { opacity: 0 }],
          [0.24, { opacity: 0, sx: 0.55, sy: 0.55 }],
          [0.38, { opacity: 1, x: 0.5, y: -0.25 }],
          [0.72, { opacity: 0, x: 0.95, y: -0.6 }],
          [1, { opacity: 0 }],
        ],
        blush: [
          [0, { opacity: 0 }],
          [0.18, { opacity: 0 }],
          [0.5, { opacity: 1, y: 0.25 }],
          [1, { opacity: 1 }],
        ],
      },
      cues: [[0.048, 'wood', 392, 0.82, { effectUrl: '/sounds/heart.mp3' }]],
    },
    unliked: {
      duration: 260,
      tracks: {
        heart: [
          [0, {}],
          [0.25, { sx: 1.06, sy: 0.88, y: 0.85, rotate: 3 }],
          [0.58, { sx: 0.97, sy: 1.04, rotate: -2 }],
          [1, {}],
        ],
        stitch: [
          [0, {}],
          [0.38, { rotate: -7 }],
          [0.66, { rotate: 2 }],
          [1, {}],
        ],
        blush: [
          [0, { opacity: 1 }],
          [0.58, { opacity: 0 }],
          [1, { opacity: 0 }],
        ],
      },
      cues: [[0.066, 'wood', 294, 0.55]],
    },
  },
});

export default heart;
