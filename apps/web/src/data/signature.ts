import type { IconName } from 'gerak';

export type Theme = 'light' | 'dark';
export type Colors = readonly [string, string?];
export const gerakBlue = '#00B2FF';
export const gerakBlueColors = {
  light: [gerakBlue, '#66D1FF'],
  dark: [gerakBlue, '#55CBFF'],
} as const satisfies Record<Theme, Colors>;

export const signatures = {
  bell: { light: ['#945008', '#f7a727'], dark: ['#ffd484', '#dc8f21'] },
  bookmark: { light: ['#4547ba', '#868cff'], dark: ['#bdc0ff', '#777df0'] },
  send: gerakBlueColors,
  upload: {
    light: ['#095475', gerakBlueColors.light[1]],
    dark: ['#baeaff', gerakBlueColors.dark[1]],
  },
  check: { light: ['#276849', '#69d391'], dark: ['#a3efd0', '#51be82'] },
  toggle: { light: ['#6c399f', '#c28cf4'], dark: ['#e3b9ff', '#af74e7'] },
  volume: gerakBlueColors,
  heart: gerakBlueColors,
  copy: gerakBlueColors,
  trash: gerakBlueColors,
  lock: gerakBlueColors,
  search: gerakBlueColors,
  star: gerakBlueColors,
  mail: gerakBlueColors,
  gear: gerakBlueColors,
  gift: gerakBlueColors,
  refresh: gerakBlueColors,
  home: gerakBlueColors,
  sun: {
    light: ['#b06a00', '#ffc247'],
    dark: ['#ffd98a', '#f0a52b'],
  },
  moon: { light: ['#474a86', '#8c93e0'], dark: ['#c3c7ff', '#7f87e0'] },
  info: gerakBlueColors,
  warning: {
    light: ['#8a5a00', '#f0b429'],
    dark: ['#ffd27a', '#e0a020'],
  },
  help: gerakBlueColors,
  calendar: gerakBlueColors,
  user: gerakBlueColors,
  download: gerakBlueColors,
  folder: gerakBlueColors,
  edit: gerakBlueColors,
  filter: gerakBlueColors,
  menu: gerakBlueColors,
  chat: gerakBlueColors,
  plus: gerakBlueColors,
  close: gerakBlueColors,
  'play-pause': gerakBlueColors,
  record: gerakBlueColors,
  'skip-next': gerakBlueColors,
  phone: gerakBlueColors,
  megaphone: gerakBlueColors,
  'minus': gerakBlueColors,
  'more-horizontal': gerakBlueColors,
  'clock-tick': gerakBlueColors,
  video: gerakBlueColors,
  zap: gerakBlueColors,
  link: gerakBlueColors,
  share: gerakBlueColors,
  file: gerakBlueColors,
  'thumbs-up': gerakBlueColors,
  pin: gerakBlueColors,
} as const satisfies Record<IconName, Record<Theme, Colors>>;
