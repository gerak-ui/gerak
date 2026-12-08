import { gerakAudio } from './audio';
import { gerak, resolveOptions, soundUrl, type GerakOptions } from './config';
import { restingStyle, type Cue, type Icon } from './icon';
import { animate, stop as stopMotion } from './motion';

export type IconOptions = GerakOptions & {
  state?: string;
  size?: number;
  label?: string;
  primaryColor?: string;
  accentColor?: string;
};
export type PlayOptions = { state?: string; sound?: boolean; gesture?: boolean };
export type GerakHandle = { play(value?: string | PlayOptions): void; stop(): void };

function resolveCues(cues: readonly Cue[], base?: string): Cue[] {
  return cues.map(([at, timbre, hz, gain, sample]) => {
    if (!sample || typeof sample === 'string') return [at, timbre, hz, gain, sample];
    const { effectUrl } = sample;
    if (typeof effectUrl === 'string') {
      const url = soundUrl(effectUrl, base);
      return [at, timbre, hz, gain, url ? { effectUrl: url } : undefined];
    }
    const urls = effectUrl.map((url) => soundUrl(url, base)).filter((url) => url !== undefined);
    return [at, timbre, hz, gain, urls.length ? { effectUrl: urls } : undefined];
  });
}

export function prepareIcon(icon: Icon, options: GerakOptions) {
  if (!options.sound || options.volume === 0 || typeof window === 'undefined') return;
  gerakAudio.setEnabled(true);
  void gerakAudio.prepare(
    Object.values(icon.motion).flatMap((motion) => resolveCues(motion.cues, options.soundBaseUrl)),
  );
}

export function unlockAudio() {
  gerakAudio.setEnabled(true);
  return gerakAudio.unlock();
}

export function playIcon(
  node: SVGSVGElement,
  icon: Icon,
  options: IconOptions,
  input?: string | PlayOptions,
) {
  const value = typeof input === 'string' ? { state: input } : (input ?? {});
  const settings = resolveOptions(options);
  const motion =
    icon.motion[
      value.state ?? (options.state && icon.motion[options.state] ? options.state : icon.preview)
    ];
  if (!motion) {
    stopIcon(node);
    return;
  }
  animate(node, motion);
  if (!(value.sound ?? settings.sound) || settings.volume === 0) {
    gerakAudio.cancel(node);
    return;
  }
  gerakAudio.setEnabled(true);
  const cues = resolveCues(motion.cues, settings.soundBaseUrl);
  const gesture =
    value.gesture ?? (typeof navigator !== 'undefined' && navigator.userActivation?.isActive);
  if (gesture) void gerakAudio.playOnGesture(cues, node, settings.volume);
  else gerakAudio.play(cues, 0, node, settings.volume);
}

export function stopIcon(node: SVGSVGElement) {
  stopMotion(node);
  gerakAudio.cancel(node);
}
export const cancelAudio = (node: SVGSVGElement) => gerakAudio.cancel(node);

export function iconAttributes(icon: Icon, options: IconOptions) {
  const size = options.size ?? 24;
  return {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 24 24',
    width: size,
    height: size,
    focusable: false,
    role: options.label ? 'img' : undefined,
    'aria-label': options.label,
    'aria-hidden': options.label ? undefined : true,
    style: {
      ...restingStyle(icon, options.state ?? icon.states[0]),
      ...(options.primaryColor ? { '--gerak-primary': options.primaryColor } : {}),
      ...(options.accentColor ? { '--gerak-accent': options.accentColor } : {}),
    },
  };
}

export function mountIcon(host: Element, icon: Icon, initial: IconOptions = {}) {
  const svg = host.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'svg');
  host.append(svg);
  let options = initial,
    settings = resolveOptions(gerak.get(), options),
    last: IconOptions | undefined;
  let styleNames: string[] = [];
  const play = (value?: string | PlayOptions) => {
    const next = typeof value === 'string' ? value : value?.state;
    if (next && next !== options.state) {
      options = { ...options, state: next };
      render(false);
    }
    playIcon(svg, icon, { ...options, ...settings }, value);
  };
  const render = (transitions = true) => {
    settings = resolveOptions(gerak.get(), options);
    const resolved = { ...options, ...settings };
    const { style, ...attributes } = iconAttributes(icon, resolved);
    if (last?.variant !== resolved.variant) {
      stopIcon(svg);
      svg.innerHTML = icon.art(settings.variant);
    }
    for (const [key, value] of Object.entries(attributes)) {
      if (value === undefined) svg.removeAttribute(key);
      else svg.setAttribute(key, String(value));
    }
    for (const key of styleNames) if (!(key in style)) svg.style.removeProperty(key);
    for (const [key, value] of Object.entries(style)) svg.style.setProperty(key, String(value));
    styleNames = Object.keys(style);
    if (
      last?.sound !== settings.sound ||
      last?.volume !== settings.volume ||
      last?.soundBaseUrl !== settings.soundBaseUrl
    ) {
      cancelAudio(svg);
      prepareIcon(icon, settings);
    }
    const stateChanged = last && last.state !== options.state;
    last = resolved;
    if (transitions && stateChanged && settings.trigger !== 'manual')
      playIcon(svg, icon, resolved, { state: options.state ?? icon.states[0] });
  };
  const click = () => {
    if (settings.trigger === 'click') play({ gesture: true });
  };
  const hover = (e: PointerEvent) => {
    if (settings.trigger === 'hover' && e.pointerType !== 'touch') play({ sound: false });
  };
  svg.addEventListener('click', click);
  svg.addEventListener('pointerenter', hover);
  const unsubscribe = gerak.subscribe(render);
  render(false);
  return {
    svg,
    play,
    stop: () => stopIcon(svg),
    update(next: IconOptions) {
      options = next;
      render();
    },
    destroy() {
      unsubscribe();
      stopIcon(svg);
      svg.remove();
    },
  };
}
