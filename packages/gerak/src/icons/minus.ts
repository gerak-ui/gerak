import { colorTokens, defineIcon, draw, part, silhouette, stroke, type Icon } from '../icon';

const { primary } = colorTokens;

const reach = 5.6;
const radius = 0.8;
const span = 2 * (reach + radius);

const capsule = (angle: number) => {
  const rad = (angle * Math.PI) / 180;
  const dx = Math.cos(rad) * reach;
  const dy = Math.sin(rad) * reach;
  const across = rad + Math.PI / 2;
  const ox = radius * Math.cos(across);
  const oy = radius * Math.sin(across);
  const x1 = 12 - dx;
  const y1 = 12 - dy;
  const x2 = 12 + dx;
  const y2 = 12 + dy;
  return (
    `M${(x1 + ox).toFixed(2)} ${(y1 + oy).toFixed(2)}` +
    `L${(x2 + ox).toFixed(2)} ${(y2 + oy).toFixed(2)}` +
    `A${radius} ${radius} 0 0 0 ${(x2 - ox).toFixed(2)} ${(y2 - oy).toFixed(2)}` +
    `L${(x1 - ox).toFixed(2)} ${(y1 - oy).toFixed(2)}` +
    `A${radius} ${radius} 0 0 0 ${(x1 + ox).toFixed(2)} ${(y1 + oy).toFixed(2)}Z`
  );
};

const horizontal = capsule(0);

const art = (style: 'duotone' | 'outline' | 'solid') =>
  style === 'solid'
    ? silhouette(style, horizontal) + stroke(horizontal, 1.35, primary)
    : silhouette(style, horizontal);

export const minus: Icon = /* @__PURE__ */ defineIcon({
  name: 'Minus',
  label: 'Bar pinch',
  description: 'The bar pinches, then stretches past full width and rebounds.',
  states: ['idle', 'subtracted'],
  preview: 'subtracted',
  art: (style) =>
    part(
      'bar',
      12,
      12,
      art(style) + stroke(horizontal, 1.75, primary, `stroke-dasharray="${span.toFixed(2)}"`),
    ),
  motion: {
    subtracted: {
      duration: 400,
      tracks: {
        bar: [
          [0, { sx: 0.72, sy: 1.12 }],
          [0.46, { sx: 1.16, sy: 0.94 }],
          [0.66, { sx: 0.95, sy: 1.03 }],
          [0.82, { sx: 1.02, sy: 0.99 }],
          [1, { sx: 1, sy: 1 }],
        ],
      },
      cues: [[0.3, 'wood', 560, 0.78, { effectUrl: '/sounds/minus.mp3' }]],
    },
  },
});

export default minus;
