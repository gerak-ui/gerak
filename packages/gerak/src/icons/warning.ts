import { colorTokens, defineIcon, dot, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const triangle =
  'M10.95 4.32a1.22 1.22 0 0 1 2.1 0l7.62 13.1a1.22 1.22 0 0 1-1.05 1.83H4.38a1.22 1.22 0 0 1-1.05-1.83Z';
const bar = 'M12 9.75v2.8';

export const warning: Icon = /* @__PURE__ */ defineIcon({
  name: 'Warning',
  label: 'Triangle shake',
  description: 'The triangle shakes on its base while the exclamation drops and bounces still.',
  states: ['idle', 'alert'],
  preview: 'alert',
  art: (style) => {
    const triangleArt =
      style === 'solid'
        ? fill(triangle, primary)
        : (style === 'duotone' ? duotoneFill(triangle, 0.3) : '') + stroke(triangle, 1.75);
    const ink = style === 'solid' ? surface : primary;
    const markArt = stroke(bar, 1.75, ink) + dot(12, 15.6, ink, style === 'solid');
    return part('triangle', 12, 20.3, triangleArt) + part('mark', 12, 12.5, markArt);
  },
  motion: {
    alert: {
      duration: 560,
      tracks: {
        triangle: [
          [0, {}],
          [0.1, { rotate: -3.6, sy: 0.985 }],
          [0.24, { rotate: 3.2 }],
          [0.38, { rotate: -2.1 }],
          [0.52, { rotate: 1.2 }],
          [0.66, { rotate: -0.6 }],
          [0.8, { rotate: 0.2 }],
          [1, {}],
        ],
        mark: [
          [0, {}],
          [0.14, { y: 0.28, sy: 0.92 }],
          [0.36, { y: -1.5, sy: 1.12 }],
          [0.52, { y: 0.38, sy: 0.86 }],
          [0.66, { y: -0.2, sy: 1.06 }],
          [0.8, { y: 0.06, sy: 0.98 }],
          [1, {}],
        ],
      },
      cues: [
        [0.2, 'wood', 320, 0.78, { effectUrl: '/sounds/warning.mp3' }],
        [0.291, 'wood', 480, 0.26],
      ],
    },
  },
});
export default warning;
