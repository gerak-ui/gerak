import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

const { primary } = colorTokens;

const wedge =
  'M6.6 5.75a.85.85 0 0 1 1.3-.72l6.5 5.15a1.05 1.05 0 0 1 0 1.64l-6.5 5.15a.85.85 0 0 1-1.3-.72Z';
const bar =
  'M15.35 5.7a1.2 1.2 0 0 1 1.2-1.2h.7a1.2 1.2 0 0 1 1.2 1.2v12.6a1.2 1.2 0 0 1-1.2 1.2h-.7a1.2 1.2 0 0 1-1.2-1.2Z';

const art = (style: 'duotone' | 'outline' | 'solid', d: string) =>
  style === 'solid' ? silhouette(style, d) + stroke(d, 1.45, primary) : silhouette(style, d);

export const skipNext: Icon = /* @__PURE__ */ defineIcon({
  name: 'Skip Next',
  label: 'Rubber tok',
  description: 'The wedge pulls back, glides into the bar, and the bar gives.',
  states: ['idle', 'skipped'],
  preview: 'skipped',
  art: (style) => part('wedge', 12, 12, art(style, wedge)) + part('bar', 16.2, 12, art(style, bar)),
  motion: {
    skipped: {
      duration: 470,
      tracks: {
        wedge: [
          [0, {}],
          [0.16, { x: -1.15, sx: 1.04, sy: 0.96 }],
          [0.44, { x: 1.35, sx: 0.93, sy: 1.05 }],
          [0.6, { x: 0.72, sx: 1.02, sy: 0.99 }],
          [1, {}],
        ],
        bar: [
          [0, {}],
          [0.34, {}],
          [0.46, { x: 1.05, sx: 0.82, sy: 1.04 }],
          [0.64, { x: -0.24, sx: 1.06, sy: 0.97 }],
          [0.8, { x: 0.06 }],
          [1, {}],
        ],
      },
      cues: [
        [0.2, 'switch', 560, 0.68],
        [0.44, 'switch', 720, 0.84, { effectUrl: '/sounds/skip-next.mp3' }],
      ],
    },
  },
});

export default skipNext;
