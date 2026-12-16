import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const calendarPlus: Icon = /* @__PURE__ */ defineIcon({
  name: 'Calendar Add',
  label: 'Add event',
  description: 'The calendar sheet bounces while the plus badge pops forward.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'sheet',
        12,
        13,
        silhouette(style, 'M4.5 6.5h15v13h-15z') + stroke('M8 4v3.5M16 4v3.5M4.5 10h15', 1.75, ink),
      ) + part('plus', 12, 14.8, stroke('M12 12.8v4M10 14.8h4', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 500,
      tracks: {
        sheet: [
          [0, {}],
          [0.22, { sy: 0.95, y: 0.5 }],
          [0.58, { sy: 1.04 }],
          [1, {}],
        ],
        plus: [
          [0, {}],
          [0.22, { sx: 0.8, sy: 0.8 }],
          [0.58, { sx: 1.2, sy: 1.2 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 600, 0.5, { effectUrl: '/sounds/calendar-plus.mp3' }]],
    },
  },
});

export default calendarPlus;
