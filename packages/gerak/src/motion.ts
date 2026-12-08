export type Pose = {
  x?: number;
  y?: number;
  rotate?: number;
  sx?: number;
  sy?: number;
  opacity?: number;
  dash?: number;
};

type Beat = readonly [position: number, pose: Pose];
export type Track = readonly Beat[];
const rest = { x: 0, y: 0, rotate: 0, sx: 1, sy: 1, opacity: 1, dash: 0 } satisfies Required<Pose>;
type Channel = keyof typeof rest;
const channels = Object.keys(rest) as Channel[];

export const transform = ({ x = 0, y = 0, rotate = 0, sx = 1, sy = 1 }: Pose) =>
  `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${sx}, ${sy})`;

function tangent(before: number, after: number) {
  return before * after > 0 ? (2 * before * after) / (before + after) : 0;
}

export function bake(track: Track, duration: number): Keyframe[] {
  const absolute = track.map(([offset, pose]) => [offset, { ...rest, ...pose }] as const);
  const frames: Keyframe[] = [];
  const opacity = track.some(([, p]) => p.opacity !== undefined);
  const dash = track.some(([, p]) => p.dash !== undefined);
  const frame = (offset: number, pose: Required<Pose>) => ({
    offset,
    transform: transform(pose),
    ...(opacity ? { opacity: pose.opacity } : {}),
    ...(dash ? { strokeDashoffset: pose.dash } : {}),
  });
  frames.push(frame(...absolute[0]));
  for (let j = 1; j < absolute.length; j++) {
    const [start, from] = absolute[j - 1],
      [end, to] = absolute[j];
    const prev = absolute[j - 2],
      next = absolute[j + 1];
    const span = end - start;
    const count = Math.max(2, Math.ceil((span * duration) / 16));
    const speeds = channels.map((key) => {
      const slope = (to[key] - from[key]) / span;
      return [
        prev ? span * tangent((from[key] - prev[1][key]) / (start - prev[0]), slope) : 0,
        next ? span * tangent(slope, (next[1][key] - to[key]) / (next[0] - end)) : 0,
      ];
    });
    for (let i = 1; i < count; i++) {
      const t = i / count;
      const blend = t * t * (3 - 2 * t);
      const pose = { ...rest };
      channels.forEach((key, k) => {
        const value =
          from[key] +
          (to[key] - from[key]) * blend +
          t * (1 - t) * ((1 - t) * speeds[k][0] - t * speeds[k][1]);
        pose[key] = Math.min(
          Math.max(from[key], to[key]),
          Math.max(Math.min(from[key], to[key]), value),
        );
      });
      frames.push(frame(start + span * t, pose));
    }
    frames.push(frame(end, to));
  }
  return frames;
}

type TimedMotion = { duration: number; tracks: Record<string, Track> };
const running = new WeakMap<
  Element,
  Set<{ animation: Animation; layer: SVGGElement; prior: string }>
>();
const prepared = new WeakMap<TimedMotion, [string, Keyframe[]][]>();

export function prepareMotion(motion: TimedMotion) {
  const cached = prepared.get(motion);
  if (cached) return cached;
  const tracks = Object.entries(motion.tracks).map(([part, points]): [string, Keyframe[]] => [
    part,
    bake(points, motion.duration),
  ]);
  prepared.set(motion, tracks);
  return tracks;
}

export function stop(svg: Element) {
  running.get(svg)?.forEach(({ animation, layer, prior }) => {
    animation.onfinish = null;
    animation.cancel();
    layer.style.willChange = prior;
  });
  running.delete(svg);
}

export function animate(svg: SVGSVGElement, motion: TimedMotion) {
  stop(svg);
  if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches)
    return;
  const animations = new Set<{ animation: Animation; layer: SVGGElement; prior: string }>();
  for (const [part, frames] of prepareMotion(motion)) {
    const layer = svg.querySelector<SVGGElement>(`[data-rig-layer="${part}"]`);
    if (typeof layer?.animate !== 'function') continue;
    const prior = layer.style.willChange;
    layer.style.willChange =
      frames[0].strokeDashoffset !== undefined
        ? 'transform, opacity, stroke-dashoffset'
        : frames[0].opacity !== undefined
          ? 'transform, opacity'
          : 'transform';
    const animation = layer.animate(frames, { duration: motion.duration, fill: 'none' });
    const active = { animation, layer, prior };
    animations.add(active);
    animation.onfinish = () => {
      layer.style.willChange = prior;
      animations.delete(active);
      if (!animations.size) running.delete(svg);
    };
  }
  if (animations.size) running.set(svg, animations);
}
