import type { Timbre } from './icon';

export const sampleRate = 44_100;
const tau = Math.PI * 2;
const cuePeak = 0.72;

export function normalize(channels: Float32Array[]) {
  let peak = 0;
  for (const data of channels) for (const sample of data) peak = Math.max(peak, Math.abs(sample));
  if (!Number.isFinite(peak) || peak === 0) return false;
  for (const data of channels) {
    const gain = cuePeak / peak;
    for (let i = 0; i < data.length; i++) data[i] *= gain;
  }
  return true;
}

function noiseGenerator(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2147483648 - 1;
  };
}

function resonator() {
  let low = 0,
    band = 0;
  return (sample: number, hz: number, damping: number) => {
    const step = 2 * Math.sin((Math.PI * hz) / sampleRate);
    low += step * band;
    const high = sample - low - damping * band;
    band += step * high;
    return band;
  };
}

type Mode = readonly [ratio: number, gain: number, decaySeconds: number];
const brass: readonly Mode[] = [
  [1, 0.26, 0.35],
  [1.003, 0.19, 0.31],
  [2, 0.11, 0.18],
  [2.42, 0.12, 0.12],
  [3.01, 0.08, 0.077],
  [4.18, 0.05, 0.045],
];
const crystal: readonly Mode[] = [
  [1, 0.35, 0.16],
  [2, 0.15, 0.09],
  [2.76, 0.105, 0.055],
  [4, 0.063, 0.032],
];

function modes(t: number, hz: number, bank: readonly Mode[]) {
  let value = 0;
  for (const [ratio, gain, decay] of bank)
    value += gain * Math.exp(-t / decay) * Math.sin(tau * hz * ratio * t);
  return value;
}

function contact(t: number, softness = 0.001) {
  return Math.min(1, t / softness);
}

const length: Record<Timbre, number> = {
  brass: 0.73,
  crystal: 0.5,
  paper: 0.085,
  air: 0.18,
  chime: 0.39,
  lift: 0.185,
  wood: 0.095,
  switch: 0.067,
};

export function renderCue(timbre: Timbre, fundamental: number): Float32Array<ArrayBuffer> {
  const duration = length[timbre];
  const pcm = new Float32Array(Math.round(duration * sampleRate));
  const noise = noiseGenerator(70209 + Math.round(fundamental) * 39);
  const high = resonator(),
    mid = resonator();
  let pink = 0,
    previous = 0;
  for (let i = 0; i < pcm.length; i++) {
    const t = i / sampleRate;
    const n = noise();
    const transient = (n - previous) * 0.5;
    previous = n;
    let sample: number;
    switch (timbre) {
      case 'crystal':
      case 'chime': {
        const bright = timbre === 'crystal';
        const arpeggio = t - 0.046;
        const shimmer = 0.94 + 0.06 * Math.sin(tau * 7.4 * t);
        sample = modes(t, fundamental, crystal) * (bright ? 1 : 0.58) * shimmer;
        if (bright && arpeggio >= 0) {
          sample +=
            0.62 * modes(arpeggio, (fundamental * 2093) / 1568, crystal) * contact(arpeggio);
        }
        sample += 0.34 * transient * Math.exp(-t / 0.0013);
        break;
      }
      case 'brass':
        sample = modes(t, fundamental, brass) + 0.53 * high(n, 3950, 0.5) * Math.exp(-t / 0.0028);
        break;
      case 'paper': {
        const soft = fundamental < 220;
        sample =
          (0.43 * mid(n, soft ? 1470 : 1800, 0.85) + 0.35 * high(n, soft ? 3150 : 4200, 0.67)) *
            Math.exp(-t / (soft ? 0.007 : 0.011)) +
          0.35 * Math.sin(tau * fundamental * t) * Math.exp(-t / 0.012);
        break;
      }
      case 'air': {
        const phase = t / duration;
        const hz =
          phase < 0.41 ? 500 + 2300 * (phase / 0.41) : 2800 - 1900 * ((phase - 0.41) / 0.59);
        pink += 0.095 * (n - pink);
        const shape = Math.sin(Math.PI * phase);
        sample =
          (high(n * 0.57 + pink * 0.78, hz, 0.86) + 0.22 * mid(n, 630, 1.1)) * shape ** 1.55 * 1.27;
        break;
      }
      case 'lift': {
        const phase = t / duration;
        const rise = phase * phase;
        const sweep = fundamental * (t + (1.3 * t * t) / duration);
        sample =
          (0.26 * mid(n, 680 + 1740 * rise, 0.73) +
            0.11 * Math.sin(tau * sweep) +
            0.034 * Math.sin(tau * sweep * 1.51)) *
          Math.sin(Math.PI * phase) ** 1.8;
        break;
      }
      case 'wood':
        sample =
          0.53 * Math.exp(-t / 0.013) * Math.sin(tau * fundamental * t) +
          0.32 * Math.exp(-t / 0.0038) * high(n, 2200, 0.78) +
          0.17 * Math.exp(-t / 0.007) * Math.sin(tau * fundamental * 2.76 * t);
        break;
      case 'switch': {
        const snap = high(n, fundamental > 360 ? 3850 : 2650, 0.71);
        const bottom = t - 0.012;
        sample = 0.63 * snap * Math.exp(-t / 0.0017);
        if (bottom >= 0)
          sample +=
            (0.35 * Math.sin(tau * fundamental * bottom) * Math.exp(-bottom / 0.008) +
              0.33 * mid(n, 1170, 0.83) * Math.exp(-bottom / 0.0028)) *
            contact(bottom);
        break;
      }
    }
    const fade = Math.min(1, (duration - t) / 0.055);
    pcm[i] = sample * contact(t, 0.00036) * fade;
  }
  normalize([pcm]);
  return pcm;
}
