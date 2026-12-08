import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary: p, surface } = colorTokens;

// The hood is always out, so the camera reads as a camera at rest. What
// changes is the lens: shut to a sleeping dash when idle, it blooms into an
// open eye when recording. The click is a real state change, not a wobble that
// settles back to the pose it started from.
const body =
  'M4.6 7.9h9.5a2.6 2.6 0 0 1 2.6 2.6v3a2.6 2.6 0 0 1-2.6 2.6H4.6A2.6 2.6 0 0 1 2 13.5v-3a2.6 2.6 0 0 1 2.6-2.6Z';
const bodySolid =
  'M4.6 7.15h9.5a3.35 3.35 0 0 1 3.35 3.35v3a3.35 3.35 0 0 1-3.35 3.35H4.6A3.35 3.35 0 0 1 1.25 13.5v-3A3.35 3.35 0 0 1 4.6 7.15Z';
// The hood is a closed wedge that starts clear of the body's right edge, so
// its outline never crosses the body and solid never fuses into one blob.
const hood =
  'M15.6 11.15a3.4 3.4 0 0 0 0-2.3l3.6-1.9a1.35 1.35 0 0 1 2 1.17v5.76a1.35 1.35 0 0 1-2 1.17l-3.6-1.9Z';
const hoodSolid =
  'M14.9 10.35 19.2 8.1a2.35 2.35 0 0 1 3.5 2.06v3.68a2.35 2.35 0 0 1-3.5 2.06l-4.3-2.25Z';
const eyelid = 'M6.9 12h4.9';

export const video: Icon = /* @__PURE__ */ defineIcon({
  name: 'Video',
  label: 'Lens bloom',
  description: 'The lens blooms into an open eye and the camera settles on its beat.',
  states: ['idle', 'recording'],
  preview: 'recording',
  art: (style) =>
    part(
      'camera',
      12,
      12,
      part(
        'body',
        12,
        12,
        style === 'solid'
          ? fill(bodySolid, p) + stroke(bodySolid, 1.75, p)
          : (style === 'duotone' ? duotoneFill(body) : '') + stroke(body, 1.75),
      ) +
        part(
          'hood',
          14.7,
          12,
          style === 'solid'
            ? fill(hoodSolid, p) + stroke(hoodSolid, 1.75, p)
            : stroke(hood, 1.75),
        ) +
        part(
          'lens',
          9.35,
          12,
          style === 'solid'
            ? stroke(eyelid, 4.3, surface)
            : (style === 'duotone' ? duotoneFill(eyelid, 0.5) : '') +
              stroke(eyelid, 1.75),
        ),
    ),
  rest: {
    idle: {
      camera: { x: 0, y: 0, rotate: 0, sx: 1, sy: 1 },
      body: { x: 0, y: 0, rotate: 0, sx: 1, sy: 1 },
      hood: { x: 0, y: 0, rotate: 0, sx: 1, sy: 1 },
      lens: { x: 0, y: 0, rotate: 0, sx: 0.36, sy: 0.36 },
    },
    recording: {
      camera: { x: 0, y: 0, rotate: 0, sx: 1, sy: 1 },
      body: { x: 0, y: 0, rotate: 0, sx: 1, sy: 1 },
      hood: { x: 0, y: 0, rotate: 0, sx: 1, sy: 1 },
      lens: { x: 0, y: 0, rotate: 0, sx: 1, sy: 1 },
    },
  },
  motion: {
    recording: {
      duration: 500,
      tracks: {
        camera: [
          [0, {}],
          [0.1, { sx: 1.03, sy: 0.97 }],
          [0.3, { sx: 0.985, sy: 1.015 }],
          [0.5, { sx: 1.005, sy: 0.995 }],
          [1, {}],
        ],
        body: [
          [0, {}],
          [0.1, { y: 0.35 }],
          [0.34, { y: -0.5 }],
          [0.52, { y: 0.22 }],
          [0.72, { y: -0.08 }],
          [1, { y: 0 }],
        ],
        hood: [
          [0, {}],
          [0.14, { x: -0.42, sx: 0.94 }],
          [0.36, { x: 0.5, sx: 1.07 }],
          [0.54, { x: -0.18, sx: 0.97 }],
          [0.72, { x: 0.06, sx: 1.01 }],
          [1, {}],
        ],
        lens: [
          [0, { sx: 0.36, sy: 0.36 }],
          [0.12, { sx: 0.3, sy: 0.3 }],
          [0.34, { sx: 1.2, sy: 1.2 }],
          [0.52, { sx: 0.94, sy: 0.94 }],
          [1, { sx: 1, sy: 1 }],
        ],
      },
      cues: [[0.3, 'switch', 520, 0.8, { effectUrl: '/sounds/video.mp3' }]],
    },
    idle: {
      duration: 460,
      tracks: {
        camera: [
          [0, {}],
          [0.12, { sx: 1.02, sy: 0.98 }],
          [0.4, { sx: 0.995, sy: 1.005 }],
          [1, {}],
        ],
        body: [
          [0, {}],
          [0.16, { y: -0.28 }],
          [0.44, { y: 0.14 }],
          [1, { y: 0 }],
        ],
        hood: [
          [0, {}],
          [0.16, { x: 0.24, sx: 1.03 }],
          [0.46, { x: -0.1, sx: 0.98 }],
          [1, {}],
        ],
        lens: [
          [0, { sx: 1, sy: 1 }],
          [0.18, { sx: 0.82, sy: 0.82 }],
          [0.46, { sx: 0.32, sy: 0.32 }],
          [1, { sx: 0.36, sy: 0.36 }],
        ],
      },
      cues: [[0.24, 'switch', 440, 0.7, { effectUrl: '/sounds/video.mp3' }]],
    },
  },
});

export default video;
