import { circle, part, pulse, silhouette, stroke, colorTokens, type Icon } from '../icon';
import { defineIcon } from '../icon';

const { primary: p, surface } = colorTokens;
export const toggle: Icon = /* @__PURE__ */ defineIcon({
  name: 'Toggle',
  label: 'Mechanical click',
  description: 'A soft, weighted thumb lands in either detent.',
  states: ['off', 'on'],
  preview: 'on',
  art: (style) =>
    part(
      'track',
      12,
      12,
      silhouette(
        style,
        style === 'solid'
          ? 'M8 5.45h8a6.55 6.55 0 0 1 0 13.1H8a6.55 6.55 0 0 1 0-13.1Z'
          : 'M8 6.15h8a5.85 5.85 0 0 1 0 11.7H8a5.85 5.85 0 0 1 0-11.7Z',
      ) +
        (style === 'duotone' ? stroke('M15.3 12h1.9', 1.55) : '') +
        part(
          'thumb',
          8,
          12,
          (style === 'outline'
            ? stroke('M10.65 12a2.65 2.65 0 1 1-5.3 0 2.65 2.65 0 0 1 5.3 0Z', 1.75)
            : circle(8, 12, style === 'duotone' ? 3.72 : 3.6, style === 'duotone' ? p : surface)) +
            (style === 'duotone' ? circle(8, 12, 0.82, surface) : '') +
            part(
              'indicator',
              8,
              12,
              stroke(
                style === 'duotone' ? 'M8 10.55v2.9' : 'M8 11.25v1.5',
                style === 'duotone' ? 1.65 : 1.75,
                style === 'duotone' ? surface : p,
              ),
              0,
            ),
        ),
    ),
  rest: { on: { thumb: { x: 8 }, indicator: { opacity: 1 } } },
  motion: {
    on: {
      duration: 290,
      tracks: {
        track: pulse(1.045, 0.94),
        thumb: [
          [0, {}],
          [0.11, { x: -0.22, sx: 0.93, sy: 1.05 }],
          [0.47, { x: 8.35, sx: 0.92, sy: 1.08 }],
          [0.68, { x: 7.84, sx: 1.035, sy: 0.97 }],
          [1, { x: 8 }],
        ],
        indicator: [
          [0, { opacity: 0 }],
          [0.36, { opacity: 0 }],
          [0.65, { opacity: 1 }],
          [1, { opacity: 1 }],
        ],
      },
      cues: [
        [
          0.131,
          'switch',
          475,
          0.98,
          { effectUrl: ['/sounds/toggle-on.mp3', '/sounds/toggle-on-2.mp3'] },
        ],
      ],
    },
    off: {
      duration: 285,
      tracks: {
        track: pulse(1.04, 0.95),
        thumb: [
          [0, { x: 8 }],
          [0.11, { x: 8.22, sx: 0.93, sy: 1.05 }],
          [0.47, { x: -0.35, sx: 0.92, sy: 1.08 }],
          [0.68, { x: 0.16, sx: 1.035, sy: 0.97 }],
          [1, {}],
        ],
        indicator: [
          [0, { opacity: 1 }],
          [0.42, { opacity: 0 }],
          [1, { opacity: 0 }],
        ],
      },
      cues: [
        [
          0.128,
          'switch',
          286,
          0.91,
          { effectUrl: ['/sounds/toggle-off.mp3', '/sounds/toggle-off-2.mp3'] },
        ],
      ],
    },
  },
});
export default toggle;
