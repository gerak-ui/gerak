import { colorTokens, defineIcon, dot, part, silhouette, stroke, type Icon } from '../icon';

export const send2: Icon = /* @__PURE__ */ defineIcon({
  name: 'Send Arrow',
  label: 'Dart launch',
  description: 'The paper dart pulls back briefly before launching right.',
  states: ['idle', 'launch'],
  preview: 'launch',
  art: (style) => {
    const ink = style === 'solid' ? colorTokens.surface : colorTokens.primary;
    return part(
      'dart',
      12,
      12,
      silhouette(style, 'M4 5.5 20 12 4 18.5l2.5-6.5Z') + stroke('M6.5 12h7', 1.75, ink),
    );
  },
  motion: {
    launch: {
      duration: 500,
      tracks: {
        dart: [
          [0, {}],
          [0.22, { x: -1.8 }],
          [0.58, { x: 2.4 }],
          [1, {}],
        ],
      },
      cues: [[0.145, 'air', 540, 0.56, { effectUrl: '/sounds/send-2.mp3' }]],
    },
  },
});

export default send2;
