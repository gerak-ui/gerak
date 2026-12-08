import { prepareMotion, transform, type Pose, type Track } from './motion';

export type Timbre = 'brass' | 'crystal' | 'paper' | 'air' | 'chime' | 'lift' | 'wood' | 'switch';
export const iconStyles = ['duotone', 'outline', 'solid'] as const;
export type IconStyle = (typeof iconStyles)[number];
export type Cue = readonly [
  at: number,
  timbre: Timbre,
  frequency: number,
  strength: number,
  sample?: string | { effectUrl: string | readonly string[] },
];
export type Motion = { duration: number; tracks: Record<string, Track>; cues: readonly Cue[] };

export type Icon = {
  name: string;
  label: string;
  description: string;
  states: readonly string[];
  preview: string;
  art: (style: IconStyle) => string;
  rest?: Record<string, Record<string, Pose>>;
  motion: Record<string, Motion>;
};

const primary = 'var(--gerak-primary,#00B2FF)';
const surface = 'var(--gerak-surface,Canvas)';
export const softTint = (ink: string, background: string) =>
  `color-mix(in srgb,${ink} 75%,${background})`;
export const colorTokens = {
  primary,
  accent: `var(--gerak-accent,color-mix(in srgb,${primary} 38%,${surface}))`,
  tint: `var(--gerak-accent,${softTint(primary, surface)})`,
  surface,
};
const { primary: p, accent: a } = colorTokens;
export const fill = (d: string, color = p, extra = '') =>
  `<path d="${d}" fill="${color}" ${extra}/>`;
export const stroke = (d: string, width: number, color = p, extra = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const circle = (x: number, y: number, r: number, color = a) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
// One dot weight for every icon that carries one (i, ?, !), so the sets match.
// Reuse this instead of re-authoring a dot per manifest. Outline must stay
// stroke-only, so there the dot is a ring stroked at 1.75 like every other
// outline mark; its radius is inset so the ring's outer edge lands where a
// filled dot of the same radius would end.
export const dotRadius = 1;
export const dot = (x: number, y: number, color = p, filled = true) =>
  filled
    ? `<circle cx="${x}" cy="${y}" r="${dotRadius}" fill="${color}"/>`
    : `<circle cx="${x}" cy="${y}" r="${dotRadius * 0.5}" fill="none" stroke="${color}" stroke-width="1.75"/>`;
export const duotoneFill = (d: string, opacity = 0.3) =>
  fill(d, colorTokens.tint, `fill-opacity="${opacity}"`);
export const silhouette = (style: IconStyle, path: string, color = p) =>
  (style === 'duotone' ? duotoneFill(path) : style === 'solid' ? fill(path, color) : '') +
  (style === 'solid' ? '' : stroke(path, 1.75, color));
export const part = (id: string, x: number, y: number, art: string, opacity = 1) =>
  `<g data-rig-layer="${id}" style="transform-box:view-box;transform-origin:${x}px ${y}px;transform:var(--gerak-${id}-transform,none);opacity:var(--gerak-${id}-opacity,${opacity})">${art}</g>`;
export const pulse = (x = 1.1, y = 0.88): Track => [
  [0, {}],
  [0.19, { sx: x, sy: y }],
  [0.48, { sx: 0.96, sy: 1.07 }],
  [1, {}],
];
export const sparks: Track = [
  [0, { opacity: 0, sx: 0.62, sy: 0.62 }],
  [0.24, { opacity: 0, sx: 0.66, sy: 0.66 }],
  [0.47, { opacity: 1, sx: 1.03, sy: 1.03 }],
  [1, { opacity: 0, sx: 1.25, sy: 1.25 }],
];
export const draw = (from: number): Track => [
  [0, { dash: from, opacity: 0 }],
  [0.23, { dash: from, opacity: 1 }],
  [0.68, { dash: 0, opacity: 1 }],
  [1, { dash: 0, opacity: 1 }],
];

export function defineIcon(icon: Icon) {
  for (const motion of Object.values(icon.motion)) prepareMotion(motion);
  return icon;
}

export function restingStyle(icon: Icon, state: string): Record<string, string | number> {
  return Object.fromEntries(
    Object.entries(icon.rest?.[state] ?? {}).flatMap(([id, pose]) => [
      [`--gerak-${id}-transform`, transform(pose)],
      ...(pose.opacity === undefined ? [] : [[`--gerak-${id}-opacity`, pose.opacity]]),
    ]),
  );
}
