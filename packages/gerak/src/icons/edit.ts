import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const contour = 'M8.35 15.35 16.55 7.15l1.2-1.2a1.85 1.85 0 0 1 2.6 2.6L19.15 9.75l-7.5 7.5Z';
const tip = 'M8.35 15.35 9.9 17.15 11.65 17.25 10.8 15.4Z';
const inkLine = 'M4.6 20.6h6.4';

const bodySolid = 'M7.05 15.6 16.0 6.6l1.2-1.2a2.725 2.725 0 0 1 3.85 3.85l-1.2 1.2-8.85 8.85Z';
const tipSolid = 'M7.05 15.6 5.35 19.15 9.3 17.35Z';
const bandSolid = 'M15.55 8.95l0.75-0.75 4.25 4.25-0.75 0.75Z';

export const edit: Icon = /* @__PURE__ */ defineIcon({
  name: 'Edit',
  label: 'Pencil stroke',
  description: 'The pencil tips down onto the line and draws a short stroke.',
  states: ['idle', 'write'],
  preview: 'write',
  art: (style) => {
    const pencilArt =
      style === 'solid'
        ? fill(bodySolid, primary) + fill(tipSolid, primary) + fill(bandSolid, surface)
        : (style === 'duotone' ? duotoneFill(contour, 0.3) + duotoneFill(tip, 0.3) : '') +
          stroke(contour, 1.75) +
          stroke(tip, 1.75);
    const baseline = style === 'solid' ? stroke('M4.7 20.8h7.7', 2.3) : stroke(inkLine, 1.75);
    return part('pencil', 9.6, 16.1, pencilArt) + part('ink', 6, 20.6, baseline);
  },
  motion: {
    write: {
      duration: 700,
      tracks: {
        pencil: [
          [0, {}],
          [0.12, { y: -0.55, rotate: 3 }],
          [0.3, { y: 0.42, rotate: -2.5 }],
          [0.48, { x: 0.55, y: 0.12, rotate: 1.2 }],
          [0.66, { x: 1.0, y: 0.3, rotate: -0.8 }],
          [0.82, { x: 1.1, y: 0 }],
          [1, {}],
        ],
        ink: [
          [0, {}],
          [0.34, { opacity: 0 }],
          [0.5, { opacity: 1, sx: 0.35 }],
          [0.72, { opacity: 1, sx: 1 }],
          [1, {}],
        ],
      },
      cues: [
        [0.3, 'wood', 560, 0.7, { effectUrl: '/sounds/edit.mp3' }],
        [0.66, 'paper', 720, 0.2],
      ],
    },
  },
});
export default edit;
