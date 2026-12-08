import type { Cue, Timbre } from './icon';
import { normalize, renderCue, sampleRate } from './synth';
declare const __GERAK_WORKER_SOURCE__: string;

const lead = 0.008;
const ceiling = Float32Array.from({ length: 1025 }, (_, i) => {
  const x = i / 512 - 1;
  const over = Math.abs(x) - 0.63;
  return over <= 0 ? x : Math.sign(x) * (0.63 + 0.12 * Math.tanh(over / 0.12));
});
const cueKey = (timbre: Timbre, hz: number) => `${timbre}:${hz}`;
function sampleUrls(sample: Cue[4]): readonly string[] {
  const urls = typeof sample === 'string' ? sample : sample?.effectUrl;
  return typeof urls === 'string' ? [urls] : (urls ?? []);
}

function mixer(context: AudioContext) {
  const input = context.createGain();
  const limiter = context.createWaveShaper();
  limiter.curve = ceiling;
  input.connect(limiter);
  for (const [time, gain] of [
    [0.012, 0.065],
    [0.027, 0.035],
    [0.049, -0.022],
  ]) {
    const delay = context.createDelay(0.05);
    const tap = context.createGain();
    delay.delayTime.value = time;
    tap.gain.value = gain;
    input.connect(delay).connect(tap).connect(limiter);
  }
  limiter.connect(context.destination);
  return input;
}

type Voice = { bus: GainNode; nodes: AudioBufferSourceNode[]; end: number; owner: object };
type Engine = { context: AudioContext; input: GainNode; buffers: Map<string, AudioBuffer> };

