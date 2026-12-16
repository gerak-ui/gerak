import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createAudio } from './audio';
import { renderCue, sampleRate } from './synth';
import { reactSnippet, staticSvg } from './copy';
import {
  Check,
  CheckIcon,
  Copy,
  CopyIcon,
  GerakIcon,
  GerakProvider,
  Heart,
  HeartIcon,
  Trash,
  TrashIcon,
  Lock,
  LockIcon,
  Search,
  SearchIcon,
  Star,
  StarIcon,
  Mail,
  MailIcon,
  Volume,
  VolumeIcon,
  Gear,
  GearIcon,
  Gift,
  GiftIcon,
  Refresh,
  RefreshIcon,
} from './react';
import { gerak, resolveOptions, soundUrl } from './config';
import { getIcon, iconNames, iconStyles, restingStyle } from './icons';
import { animate, bake, prepareMotion, stop, transform, type Track } from './motion';

afterEach(() => vi.unstubAllGlobals());

describe('original icon manifests', () => {
  it('ships all free SVGs with complete, timed rigs in all three variants', () => {
    expect(iconNames).toEqual([
      'bell',
      'bookmark',
      'send',
      'upload',
      'check',
      'toggle',
      'heart',
      'copy',
      'trash',
      'sort',
      'sidebar',
      'layout-grid',
      'lock',
      'search',
      'star',
      'mail',
      'volume',
      'gear',
      'gift',
      'refresh',
      'home',
      'sun',
      'moon',
      'info',
      'error',
      'warning',
      'help',
      'calendar',
      'user',
      'download',
      'folder',
      'edit',
      'filter',
      'menu',
      'chat',
      'plus',
      'close',
      'play-pause',
      'record',
      'skip-next',
      'minus',
      'more-horizontal',
      'clock-tick',
      'video',
      'zap',
      'phone',
      'megaphone',
      'link',
      'share',
      'file',
      'thumbs-up',
      'pin',
      'flag',
      'external-link',
      'list',
      'arrow-right',
      'arrow-left',
      'arrow-up',
      'arrow-down',
      'more-vertical',
      'log-in',
      'log-out',
      'undo',
      'redo',
      'zoom-in',
      'zoom-out',
      'grip',
      'loader',
      'chevron-down',
      'chevron-up',
      'chevron-left',
      'chevron-right',
      'brackets',
      'diamond',
      'briefcase',
      'infinity',
      'compass-rose',
      'sliders-bars',
      'maximize',
      'minimize',
      'power',
      'message-plus',
      'bell-off',
      'folder-check',
      'printer',
      'music',
      'sliders-v',
      'layout-rows',
      'layout-cols',
      'corner-up',
      'rotate-cw',
      'rotate-ccw',
      'phone-off',
      'mail-check',
      'at-sign',
      'file-minus',
      'folder-minus',
      'hard-disk',
      'play-circle',
      'check-circle',
      'x-circle',
      'plus-circle',
      'minus-circle',
      'alert-circle',
      'help-circle',
      'info-circle',
      'chevron-up-down',
      'chevrons-right',
      'chevrons-left',
      'arrow-up-right',
      'arrow-down-left',
      'eye-open',
      'sliders-h',
      'grid-2x2',
      'chat-dots',
      'envelope-open',
      'phone-in',
      'phone-out',
      'share-2',
      'send-2',
      'file-copy',
      'file-up',
      'file-down',
      'folder-up',
      'folder-down',
      'pause-circle',
      'stop-circle',
      'skip-prev',
      'volume-2',
      'eye-closed',
      'lock-unlocked',
      'bell-dot',
      'bookmark-plus',
      'calendar-plus',
      'check-double',
      'clock-alarm',
      'cloud-off',
      'compass-2',
      'copy-check',
      'download-cloud',
      'folder-heart',
      'heart-crack',
      'layers-2',
      'link-2',
      'map-pin-2',
      'message-square',
      'moon-star',
      'panel-bottom',
      'shield-plus',
      'sparkles-2',
    ]);
    for (const name of iconNames) {
      const icon = getIcon(name);
      expect(icon.states).toContain(icon.preview);
      const artwork = iconStyles.map((style) => icon.art(style));
      expect(new Set(artwork).size).toBe(3);
      for (const art of artwork) {
        expect(art).toContain('--gerak-primary');
      }
      expect(artwork[0]).toContain('--gerak-accent');
      expect(artwork[1]).toContain('stroke="var(--gerak-primary,#00B2FF)"');
      expect(artwork[1]).toContain('stroke-width="1.75"');
      for (const [state, motion] of Object.entries(icon.motion)) {
        expect(icon.states).toContain(state);
        for (const [id, track] of Object.entries(motion.tracks)) {
          for (const art of artwork) expect(art).toContain(`data-rig-layer="${id}"`);
          expect(track[0][0]).toBe(0);
          expect(track.at(-1)?.[0]).toBe(1);
          expect(track.every(([t], i) => i === 0 || t > track[i - 1][0])).toBe(true);
        }
        expect(motion.cues.every(([at]) => at >= 0 && at <= motion.duration / 1000)).toBe(true);
      }
    }
    expect(restingStyle(getIcon('toggle'), 'on')['--gerak-thumb-transform']).toContain('8px');
    expect(restingStyle(getIcon('bookmark'), 'saved')['--gerak-star-opacity']).toBe(1);
  });

  it.each([
    ['flag', 'wave', ['mast', 'pennant']],
    ['external-link', 'open', ['frame', 'arrow']],
    ['list', 'align', ['rows', 'top', 'middle', 'bottom']],
    ['arrow-right', 'forward', ['shaft', 'head']],
    ['arrow-left', 'forward', ['shaft', 'head']],
    ['arrow-up', 'forward', ['shaft', 'head']],
    ['arrow-down', 'forward', ['shaft', 'head']],
    ['more-vertical', 'menu', ['top', 'middle', 'bottom']],
  ] as const)(
    '%s has a replayable action with a recorded effect and fallback',
    (name, state, layers) => {
      const motion = getIcon(name).motion[state];
      expect(Object.keys(motion.tracks)).toEqual(expect.arrayContaining([...layers]));
      for (const layer of layers) expect(motion.tracks[layer].at(-1)?.[1]).toEqual({});
      expect(motion.cues[0][1]).toBeTruthy();
      expect(motion.cues.some((cue) => typeof cue[4] === 'object' && 'effectUrl' in cue[4])).toBe(
        true,
      );
    },
  );

  it.each([
    ['arrow-left', 180],
    ['arrow-up', -90],
    ['arrow-down', 90],
  ] as const)('%s rotates the arrow rig and shares its sound', (name, degrees) => {
    const icon = getIcon(name);
    expect(icon.art('outline')).toContain(`rotate(${degrees} 12 12)`);
    expect(icon.motion.forward.cues).toEqual(getIcon('arrow-right').motion.forward.cues);
  });

  it('uses the same recorded effect and fallback cues for both more icons', () => {
    expect(getIcon('more-vertical').motion.menu.cues).toEqual(
      getIcon('more-horizontal').motion.menu.cues,
    );
  });

  it('keeps outline stroke-only and solid structural art independent of accent opacity', () => {
    for (const name of iconNames) {
      const icon = getIcon(name);
      const outline = icon.art('outline');
      const solid = icon.art('solid');
      expect(new Set(outline.match(/fill="[^"]+"/g))).toEqual(new Set(['fill="none"']));
      // Volume's moving slash has a surface-colored backing to separate it from
      // the speaker; its visible primary strokes still use the outline width.
      const outlineInk = outline.replace(
        /<path d="M5 6 15\.8 16\.6" fill="none" stroke="var\(--gerak-surface,Canvas\)" stroke-width="3\.75"[^>]*\/>/,
        '',
      );
      expect(new Set(outlineInk.match(/stroke-width="[^"]+"/g))).toEqual(
        new Set(['stroke-width="1.75"']),
      );
      for (const art of [outline, solid]) {
        expect(art).not.toMatch(/--gerak-accent|(?:fill|stroke)-opacity=/);
      }
    }
    const colors = {
      size: 16,
      variant: 'solid',
      primaryColor: '#222',
      surfaceColor: '#eee',
      accentColor: 'transparent',
    } as const;
    expect(staticSvg({ ...colors, name: 'check', state: 'success' })).toContain(
      'stroke="#eee" stroke-width="2"',
    );
    const toggle = staticSvg({ ...colors, name: 'toggle', state: 'on' });
    expect(toggle).toContain('transform="translate(8 0)"');
    expect(toggle).toContain('r="3.6" fill="#eee"');
    expect(staticSvg({ ...colors, name: 'send', state: 'idle' })).toContain(
      'fill="#222" fill-rule="evenodd"',
    );
  });

  it('exposes Heart and Copy with a persistent like pose and matched effects', () => {
    expect(Heart).toBe(HeartIcon);
    expect(Copy).toBe(CopyIcon);
    expect(restingStyle(getIcon('heart'), 'liked')['--gerak-blush-opacity']).toBe(1);
    for (const name of ['heart', 'copy'] as const) {
      const icon = getIcon(name);
      expect(icon.motion[icon.preview].cues[0][4]).toEqual({ effectUrl: `/sounds/${name}.mp3` });
    }
  });

  it.each([
    ['heart', 'heart', 'stitch', 0.1, 0.15],
    ['copy', 'front', 'corner', 0.43, 0.53],
    ['trash', 'lid', 'handle', 0.2, 0.27],
    ['lock', 'shackle', 'keyhole', 0.34, 0.48],
    ['search', 'glass', 'glint', 0.33, 0.46],
    ['star', 'badge', 'reflection', 0.075, 0.42],
    ['mail', 'flap', 'seal', 0.32, 0.39],
    ['gift', 'lid', 'bow', 0.25, 0.44],
  ] as const)(
    'times the %s sound at contact and lets its secondary layer react afterward',
    (name, actor, reaction, contact, followThrough) => {
      const icon = getIcon(name);
      const { cues, duration, tracks } = icon.motion[icon.preview];
      expect(cues).toHaveLength(1);
      expect(Math.abs(cues[0][0] * 1000 - contact * duration)).toBeLessThanOrEqual(1);
      expect(tracks[actor].some(([time]) => time === contact)).toBe(true);
      expect(followThrough).toBeGreaterThan(contact);
      const reactionPose = tracks[reaction].find(([time]) => time === followThrough)?.[1];
      expect(Object.keys(reactionPose ?? {})).not.toHaveLength(0);
      expect(tracks[reaction].at(-1)?.[1]).toEqual({});
    },
  );

  it.each([
    ['trash', Trash, TrashIcon],
    ['lock', Lock, LockIcon],
    ['search', Search, SearchIcon],
    ['star', Star, StarIcon],
    ['mail', Mail, MailIcon],
    ['gift', Gift, GiftIcon],
  ] as const)(
    'exposes %s with a momentary rig and its own recorded and fallback sound',
    (name, Component, alias) => {
      expect(Component).toBe(alias);
      expect(renderToStaticMarkup(<Component variant="solid" label={name} />)).toContain(
        `aria-label="${name}"`,
      );
      const icon = getIcon(name);
      expect(icon.states).toEqual(['idle', icon.preview]);
      expect(icon.rest).toBeUndefined();
      const motion = icon.motion[icon.preview];
      for (const track of Object.values(motion.tracks)) expect(track.at(-1)?.[1]).toEqual({});
      const [cue] = motion.cues;
      expect(cue[4]).toEqual({ effectUrl: `/sounds/${name}.mp3` });
      expect(renderCue(cue[1], cue[2]).some((value) => value !== 0)).toBe(true);
    },
  );

  it('exposes Gear with one detent and a glint that only appears after contact', () => {
    expect(Gear).toBe(GearIcon);
    const icon = getIcon('gear');
    expect(renderToStaticMarkup(<Gear />)).toContain('data-rig-layer="glint"');
    const { tracks, cues, duration } = icon.motion.turn;
    const [[at, timbre, frequency, , sample]] = cues;
    expect(cues).toHaveLength(1);
    expect(sample).toEqual({ effectUrl: '/sounds/gear.mp3' });
    expect(renderCue(timbre, frequency).some((value) => value !== 0)).toBe(true);
    const [contact] = tracks.rotor.find(([, pose]) => pose.rotate === 60)!;
    expect(Math.abs(at * 1000 - contact * duration)).toBeLessThanOrEqual(1);
    expect(tracks.glint.find(([time]) => time === contact)?.[1].opacity).toBe(0);
    expect(tracks.glint.some(([time, pose]) => time > contact && pose.opacity === 1)).toBe(true);
    expect(tracks.glint.at(-1)?.[1].opacity).toBe(0);
  });

  it('exposes Refresh with one crisp turn and a tip that lags the stop', () => {
    expect(Refresh).toBe(RefreshIcon);
    const icon = getIcon('refresh');
    expect(icon.states).toEqual(['idle', 'turn']);
    expect(icon.rest).toBeUndefined();
    expect(renderToStaticMarkup(<Refresh />)).toContain('data-rig-layer="tip"');
    const { tracks, cues, duration } = icon.motion.turn;
    const [[at, timbre, frequency, , sample]] = cues;
    expect(cues).toHaveLength(1);
    expect(sample).toEqual({ effectUrl: '/sounds/refresh.mp3' });
    expect(renderCue(timbre, frequency).some((value) => value !== 0)).toBe(true);
    const [spin] = tracks.rotor.find(([, pose]) => pose.rotate === -12)!;
    expect(at).toBe(spin);
    expect(at * duration).toBeCloseTo(98);
    const [contact] = tracks.rotor.find(([, pose]) => pose.rotate === 372)!;
    expect(tracks.tip.find(([time]) => time === contact)?.[1].rotate).toBe(-6);
    expect(tracks.tip.some(([time, pose]) => time > contact && (pose.rotate ?? 0) > 0)).toBe(true);
    expect(tracks.rotor.at(-1)?.[1]).toEqual({ rotate: 360 });
    expect(tracks.tip.at(-1)?.[1]).toEqual({});
  });

  it('exposes Volume with persistent speaker states and a silent mute transition', () => {
    expect(Volume).toBe(VolumeIcon);
    const icon = getIcon('volume');
    expect(icon.states).toEqual(['off', 'on']);
    for (const variant of iconStyles) {
      const on = renderToStaticMarkup(<Volume state="on" variant={variant} />);
      expect(on).toContain('--gerak-far-opacity:1');
      expect(on).toContain('--gerak-mute-opacity:0');
      const off = renderToStaticMarkup(<Volume state="off" variant={variant} />);
      expect(off).toContain('opacity:var(--gerak-near-opacity,0)');
      expect(off).toContain('opacity:var(--gerak-far-opacity,0)');
      expect(off).toContain('opacity:var(--gerak-mute-opacity,1)');
      expect(off).toContain('M5 6 15.8 16.6');
      expect(off).toContain('--gerak-surface');
      expect(off).not.toMatch(/--gerak-(?:near|far|mute)-opacity:/);
    }
    const [[, timbre, frequency, , sample]] = icon.motion.on.cues;
    expect(sample).toEqual({ effectUrl: '/sounds/volume.mp3' });
    expect(renderCue(timbre, frequency).some((value) => value !== 0)).toBe(true);
    expect(icon.motion.off.cues).toEqual([]);
  });
});

describe('spring playback', () => {
  const track: Track = [
    [0, {}],
    [0.5, { x: 10, opacity: 0.6 }],
    [1, {}],
  ];
  const motion = { duration: 500, tracks: { part: track } };

  it('smooths authored beats without adding a second overshoot', () => {
    const frames = bake(track, motion.duration);
    expect(frames.length).toBeGreaterThan(25);
    expect(frames[0].offset).toBe(0);
    expect(frames.find((frame) => frame.offset === 0.5)?.transform).toBe(transform({ x: 10 }));
    const xs = frames.map((f) => Number(String(f.transform).match(/translate\((-?[\d.]+)px/)?.[1]));
    expect(Math.max(...xs)).toBe(10);
    expect(
      xs
        .slice(0, frames.findIndex((frame) => frame.offset === 0.5) + 1)
        .every((x, i) => i === 0 || x >= xs[i - 1]),
    ).toBe(true);
    expect(prepareMotion(motion)).toBe(prepareMotion(motion));
    expect(frames.at(-1)).toMatchObject({ offset: 1, transform: transform({}), opacity: 1 });
  });

  it('plays named layers, cancels retriggers, and skips reduced motion', () => {
    const cancel = vi.fn();
    const element = { style: { willChange: '' }, animate: vi.fn(() => ({ cancel })) };
    const querySelector = vi.fn(() => element);
    const svg = { querySelector } as unknown as SVGSVGElement;
    const matchMedia = vi.fn(() => ({ matches: false }));
    vi.stubGlobal('matchMedia', matchMedia);
    animate(svg, motion);
    expect(querySelector).toHaveBeenCalledWith('[data-rig-layer="part"]');
    expect(element.animate).toHaveBeenCalledWith(expect.any(Array), {
      duration: 500,
      fill: 'none',
    });
    expect(element.style.willChange).toBe('transform, opacity');
    animate(svg, motion);
    expect(cancel).toHaveBeenCalledTimes(1);
    matchMedia.mockReturnValue({ matches: true });
    animate(svg, motion);
    expect(cancel).toHaveBeenCalledTimes(2);
    expect(element.animate).toHaveBeenCalledTimes(2);
    expect(element.style.willChange).toBe('');
    expect(matchMedia).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
    stop(svg);
  });
});

describe('opt-in audio', () => {
  const cue = [[0.12, 'chime', 430, 0.5]] as const;

  it('renders a decaying, bounded 44.1kHz crystal arpeggio and material-specific waveforms', () => {
    const pcm = renderCue('crystal', 1568);
    const energy = (from: number, to: number) =>
      pcm.slice(from * sampleRate, to * sampleRate).reduce((sum, n) => sum + n * n, 0);
    expect(pcm.length).toBe(sampleRate / 2);
    expect(Math.max(...pcm.map(Math.abs))).toBeLessThan(1);
    for (const name of iconNames) {
      for (const motion of Object.values(getIcon(name).motion)) {
        for (const [, timbre, hz] of motion.cues) {
          expect(Math.max(...renderCue(timbre, hz).map(Math.abs))).toBeCloseTo(0.72);
        }
      }
    }
    expect(energy(0.04, 0.06)).toBeGreaterThan(energy(0.36, 0.38) * 10);
    expect(pcm).toEqual(renderCue('crystal', 1568));
    expect(renderCue('switch', 475)).not.toEqual(renderCue('switch', 286));
    expect(getIcon('check').motion.success.cues[0].slice(1, 3)).toEqual(['crystal', 1568]);
  });

  it('only builds audio on opt-in/unlock, drops locked cues, schedules offsets, and mutes pending voices', async () => {
    const started = vi.fn();
    const stopped = vi.fn();
    const faded = vi.fn();
    const param = () => ({
      value: 1,
      setValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
      cancelScheduledValues: vi.fn(),
      setTargetAtTime: faded,
    });
    const constructor = vi.fn();
    let resume: () => void = () => {};
    const createBuffer = vi.fn((_channels: number, samples: number, rate: number) => ({
      duration: samples / rate,
      getChannelData: () => new Float32Array(samples),
      copyToChannel: vi.fn(),
    }));
    const node = {
      connect: vi.fn(function <T>(to: T) {
        return to;
      }),
      disconnect: vi.fn(),
    };
    class Context {
      currentTime = 10;
      state = 'suspended';
      destination = {};
      constructor() {
        constructor();
      }
      resume() {
        return new Promise<void>((resolve) => {
          resume = () => {
            this.state = 'running';
            resolve();
          };
        });
      }
      createGain() {
        return { ...node, gain: param() };
      }
      createBuffer = createBuffer;
      createDelay() {
        return { ...node, delayTime: param() };
      }
      createWaveShaper() {
        return { ...node, curve: null };
      }
      createBufferSource() {
        return {
          ...node,
          start(this: { buffer: AudioBuffer }, at: number) {
            chosen.push(this.buffer);
            started(at);
          },
          stop: stopped,
          onended: null,
        };
      }
    }
    const chosen: AudioBuffer[] = [];
    const samples = new Float32Array([0.1, -0.2]);
    const decoded = { numberOfChannels: 1, duration: 0.5, getChannelData: () => samples };
    const decodeAudioData = vi.fn(async () => decoded);
    vi.stubGlobal(
      'OfflineAudioContext',
      class {
        decodeAudioData = decodeAudioData;
      },
    );
    const fetchSample = vi.fn(
      async (url: string) =>
        new Response(new Uint8Array([1]), { status: url.endsWith('missing.mp3') ? 404 : 200 }),
    );
    vi.stubGlobal('fetch', fetchSample);
    vi.stubGlobal('AudioContext', Context);
    const audio = createAudio();
    expect(await audio.unlock()).toBe(false);
    expect(audio.play(cue)).toBe(false);
    expect(constructor).not.toHaveBeenCalled();
    audio.setEnabled(true);
    await audio.prepare(cue);
    let time = 1_000;
    vi.spyOn(performance, 'now').mockImplementation(() => time);
    const firstClick = audio.playOnGesture(cue);
    expect(audio.play(cue)).toBe(false);
    expect(started).not.toHaveBeenCalled();
    time += 300;
    resume();
    await firstClick;
    expect(started).toHaveBeenCalledTimes(1);
    expect(started.mock.calls[0][0]).toBeCloseTo(10.008);
    for (let i = 0; i < 2; i++) expect(audio.play(cue)).toBe(true);
    expect(started.mock.calls.at(-1)?.[0]).toBeCloseTo(10.12);
    expect(createBuffer).toHaveBeenCalledTimes(1);
    expect(faded).toHaveBeenCalledTimes(1);
    audio.setEnabled(false);
    expect(faded).toHaveBeenCalledTimes(3);
    expect(stopped).toHaveBeenCalledWith(10.017);
    expect(audio.play(cue)).toBe(false);

    audio.setEnabled(true);
    const recorded = [[0.12, 'chime', 430, 0.85, '/sounds/check.mp3']] as const;
    const missing = [[0.12, 'chime', 430, 0.85, '/sounds/missing.mp3']] as const;
    await audio.prepare([...recorded, ...missing]);
    expect(audio.play(recorded)).toBe(true);
    expect(chosen.at(-1)).toBe(decoded);
    expect(samples[1]).toBeCloseTo(-0.72);
    expect(audio.play(missing)).toBe(true);
    expect(chosen.at(-1)).toBe(chosen[0]);
    expect(fetchSample).toHaveBeenCalledTimes(2);
    expect(decodeAudioData).toHaveBeenCalledTimes(1);

    const effect = [
      [0.12, 'chime', 430, 0.85, { effectUrl: '/sounds/check.mp3' }],
      [0.28, 'chime', 430, 0.4],
    ] as const;
    const count = started.mock.calls.length;
    expect(audio.play(effect)).toBe(true);
    expect(started).toHaveBeenCalledTimes(count + 1);
    expect(started.mock.calls.at(-1)?.[0]).toBeCloseTo(10.008);
    expect(chosen.at(-1)).toBe(decoded);

    const offlineEffect = [
      [0.12, 'chime', 430, 0.85, { effectUrl: '/sounds/missing.mp3' }],
      [0.28, 'chime', 430, 0.4],
    ] as const;
    expect(audio.play(offlineEffect)).toBe(true);
    expect(started).toHaveBeenCalledTimes(count + 3);
    expect(started.mock.calls.at(-2)?.[0]).toBeCloseTo(10.12);
    expect(started.mock.calls.at(-1)?.[0]).toBeCloseTo(10.28);
    expect(chosen.at(-1)).toBe(chosen[0]);
    vi.restoreAllMocks();
  });

  it('preloads both takes per frequent action and keeps rapid playback at the requested volume', async () => {
    const states = [
      getIcon('toggle').motion.on,
      getIcon('toggle').motion.off,
      getIcon('bookmark').motion.saved,
      getIcon('bookmark').motion.unsaved,
    ];
    const urls = [
      '/sounds/toggle-on.mp3',
      '/sounds/toggle-on-2.mp3',
      '/sounds/toggle-off.mp3',
      '/sounds/toggle-off-2.mp3',
      '/sounds/bookmark-save.mp3',
      '/sounds/bookmark-save-2.mp3',
      '/sounds/bookmark-remove.mp3',
      '/sounds/bookmark-remove-2.mp3',
    ];
    const fetchSample = vi.fn(
      async (url: string) =>
        new Response(new Uint8Array([urls.indexOf(url)]), {
          status: urls.includes(url) ? 200 : 404,
        }),
    );
    vi.stubGlobal('fetch', fetchSample);
    vi.stubGlobal(
      'OfflineAudioContext',
      class {
        async decodeAudioData(bytes: ArrayBuffer) {
          return {
            take: new Uint8Array(bytes)[0],
            duration: 0.5,
            numberOfChannels: 1,
            getChannelData: () => new Float32Array([0.4]),
          };
        }
      },
    );
    const chosen: (number | undefined)[] = [];
    const gains: { value: number }[] = [];
    const node = { connect: <T,>(to: T) => to, disconnect() {} };
    vi.stubGlobal(
      'AudioContext',
      class {
        currentTime = 10;
        state = 'running';
        destination = {};
        createGain() {
          const gain = { value: 1, cancelScheduledValues() {}, setTargetAtTime() {} };
          gains.push(gain);
          return { ...node, gain };
        }
        createDelay() {
          return { ...node, delayTime: { value: 0 } };
        }
        createWaveShaper() {
          return { ...node, curve: null };
        }
        createBuffer() {
          return { duration: 0.5, copyToChannel() {} };
        }
        createBufferSource() {
          return {
            ...node,
            start(this: { buffer: { take?: number } }) {
              chosen.push(this.buffer.take);
            },
            stop() {},
            onended: null,
          };
        }
      },
    );
    const audio = createAudio();
    audio.setEnabled(true);
    await audio.prepare(states.flatMap(({ cues }) => [...cues]));
    expect(fetchSample.mock.calls.flat()).toEqual(urls);
    const random = vi.spyOn(Math, 'random');
    try {
      for (const { cues } of states) {
        random.mockReturnValueOnce(0).mockReturnValueOnce(0.99);
        await audio.playOnGesture(cues, {}, 0.45);
        expect(gains.at(-2)?.value).toBe(0.45);
        await audio.playOnGesture(cues, {}, 0.45);
        expect(gains.at(-2)?.value).toBe(0.45);
      }
      expect(chosen).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
      const missing = '/sounds/not-found.mp3';
      const partial = [[0.12, 'switch', 475, 0.9, { effectUrl: [missing, urls[1]] }]] as const;
      const offline = [
        [0.12, 'switch', 475, 0.9, { effectUrl: [missing, '/sounds/also-not-found.mp3'] }],
      ] as const;
      await audio.prepare([...partial, ...offline]);
      await audio.playOnGesture(partial);
      expect(chosen.at(-1)).toBe(1);
      await audio.playOnGesture(offline);
      expect(chosen.at(-1)).toBeUndefined();
      expect(random).toHaveBeenCalledTimes(8);
    } finally {
      random.mockRestore();
    }
  });
});

describe('rendering and exports', () => {
  it('server-renders original static SVG with accessible labels and two theme colors', () => {
    const markup = renderToStaticMarkup(
      <GerakIcon
        name="bookmark"
        state="saved"
        title="Save this"
        size={32}
        primaryColor="#233521"
        accentColor="#d7ee9f"
      />,
    );
    expect(markup).toContain('viewBox="0 0 24 24"');
    expect(markup).toContain('aria-label="Save this"');
    expect(markup).toContain('width="32"');
    expect(markup).toContain('--gerak-primary:#233521');
    expect(markup).toContain('--gerak-accent:#d7ee9f');
    expect(markup).toContain('--gerak-star-opacity:1');
    expect(renderToStaticMarkup(<GerakIcon name="send" />)).toContain('aria-hidden="true"');
  });

  it('copies the chosen state, size and color in static SVG and React', () => {
    const options = {
      name: 'toggle',
      state: 'on',
      size: 48,
      primaryColor: '#333',
      accentColor: '#eee',
    } as const;
    const svg = staticSvg(options);
    expect(svg).toContain('<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"');
    expect(svg).toContain('transform="translate(8 0)"');
    expect(svg).toContain('fill="#eee"');
    expect(svg).not.toContain('--gerak-');
    expect(reactSnippet(options)).toContain(
      '<Toggle state="on" size={48} primaryColor="#333" accentColor="#eee" />',
    );
    expect(reactSnippet({ ...options, variant: 'outline' })).toContain('variant="outline"');
    const outline = staticSvg({ ...options, variant: 'outline' });
    expect(outline).toContain('stroke-width="1.75"');
    expect(outline).not.toContain('fill-opacity=".22"');
    expect(staticSvg({ ...options, accentColor: undefined })).not.toContain('#eee');
  });

  it('preserves the duotone tint and primary ink with or without an accent', () => {
    for (const name of iconNames) {
      const icon = getIcon(name);
      const options = { name, state: icon.preview, size: 16, primaryColor: '#204050' };
      expect(icon.art('duotone')).toContain(
        'fill="var(--gerak-accent,color-mix(in srgb,var(--gerak-primary,#00B2FF) 75%,var(--gerak-surface,Canvas)))" fill-opacity=',
      );
      expect(staticSvg(options)).toContain(
        'fill="color-mix(in srgb,#204050 75%,Canvas)" fill-opacity=',
      );
      const bright = staticSvg({ ...options, accentColor: '#00e5ff' });
      expect(bright).toContain('fill="#00e5ff" fill-opacity=');
      expect(bright).toContain('stroke="#204050"');
      expect(bright).not.toContain('stroke="#00e5ff"');
    }
    const toggle = staticSvg({
      name: 'toggle',
      state: 'on',
      size: 16,
      primaryColor: '#facc15',
      surfaceColor: '#111',
    });
    expect(toggle).toContain('transform="translate(8 0)"');
    expect(toggle).toContain('fill="color-mix(in srgb,#facc15 75%,#111)"');
    expect(toggle).toContain('stroke="#111" stroke-width="1.65"');
    const saved = staticSvg({
      name: 'bookmark',
      state: 'saved',
      size: 16,
      primaryColor: '#204050',
    });
    expect(saved).toContain('<g opacity="0"><path d="M9.05');
    expect(saved).toContain('<g><path d="M11.58');
  });
});

it('uses provider defaults, icon overrides, and no assumed sound URL on the server', () => {
  expect(Check).toBe(CheckIcon);
  const markup = renderToStaticMarkup(
    <GerakProvider variant="solid">
      <Check variant="outline" label="Confirmed" />
    </GerakProvider>,
  );
  expect(markup).toContain('aria-label="Confirmed"');
  expect(markup).toContain('focusable="false"');
  expect(markup).toContain('stroke-width="1.75"');
  expect(resolveOptions({ sound: true, volume: 0.9 }, { sound: false, volume: 0 })).toMatchObject({
    sound: false,
    volume: 0,
  });
  expect(gerak.get()).toMatchObject({ sound: false, volume: 0.45 });
  expect(soundUrl('check.mp3')).toBeUndefined();
  expect(soundUrl('check.mp3', '/custom/')).toBe('/custom/check.mp3');
});
