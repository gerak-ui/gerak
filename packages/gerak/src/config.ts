import type { IconStyle } from './icon';

export type Trigger = 'click' | 'manual' | 'hover' | 'state';
export type GerakOptions = {
  sound?: boolean;
  volume?: number;
  variant?: IconStyle;
  soundBaseUrl?: string;
  trigger?: Trigger;
};
export const defaults = Object.freeze({
  sound: false,
  volume: 0.45,
  variant: 'duotone',
  trigger: 'click',
} as const);
type Settings = Required<Omit<GerakOptions, 'soundBaseUrl'>> & Pick<GerakOptions, 'soundBaseUrl'>;

export function resolveOptions(...layers: GerakOptions[]): Settings {
  const result: Settings = { ...defaults };
  for (const { sound, volume, variant, trigger, soundBaseUrl } of layers) {
    if (sound !== undefined) result.sound = sound;
    if (volume !== undefined && Number.isFinite(volume))
      result.volume = Math.max(0, Math.min(1, volume));
    if (variant !== undefined) result.variant = variant;
    if (trigger !== undefined) result.trigger = trigger;
    if (soundBaseUrl !== undefined) result.soundBaseUrl = soundBaseUrl;
  }
  return result;
}

let settings = resolveOptions();
const listeners = new Set<() => void>();
export const gerak = {
  set(next: GerakOptions) {
    settings = resolveOptions(settings, next);
    for (const listener of listeners) listener();
  },
  get: () => ({ ...settings }),
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

const clips = new Map<string, string>();
export function registerSound(name: string, url: string) {
  clips.set(name, url);
}
export function soundUrl(name: string, base?: string) {
  const file = name.split('/').at(-1)!;
  return base ? `${base.replace(/\/+$/, '')}/${file}` : clips.get(file.replace(/\.mp3$/, ''));
}
