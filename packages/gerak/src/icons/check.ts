import { draw, part, pulse, silhouette, sparks, stroke, colorTokens, type Icon } from '../icon';
import { defineIcon } from '../icon';

const { primary: p, surface } = colorTokens;
const badge =
  'M12 3.55c2 0 3.02 1.37 4.18 1.85 1.16.48 2.74.27 3.9 1.43s.95 2.74 1.43 3.9c.48 1.16 1.09 1.89.65 3.6-.46 1.8-1.86 2.36-2.71 3.21-.85.85-1.41 2.25-3.21 2.71-1.71.44-2.98-.45-4.24-.45s-2.53.89-4.24.45c-1.8-.46-2.36-1.86-3.21-2.71-.85-.85-2.25-1.41-2.71-3.21-.44-1.71.17-2.44.65-3.6.48-1.16.27-2.74 1.43-3.9s2.74-.95 3.9-1.43C8.98 4.92 10 3.55 12 3.55Z';
export const check: Icon = /* @__PURE__ */ defineIcon({
  name: 'Check',
  label: 'Crystal tring',
  description: 'A stamped badge, a drawn check, and four tiny sparks.',
  states: ['idle', 'success'],
  preview: 'success',
  art: (style) =>
    part(
      'badge',
      12,
      12,
      silhouette(style, badge) +
        (style === 'solid' ? stroke(badge, 1.45) : '') +
        part(
          'mark',
          12,
          12,
          stroke(
            'M7.85 11.85l2.7 2.8 5.6-5.55',
            style === 'outline' ? 1.75 : 2,
            style === 'solid' ? surface : p,
            'stroke-dasharray="12"',
          ),
        ),
    ) +
    part(
      'sparks',
      12,
      12,
      stroke(
        'M4.1 4.1 2.55 2.55m17.35 1.55 1.55-1.55M4.1 19.9l-1.55 1.55m17.35-1.55 1.55 1.55',
        style === 'duotone' ? 1.45 : 1.75,
      ),
      0,
    ),
  motion: {
    success: {
      duration: 420,
      tracks: { badge: pulse(1.11, 0.82), mark: draw(12), sparks },
      cues: [[0.155, 'crystal', 1568, 0.96, { effectUrl: '/sounds/check.mp3' }]],
    },
  },
});
export default check;
