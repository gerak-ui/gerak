import { colorTokens, defineIcon, part, silhouette, stroke, type Icon } from '../icon';

export const printer: Icon = /* @__PURE__ */ defineIcon({
  name: 'Printer',
  label: 'Sheet feed',
  description: 'The printer body settles as the output sheet slides downward.',
  states: ['idle', 'feed'],
  preview: 'feed',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part('top', 12, 6, stroke('M7.5 8V4.5h9V8', 1.75)) +
      part(
        'body',
        12,
        12,
        silhouette(
          style,
          'M4.5 9.5A1.5 1.5 0 0 1 6 8h12a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 18 16h-1.5v-2.5h-9V16H6a1.5 1.5 0 0 1-1.5-1.5Z',
        ),
      ) +
      part(
        'sheet',
        12,
        17,
        silhouette(style, 'M7.5 13.5h9v6h-9Z') + stroke('M9.8 16.5h4.4', 1.75, ink),
      )
    );
  },
  motion: {
    feed: {
      duration: 540,
      tracks: {
        top: [
          [0, {}],
          [0.24, { y: 0.8 }],
          [1, {}],
        ],
        body: [
          [0, {}],
          [0.24, { sx: 1.04, sy: 0.94 }],
          [0.6, { sx: 0.98, sy: 1.03 }],
          [1, {}],
        ],
        sheet: [
          [0, {}],
          [0.24, { y: -1 }],
          [0.6, { y: 1.6 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'paper', 480, 0.72, { effectUrl: '/sounds/printer.mp3' }]],
    },
  },
});

export default printer;