export function createAudio() {
  let enabled = false;
  let engine: Engine | undefined;
  let voices: Voice[] = [];
  let worker: Worker | undefined;
  const pcm = new Map<string, Float32Array<ArrayBuffer>>();
  const jobs = new Map<
    string,
    { timbre: Timbre; hz: number; finish: (data: Float32Array<ArrayBuffer>) => void }
  >();
  const pending = new Map<string, Promise<void>>();
  const samples = new Map<string, AudioBuffer>();
  const sampleJobs = new Map<string, Promise<void>>();
  const defaultOwner = {};
  const requests = new WeakMap<object, number>();
  let serial = 0,
    muted = 0;

  function synthesize(timbre: Timbre, hz: number) {
    const key = cueKey(timbre, hz);
    if (pcm.has(key)) return;
    const existing = pending.get(key);
    if (existing) return existing;
    const job = new Promise<void>((resolve) => {
      const finish = (data: Float32Array<ArrayBuffer>) => {
        pcm.set(key, data);
        jobs.delete(key);
        pending.delete(key);
        resolve();
      };
      if (
        !worker &&
        typeof Worker === 'function' &&
        typeof __GERAK_WORKER_SOURCE__ !== 'undefined'
      ) {
        try {
          const url = URL.createObjectURL(
            new Blob([__GERAK_WORKER_SOURCE__], { type: 'text/javascript' }),
          );
          try {
            worker = new Worker(url);
          } finally {
            URL.revokeObjectURL(url);
          }
          worker.onmessage = ({ data: [id, data] }) => jobs.get(id)?.finish(data);
          worker.onerror = () => {
            worker?.terminate();
            worker = undefined;
            for (const item of jobs.values())
              setTimeout(() => item.finish(renderCue(item.timbre, item.hz)), 0);
          };
        } catch {
          /* Restricted environments can still use local synthesis. */
        }
      }
      if (worker) {
        jobs.set(key, { timbre, hz, finish });
        worker.postMessage([key, timbre, hz]);
      } else setTimeout(() => finish(renderCue(timbre, hz)), 0);
    });
    pending.set(key, job);
    return job;
  }

  function preload(url: string) {
    if (!sampleJobs.has(url) && typeof OfflineAudioContext === 'function') {
      sampleJobs.set(
        url,
        (async () => {
          const response = await fetch(url);
          if (!response.ok) return;
          const decoded = await new OfflineAudioContext(1, 1, sampleRate).decodeAudioData(
            await response.arrayBuffer(),
          );
          if (
            normalize(
              Array.from({ length: decoded.numberOfChannels }, (_, i) => decoded.getChannelData(i)),
            )
          ) {
            samples.set(url, decoded);
          }
        })().catch(() => {}),
      );
    }
    return sampleJobs.get(url);
  }

  function prepare(cues: readonly Cue[]) {
    if (!enabled) return Promise.resolve();
    return Promise.all(
      cues.flatMap(([, timbre, hz, , sample]) => [
        synthesize(timbre, hz),
        ...sampleUrls(sample).map(preload),
      ]),
    );
  }

  function quiet(voice: Voice, at: number) {
    voice.bus.gain.cancelScheduledValues(at);
    voice.bus.gain.setTargetAtTime(0, at, 0.004);
    voice.nodes.forEach((node) => {
      if (node.onended) node.stop(at + 0.017);
    });
  }

  function cancel(owner: object) {
    requests.delete(owner);
    if (!engine) return;
    const now = engine.context.currentTime;
    voices = voices.filter((voice) => {
      if (voice.end <= now) return false;
      if (voice.owner !== owner) return true;
      quiet(voice, now);
      return false;
    });
  }

  function setEnabled(value: boolean) {
    enabled = value;
    if (value) {
      try {
        initialize();
      } catch {
        /* Audio may be unavailable. */
      }
    } else {
      muted++;
      if (engine) {
        const now = engine.context.currentTime;
        voices.forEach((voice) => quiet(voice, now));
      }
      voices = [];
    }
  }

  function initialize() {
    if (!engine && typeof AudioContext === 'function') {
      const context = new AudioContext({ latencyHint: 'interactive' });
      engine = { context, input: mixer(context), buffers: new Map() };
    }
    return engine;
  }

  async function unlock() {
    if (!enabled) return false;
    try {
      const ready = initialize();
      if (!ready) return false;
      if (ready.context.state !== 'running') await ready.context.resume();
      return ready.context.state === 'running';
    } catch {
      return false;
    }
  }

  function schedule(
    { context, input, buffers }: Engine,
    cues: readonly Cue[],
    elapsed: number,
    owner: object,
    volume: number,
    effect?: AudioBuffer,
  ) {
    const now = context.currentTime;
    if (voices.length >= 2) quiet(voices.shift()!, now);
    const bus = context.createGain();
    bus.gain.value = volume;
    bus.connect(input);
    const voice: Voice = { bus, nodes: [], end: now, owner };
    const sequence = effect ? cues.slice(0, 1) : cues;
    let remaining = sequence.length;
    const startingAt = now + (effect ? lead : Math.max(lead, cues[0][0] - elapsed));
    for (const [at, timbre, hz, strength, sample] of sequence) {
      const key = cueKey(timbre, hz);
      let buffer =
        effect ||
        (typeof sample === 'string' ? samples.get(sample) : undefined) ||
        buffers.get(key);
      if (!buffer) {
        const data = pcm.get(key)!;
        buffer = context.createBuffer(1, data.length, sampleRate);
        buffer.copyToChannel(data, 0);
        buffers.set(key, buffer);
      }
      const source = context.createBufferSource();
      const level = context.createGain();
      level.gain.value = effect ? 1 : strength;
      source.buffer = buffer;
      source.connect(level).connect(bus);
      source.onended = () => {
        source.onended = null;
        source.disconnect();
        level.disconnect();
        if (--remaining === 0) bus.disconnect();
      };
      const start = startingAt + at - cues[0][0];
      source.start(start);
      voice.nodes.push(source);
      voice.end = Math.max(voice.end, start + buffer.duration);
    }
    voices.push(voice);
  }

  async function request(
    cues: readonly Cue[],
    owner: object,
    elapsed: number,
    gesture: boolean,
    volume: number,
  ) {
    const started = performance.now();
    cancel(owner);
    const id = ++serial,
      version = muted;
    requests.set(owner, id);
    const ready = cues.map(([, timbre, hz, , sample]) => {
      sampleUrls(sample).forEach(preload);
      return synthesize(timbre, hz);
    });
    if (engine?.context.state !== 'running' && (!gesture || !(await unlock()))) return;
    const first = cues[0][4];
    const takes = typeof first === 'object' ? sampleUrls(first) : [];
    if (!takes.some((url) => samples.has(url)) && ready.some(Boolean)) await Promise.all(ready);
    if (
      !enabled ||
      version !== muted ||
      requests.get(owner) !== id ||
      engine?.context.state !== 'running'
    )
      return;
    const available = takes.filter((url) => samples.has(url));
    const selected =
      available.length > 1 ? available[Math.floor(Math.random() * available.length)] : available[0];
    schedule(
      engine,
      cues,
      elapsed + (performance.now() - started) / 1000,
      owner,
      volume,
      selected ? samples.get(selected) : undefined,
    );
  }

  function play(cues: readonly Cue[], elapsed = 0, owner = {}, volume = 1) {
    if (!enabled || !cues.length || engine?.context.state !== 'running') return false;
    void request(cues, owner, elapsed, false, volume);
    return true;
  }

  function playOnGesture(cues: readonly Cue[], owner = defaultOwner, volume = 1) {
    if (enabled && cues.length) return request(cues, owner, 0, true, volume);
  }

  return { setEnabled, prepare, unlock, play, playOnGesture, cancel };
}

export const gerakAudio = createAudio();
