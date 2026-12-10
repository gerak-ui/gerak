import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const { primary } = colorTokens;

const wedge =
  'M8.35 5.6a.9.9 0 0 1 1.4-.75l7.2 5.4a.95.95 0 0 1 0 1.5l-7.2 5.4a.9.9 0 0 1-1.4-.75Z';

const barTop =
  'M8.15 5.9a1.1 1.1 0 0 1 1.1-1.1h1.6a1.1 1.1 0 0 1 1.1 1.1v12.2a1.1 1.1 0 0 1-1.1 1.1h-1.6a1.1 1.1 0 0 1-1.1-1.1Z';
const barLow =
  'M13.95 5.9a1.1 1.1 0 0 1 1.1-1.1h1.6a1.1 1.1 0 0 1 1.1 1.1v12.2a1.1 1.1 0 0 1-1.1 1.1h-1.6a1.1 1.1 0 0 1-1.1-1.1Z';

const art = (style: 'duotone' | 'outline' | 'solid', d: string) =>
  style === 'solid' ? silhouette(style, d) + stroke(d, 1.45, primary) : silhouette(style, d);

export const playPause: Icon = /* @__PURE__ */ defineIcon({
  name: 'Play and Pause',
  label: 'Wedged click',
  description: 'The play wedge folds into two bars and unfolds back.',
  states: ['paused', 'playing'],
  preview: 'playing',
  art: (style) =>
    part('wedge', 12, 12, art(style, wedge)) +
    part('barTop', 9.5, 12, art(style, barTop), 0) +
    part('barLow', 15.3, 12, art(style, barLow), 0),
  rest: {
    paused: {
      wedge: { opacity: 1, sx: 1, sy: 1, x: 0, y: 0 },
      barTop: { opacity: 0, sx: 1, sy: 1, x: 0, y: 0 },
      barLow: { opacity: 0, sx: 1, sy: 1, x: 0, y: 0 },
    },
    playing: {
      wedge: { opacity: 0, sx: 1, sy: 1, x: 0, y: 0 },
      barTop: { opacity: 1, sx: 1, sy: 1, x: 0, y: 0 },
      barLow: { opacity: 1, sx: 1, sy: 1, x: 0, y: 0 },
    },
  },
  motion: {
    playing: {
      duration: 460,
      tracks: {
        wedge: [
          [0, { opacity: 1, sx: 1, sy: 1, x: 0, y: 0 }],
          [0.12, { sx: 1.1, sy: 0.92, x: -0.35 }],
          [0.32, { sx: 0.62, sy: 1, x: -0.2 }],
          [0.46, { opacity: 0, sx: 0.32 }],
          [1, { opacity: 0, sx: 0.3 }],
        ],
        barTop: [
          [0, { opacity: 0, sx: 0.5, sy: 1, y: -1.6 }],
          [0.24, { opacity: 0, sx: 0.5, y: -1.6 }],
          [0.44, { opacity: 1, sx: 1.16, y: 0.5 }],
          [0.62, { opacity: 1, sx: 0.97, y: -0.18 }],
          [1, { opacity: 1, sx: 1, y: 0 }],
        ],
        barLow: [
          [0, { opacity: 0, sx: 0.5, sy: 1, y: -2.4 }],
          [0.34, { opacity: 0, sx: 0.5, y: -2.4 }],
          [0.56, { opacity: 1, sx: 1.12, y: 0.42 }],
          [0.76, { opacity: 1, sx: 0.98, y: -0.14 }],
          [1, { opacity: 1, sx: 1, y: 0 }],
        ],
      },
      cues: [[0.32, 'switch', 430, 0.84, { effectUrl: '/sounds/play-pause.mp3' }]],
    },
    paused: {
      duration: 440,
      tracks: {
        wedge: [
          [0, { opacity: 0, sx: 0.3, sy: 1, x: -0.2 }],
          [0.18, { opacity: 0, sx: 0.34, x: -0.2 }],
          [0.44, { opacity: 1, sx: 0.86, x: -0.3 }],
          [0.66, { opacity: 1, sx: 1.08, sy: 0.94, x: 0 }],
          [1, { opacity: 1, sx: 1, sy: 1, x: 0 }],
        ],
        barTop: [
          [0, { opacity: 1, sx: 1, y: 0 }],
          [0.16, { opacity: 1, y: 0.5 }],
          [0.36, { opacity: 0, sx: 0.5, y: 1.4 }],
          [1, { opacity: 0, sx: 0.5, y: 1.4 }],
        ],
        barLow: [
          [0, { opacity: 1, sx: 1, y: 0 }],
          [0.24, { opacity: 1, y: 0.5 }],
          [0.46, { opacity: 0, sx: 0.5, y: 1.4 }],
          [1, { opacity: 0, sx: 0.5, y: 1.4 }],
        ],
      },
      cues: [[0.28, 'switch', 384, 0.82, { effectUrl: '/sounds/play-pause.mp3' }]],
    },
  },
});

export default playPause;
