import { colorTokens, defineIcon, draw, part, silhouette, stroke, type Icon } from '../icon';

const { primary } = colorTokens;

const reach = 6.6;
const radius = 0.7;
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
const vertical = capsule(90);
const diagA = capsule(45);
const diagB = capsule(-45);

const barArt = (style: 'duotone' | 'outline' | 'solid', d: string) =>
  style === 'solid' ? silhouette(style, d) + stroke(d, 1.4, primary) : silhouette(style, d);

const bar = (id: string, style: 'duotone' | 'outline' | 'solid', d: string) =>
  part(
    id,
    12,
    12,
    barArt(style, d) + stroke(d, 1.75, primary, `stroke-dasharray="${span.toFixed(2)}"`),
  );

const grows = (lead: number) =>
  [
    [0, { dash: span, opacity: 0, sx: 0.7, sy: 0.7 }],
    [lead, { dash: span * 0.94, opacity: 1, sx: 0.74, sy: 0.74 }],
    [lead + 0.24, { dash: span * 0.28, opacity: 1, sx: 1.06, sy: 1.06 }],
    [lead + 0.54, { dash: 0, opacity: 1, sx: 0.99, sy: 0.99 }],
    [1, { dash: 0, opacity: 1 }],
  ] as const;

export const plus: Icon = /* @__PURE__ */ defineIcon({
  name: 'Plus',
  label: 'Cross drawn',
  description: 'The cross draws itself on from the centre, then seats.',
  states: ['idle', 'added'],
  preview: 'added',
  art: (style) => bar('barA', style, horizontal) + bar('barB', style, vertical),
  motion: {
    added: {
      duration: 380,
      tracks: {
        barA: grows(0.06),
        barB: grows(0.16),
      },
      cues: [[0.13, 'wood', 560, 0.8, { effectUrl: '/sounds/plus.mp3' }]],
    },
  },
});

export const close: Icon = /* @__PURE__ */ defineIcon({
  name: 'Close',
  label: 'Cross drawn',
  description: 'The X draws itself on from the centre, then seats.',
  states: ['idle', 'dismissed'],
  preview: 'dismissed',
  art: (style) => bar('barA', style, diagA) + bar('barB', style, diagB),
  motion: {
    dismissed: {
      duration: 380,
      tracks: {
        barA: grows(0.06),
        barB: grows(0.16),
      },
      cues: [[0.13, 'switch', 700, 0.76, { effectUrl: '/sounds/close.mp3' }]],
    },
  },
});

export default plus;
