import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const clockAlarm: Icon = /* @__PURE__ */ defineIcon({
  name: 'Alarm Ring',
  label: 'Set alarm',
  description: 'The alarm clock rocks briskly while its hands jump forward.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return part(
      'face',
      12,
      12.5,
      silhouette(style, 'M12 5.5a7 7 0 1 0 0 14 7 7 0 1 0 0-14z') +
        stroke('M12 9v3.5l2.5 1.5M5.5 6 7.5 4M18.5 6 16.5 4', 1.75, ink),
    );
  },
  motion: {
    pop: {
      duration: 520,
      tracks: {
        face: [
          [0, {}],
          [0.2, { rotate: -7 }],
          [0.46, { rotate: 7 }],
          [0.74, { rotate: -3 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'chime', 700, 0.5, { effectUrl: '/sounds/clock-alarm.mp3' }]],
    },
  },
});

export default clockAlarm;
