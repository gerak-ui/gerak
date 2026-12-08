import { renderCue } from './synth';
import type { Timbre } from './icon';

self.onmessage = ({ data: [key, timbre, frequency] }: MessageEvent<[string, Timbre, number]>) => {
  const pcm = renderCue(timbre, frequency);
  self.postMessage([key, pcm], { transfer: [pcm.buffer] });
};
