import { useState } from 'react';
import type { IconName } from 'gerak-ui';
import { gerakBlue, gerakBlueColors, type Colors, type Theme } from '@/data/signature';

export const palettes = [
  { name: 'Gerak blue', swatch: gerakBlue, ...gerakBlueColors },
  {
    name: 'Lagoon',
    swatch: '#168b78',
    light: ['#16453e', '#25bd9b'],
    dark: ['#b4efdb', '#4bc4a4'],
  },
  { name: 'Lilac', swatch: '#9870e4', light: ['#372350', '#a77ae5'], dark: ['#eee0ff', '#a489ec'] },
  {
    name: 'Persimmon',
    swatch: '#eb8058',
    light: ['#612c29', '#ff805c'],
    dark: ['#ffdcd0', '#ff9475'],
  },
  {
    name: 'Monochrome',
    swatch: '#7d8187',
    light: ['#292a2d', '#292a2d'],
    dark: ['#e9e9eb', '#e9e9eb'],
  },
] as const;
export type ColorSettings = {
  theme: Theme;
  preset: number | 'custom';
  colorsFor: (name: IconName) => Colors;
  setPreset: (index: number) => void;
  setColors: (colors: Colors) => void;
};

export function useIconColors(theme: Theme): ColorSettings {
  const [preset, setPreset] = useState(0);
  const [custom, setCustom] = useState<Colors>();
  return {
    theme,
    preset: custom ? 'custom' : preset,
    colorsFor: () => custom ?? palettes[preset][theme],
    setPreset: (index) => {
      setPreset(index);
      setCustom(undefined);
    },
    setColors: setCustom,
  };
}
