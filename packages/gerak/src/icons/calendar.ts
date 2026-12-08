import { colorTokens, defineIcon, duotoneFill, fill, part, stroke, type Icon } from '../icon';

const { primary, surface } = colorTokens;

const body = 'M4.1 6.9h15.8v12.2a2.2 2.2 0 0 1-2.2 2.2H6.3a2.2 2.2 0 0 1-2.2-2.2Z';
const solidBody =
  'M3.225 5.6h17.55v13.5a3.075 3.075 0 0 1-3.075 3.075H6.3a3.075 3.075 0 0 1-3.075-3.075Z';
const leaf = 'M4.1 8.6h15.8v2.625H4.1Z';
const solidLeaf = 'M3.225 7.725h17.55v3.5H3.225Z';
const seam = 'M3.225 11.225h17.55';
const binding = 'M8.3 3.2v2.6M12 3.2v2.6M15.7 3.2v2.6';
const solidBinding = 'M8.3 3.2v3.3M12 3.2v3.3M15.7 3.2v3.3';
const dates = 'M7.5 16.1h2.4M14.1 16.1h2.4M7.5 18.7h2.4M14.1 18.7h2.4';
const leafDates = 'M7.5 9.475h2.4M14.1 9.475h2.4';

export const calendar: Icon = /* @__PURE__ */ defineIcon({
  name: 'Calendar',
  label: 'Page peel',
  description: 'The top page peels back from the spine and drops flat again.',
  states: ['idle', 'flip'],
  preview: 'flip',
  art: (style) => {
    const bodyArt =
      style === 'solid'
        ? fill(solidBody, primary) + stroke(seam, 1.75, surface) + stroke(dates, 1.75, surface)
        : (style === 'duotone' ? duotoneFill(body, 0.3) : '') +
          stroke(body, 1.75) +
          stroke(dates, 1.75);
    const leafArt =
      style === 'solid'
        ? fill(solidLeaf, primary) + stroke(leafDates, 1.75, surface)
        : (style === 'duotone' ? duotoneFill(leaf, 0.35) : '') +
          stroke(leaf, 1.75) +
          stroke(leafDates, 1.75);
    return (
      part('binding', 12, 4.5, stroke(style === 'solid' ? solidBinding : binding, 1.75)) +
      part('body', 12, 14, bodyArt) +
      part('leaf', 12, 8.6, leafArt)
    );
  },
  motion: {
    flip: {
      duration: 600,
      tracks: {
        binding: [
          [0, {}],
          [0.3, { sy: 0.9 }],
          [0.56, { sy: 1.06 }],
          [0.74, { sy: 0.98 }],
          [1, {}],
        ],
        body: [
          [0, {}],
          [0.3, { sy: 0.995 }],
          [0.44, { sy: 0.975, y: 0.16 }],
          [0.62, { sy: 1.012, y: -0.06 }],
          [0.8, { sy: 0.998 }],
          [1, {}],
        ],
        leaf: [
          [0, {}],
          [0.12, { sy: 1.02 }],
          [0.3, { sy: 0.46, y: 0.2 }],
          [0.46, { sy: 0.34, y: 0.32, rotate: -1.4 }],
          [0.6, { sy: 1.08, y: -0.1, rotate: 0.6 }],
          [0.76, { sy: 0.97 }],
          [0.9, { sy: 1.005 }],
          [1, {}],
        ],
      },
      cues: [
        [0.192, 'paper', 340, 0.74, { effectUrl: '/sounds/calendar.mp3' }],
        [0.264, 'wood', 520, 0.22],
      ],
    },
  },
});
export default calendar;
