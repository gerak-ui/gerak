import { colorTokens, defineIcon, fill, part, stroke, type Icon } from '../icon';

const sector = (degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const point = (x: number, y: number) =>
    `${(12 + x * c - y * s).toFixed(2)} ${(12 + x * s + y * c).toFixed(2)}`;

  return (
    (degrees === 0 ? `M${point(5.8, -3.35)}` : '') +
    `C${point(6.2, -2.66)} ${point(6.47, -2.18)} ${point(7.65, -2.15)}` +
    `C${point(8.87, -2.12)} ${point(9.08, -1.58)} ${point(9.08, 0)}` +
    `C${point(9.08, 1.58)} ${point(8.87, 2.12)} ${point(7.65, 2.15)}` +
    `C${point(6.47, 2.18)} ${point(6.2, 2.66)} ${point(5.8, 3.35)}`
  );
};
const rim = [0, 60, 120, 180, 240, 300].map(sector).join('') + 'Z';
const bore = (radius: number) =>
  `M${12 + radius} 12a${radius} ${radius} 0 1 1 ${-2 * radius} 0a${radius} ${radius} 0 1 1 ${2 * radius} 0Z`;
const { primary, surface, tint } = colorTokens;
const outlines = rim + bore(2.72);

export const gear: Icon = /* @__PURE__ */ defineIcon({
  name: 'Gear',
  label: 'Cork detent',
  description: 'A cushioned cog clicks over one notch and the light sweeps across its face.',
  states: ['idle', 'turn'],
  preview: 'turn',
  art: (style) =>
    part(
      'rotor',
      12,
      12,
      style === 'solid'
        ? fill(rim + bore(2.125), primary, 'fill-rule="evenodd"') + stroke(rim, 1.75)
        : (style === 'duotone'
            ? fill(outlines, tint, 'fill-opacity=".3" fill-rule="evenodd"')
            : '') + stroke(outlines, 1.75),
    ) +
    part(
      'glint',
      12,
      12,
      stroke('M7.13 12Q7.13 9.55 9.14 8.06', 1.75, style === 'solid' ? surface : primary),
      0,
    ),
  motion: {
    turn: {
      duration: 420,
      tracks: {
        rotor: [
          [0, {}],
          [0.125, { rotate: -9 }],
          [0.34, { rotate: 60 }],
          [0.44, { rotate: 64, sx: 1.04, sy: 0.92 }],
          [0.66, { rotate: 58.5, sx: 0.99, sy: 1.025 }],
          [0.81, { rotate: 60.5 }],
          [1, { rotate: 60 }],
        ],
        glint: [
          [0, { opacity: 0 }],
          [0.34, { opacity: 0, rotate: -21 }],
          [0.48, { opacity: 1, rotate: 17, sx: 1.08, sy: 1.08 }],
          [0.53, { opacity: 0.85, rotate: 29 }],
          [0.62, { opacity: 0, rotate: 66 }],
          [1, { opacity: 0 }],
        ],
      },
      cues: [[0.143, 'switch', 232, 0.79, { effectUrl: '/sounds/gear.mp3' }]],
    },
  },
});

export default gear;
