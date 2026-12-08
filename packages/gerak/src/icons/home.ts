import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const roof = 'M2.2 11.5 12 4.1l9.8 7.4Z';
const chimney = 'M14.9 4.5h1.7v2.35l2.1 1.55v1.35l-3.8-2.8Z';
const chimneySolid = 'M14.9 4.5h1.7v4.1h-1.7Z';
const body = 'M4.8 10.9h14.4V19.4a1.1 1.1 0 0 1-1.1 1.1H5.9a1.1 1.1 0 0 1-1.1-1.1Z';
const doorFrame = 'M8.95 20.5v-2.75a3.05 3.05 0 0 1 6.1 0v2.75';
const leaf = 'M9.85 20.5v-2.75a2.15 2.15 0 0 1 4.3 0v2.75Z';
const doorway = 'M9.85 20.5v-2.75a2.15 2.15 0 0 1 4.3 0v2.75Z';
const gap = 'M10.5 20.5v-2.4a1.5 1.5 0 0 1 3 0v2.4Z';

export const home: Icon = /* @__PURE__ */ defineIcon({
  name: 'Home',
  label: 'Roof settle',
  description:
    'A roof drops onto its house, the body dips, and the door swings open and stays open.',
  states: ['idle', 'settle'],
  preview: 'settle',
  art: (style) => {
    const roofArt =
      style === 'solid'
        ? fill(roof, primary) + fill(chimneySolid, primary)
        : style === 'duotone'
          ? duotoneFill(`${roof}${chimney}`, 0.3) + stroke(roof, 1.75) + stroke(chimney, 1.75)
          : stroke(roof, 1.75) + stroke(chimney, 1.75);

    const solidBody = 'M4.8 10.9h14.4V19.4a2.3 2.3 0 0 1-2.3 2.3H7.1a2.3 2.3 0 0 1-2.3-2.3Z';
    const bodyArt =
      style === 'solid'
        ? fill(`${solidBody}${doorway}`, primary, 'fill-rule="evenodd"')
        : (style === 'duotone' ? duotoneFill(body, 0.3) : '') + stroke(body, 1.75);

    const doorArt =
      (style === 'solid' ? '' : stroke(doorFrame, 1.75)) +
      part('gap', 12, 20.5, style === 'solid' ? fill(gap, surface) : '', 0) +
      part(
        'leaf',
        9.85,
        20.5,
        style === 'outline'
          ? stroke(leaf, 1.75)
          : fill(leaf, style === 'solid' ? surface : primary),
      );

    return part('roof', 12, 9, roofArt) + part('body', 12, 15.2, bodyArt + doorArt);
  },
  rest: { settle: { gap: { opacity: 1 }, leaf: { sx: 0.32, y: 0.28 } } },
  motion: {
    settle: {
      duration: 620,
      tracks: {
        roof: [
          [0, {}],
          [0.11, { y: -1.5, sy: 1.05 }],
          [0.24, { y: -2.1 }],
          [0.35, { y: 0.6, sx: 1.06, sy: 0.88 }],
          [0.48, { y: -0.34, sx: 0.97, sy: 1.04 }],
          [0.62, { y: 0.1, sy: 0.99 }],
          [0.76, { y: -0.03 }],
          [1, {}],
        ],
        body: [
          [0, {}],
          [0.24, { sy: 1.005 }],
          [0.35, { sy: 0.94, y: 0.42 }],
          [0.5, { sy: 1.03, y: -0.16 }],
          [0.64, { sy: 0.99, y: 0.04 }],
          [0.8, { sy: 1, y: 0 }],
          [1, {}],
        ],
        leaf: [
          [0, { sx: 1, y: 0 }],
          [0.42, { sx: 1, y: 0 }],
          [0.5, { sx: 0.9, y: -0.1 }],
          [0.64, { sx: 0.3, y: 0.5, sy: 0.97 }],
          [0.78, { sx: 0.36, y: 0.24 }],
          [0.9, { sx: 0.31, y: 0.3 }],
          [1, { sx: 0.32, y: 0.28 }],
        ],
        gap: [
          [0, { opacity: 0 }],
          [0.5, { opacity: 0 }],
          [0.64, { opacity: 1 }],
          [1, { opacity: 1 }],
        ],
      },
      cues: [
        [0.217, 'wood', 196, 0.8, { effectUrl: '/sounds/home.mp3' }],
        [0.2795, 'wood', 330, 0.26],
        [0.434, 'lift', 520, 0.3],
      ],
    },
  },
});
export default home;
