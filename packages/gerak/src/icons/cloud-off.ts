import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const cloudOff: Icon = /* @__PURE__ */ defineIcon({
  name: 'Cloud Offline',
  label: 'Offline mode',
  description: 'The cloud dips lightly as the offline slash cuts across.',
  states: ['idle', 'pop'],
  preview: 'pop',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return (
      part(
        'cloud',
        12,
        12,
        silhouette(
          style,
          'M6.5 17.5h11a4 4 0 0 0 .5-7.9 5.5 5.5 0 0 0-10.7-1.2A4 4 0 0 0 6.5 17.5z',
        ),
      ) + part('slash', 12, 12, stroke('M5 19 19 5', 1.75, ink))
    );
  },
  motion: {
    pop: {
      duration: 500,
      tracks: {
        cloud: [
          [0, {}],
          [0.22, { sy: 0.94, y: 0.5 }],
          [0.58, { sy: 1.03 }],
          [1, {}],
        ],
        slash: [
          [0, {}],
          [0.22, { sx: 0.85, sy: 0.85 }],
          [0.58, { sx: 1.1, sy: 1.1 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'wood', 460, 0.5, { effectUrl: '/sounds/cloud-off.mp3' }]],
    },
  },
});

export default cloudOff;
