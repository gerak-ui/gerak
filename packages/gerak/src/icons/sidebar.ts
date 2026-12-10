import { colorTokens, defineIcon, duotoneFill, part, silhouette, stroke, type Icon } from '../icon';

const frame =
  'M5.5 4.5h13a2.5 2.5 0 0 1 2.5 2.5v10a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17V7a2.5 2.5 0 0 1 2.5-2.5Z';
const strip = 'M5.5 4.5h3.75v15H5.5A2.5 2.5 0 0 1 3 17V7a2.5 2.5 0 0 1 2.5-2.5Z';

export const sidebar: Icon = /* @__PURE__ */ defineIcon({
  name: 'Sidebar',
  label: 'Drawer glide',
  description: 'A side panel glides shut while the window content expands to fill the canvas.',
  states: ['open', 'closed'],
  preview: 'closed',
  art: (style) => {
    const innerColor = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('window', 12, 12, silhouette(style, frame)) +
      part(
        'panel',
        9.25,
        12,
        (style === 'duotone' ? duotoneFill(strip, 0.36) : '') +
          stroke('M9.25 4.5v15', 1.75, innerColor),
      ) +
      part('nav', 6.2, 11.5, stroke('M5.4 9.5h1.6M5.4 13.5h1.6', 1.75, innerColor)) +
      part('content', 18, 12, stroke('M12.5 9.5h5.2M12.5 13.5h3.8', 1.75, innerColor))
    );
  },
  rest: {
    closed: {
      panel: { x: -2.8 },
      nav: { x: -2.2, opacity: 0 },
      content: { x: -1.4, sx: 1.18 },
    },
  },
  motion: {
    closed: {
      duration: 430,
      tracks: {
        window: [
          [0, {}],
          [0.36, { sx: 0.975, sy: 1.02 }],
          [0.68, { sx: 1.01, sy: 0.99 }],
          [1, {}],
        ],
        panel: [
          [0, { x: 0 }],
          [0.12, { x: 0.55 }],
          [0.44, { x: -3.25 }],
          [0.72, { x: -2.65 }],
          [1, { x: -2.8 }],
        ],
        nav: [
          [0, { x: 0, opacity: 1 }],
          [0.12, { x: 0.4, opacity: 1 }],
          [0.36, { x: -2.2, opacity: 0 }],
          [1, { x: -2.2, opacity: 0 }],
        ],
        content: [
          [0, { x: 0, sx: 1 }],
          [0.24, { x: 0, sx: 1 }],
          [0.58, { x: -1.75, sx: 1.24 }],
          [0.82, { x: -1.3, sx: 1.16 }],
          [1, { x: -1.4, sx: 1.18 }],
        ],
      },
      cues: [[0.065, 'wood', 320, 0.72, { effectUrl: '/sounds/sidebar.mp3' }]],
    },
    open: {
      duration: 440,
      tracks: {
        window: [
          [0, {}],
          [0.38, { sx: 1.02, sy: 0.985 }],
          [0.7, { sx: 0.99, sy: 1.01 }],
          [1, {}],
        ],
        panel: [
          [0, { x: -2.8 }],
          [0.12, { x: -3.2 }],
          [0.46, { x: 0.65 }],
          [0.74, { x: -0.15 }],
          [1, { x: 0 }],
        ],
        nav: [
          [0, { x: -2.2, opacity: 0 }],
          [0.28, { x: -1.6, opacity: 0 }],
          [0.58, { x: 0.35, opacity: 1 }],
          [1, { x: 0, opacity: 1 }],
        ],
        content: [
          [0, { x: -1.4, sx: 1.18 }],
          [0.22, { x: -1.4, sx: 1.18 }],
          [0.58, { x: 0.4, sx: 0.95 }],
          [0.82, { x: -0.1, sx: 1.01 }],
          [1, { x: 0, sx: 1 }],
        ],
      },
      cues: [[0.065, 'wood', 380, 0.72, { effectUrl: '/sounds/sidebar.mp3' }]],
    },
  },
});

export default sidebar;
