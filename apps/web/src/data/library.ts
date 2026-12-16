import { getIcon, iconNames, staticSvg, type IconName, type IconStyle } from 'gerak-ui';
import { keywords } from '@/data/keywords';

export const formats = ['React', 'Vue', 'Svelte', 'Vanilla', 'shadcn', 'SVG'] as const;
export type Format = (typeof formats)[number];
export const registry = (name: IconName) => 'npx shadcn add https://gerak.dev/r/' + name + '.json';

export const iconCategories = {
  bell: 'Communication',
  send: 'Communication',
  bookmark: 'Files & saving',
  upload: 'Files & saving',
  copy: 'Files & saving',
  check: 'Interface',
  toggle: 'Interface',
  volume: 'Interface',
  heart: 'Interface',
  trash: 'Files & saving',
  lock: 'Interface',
  search: 'Interface',
  star: 'Interface',
  mail: 'Communication',
  gear: 'Interface',
  gift: 'Interface',
  refresh: 'Files & saving',
  home: 'Interface',
  sun: 'Interface',
  moon: 'Interface',
  info: 'Interface',
  warning: 'Interface',
  error: 'Interface',
  help: 'Interface',
  calendar: 'Interface',
  user: 'Interface',
  download: 'Interface',
  folder: 'Interface',
  edit: 'Interface',
  filter: 'Interface',
  menu: 'Interface',
  chat: 'Communication',
  plus: 'Interface',
  close: 'Interface',
  'play-pause': 'Media & Audio',
  record: 'Media & Audio',
  'skip-next': 'Media & Audio',
  phone: 'Communication',
  megaphone: 'Communication',
  minus: 'Interface',
  'more-horizontal': 'Interface',
  'clock-tick': 'Interface',
  video: 'Media & Audio',
  zap: 'Interface',
  link: 'Communication',
  share: 'Communication',
  file: 'Files & saving',
  'thumbs-up': 'Interface',
  pin: 'Interface',
  flag: 'Interface',
  'external-link': 'Interface',
  list: 'Interface',
  'arrow-right': 'Interface',
  'arrow-left': 'Interface',
  'arrow-up': 'Interface',
  'arrow-down': 'Interface',
  'more-vertical': 'Interface',
  'log-in': 'Interface',
  'log-out': 'Interface',
  undo: 'Interface',
  redo: 'Interface',
  'zoom-in': 'Interface',
  'zoom-out': 'Interface',
  grip: 'Interface',
  loader: 'Interface',
  'chevron-down': 'Interface',
  sort: 'Interface',
  'layout-grid': 'Interface',
  sidebar: 'Interface',
  'chevron-up': 'Interface',
  'chevron-left': 'Interface',
  'chevron-right': 'Interface',
  brackets: 'Interface',
  diamond: 'Interface',
  briefcase: 'Interface',
  infinity: 'Interface',
  'compass-rose': 'Interface',
  'sliders-bars': 'Interface',
  maximize: 'Interface',
  minimize: 'Interface',
  power: 'Interface',
  'message-plus': 'Communication',
  'bell-off': 'Communication',
  'folder-check': 'Files & saving',
  printer: 'Files & saving',
  music: 'Media & Audio',
  'sliders-v': 'Interface',
  'layout-rows': 'Interface',
  'layout-cols': 'Interface',
  'corner-up': 'Interface',
  'rotate-cw': 'Interface',
  'rotate-ccw': 'Interface',
  'phone-off': 'Communication',
  'mail-check': 'Communication',
  'at-sign': 'Communication',
  'file-minus': 'Files & saving',
  'folder-minus': 'Files & saving',
  'hard-disk': 'Files & saving',
  'play-circle': 'Media & Audio',
  'check-circle': 'Interface',
  'x-circle': 'Interface',
  'plus-circle': 'Interface',
  'minus-circle': 'Interface',
  'alert-circle': 'Interface',
  'help-circle': 'Interface',
  'info-circle': 'Interface',
  'chevron-up-down': 'Interface',
  'chevrons-right': 'Interface',
  'chevrons-left': 'Interface',
  'arrow-up-right': 'Interface',
  'arrow-down-left': 'Interface',
  'eye-open': 'Interface',
  'sliders-h': 'Interface',
  'grid-2x2': 'Interface',
  'chat-dots': 'Communication',
  'envelope-open': 'Communication',
  'phone-in': 'Communication',
  'phone-out': 'Communication',
  'share-2': 'Communication',
  'send-2': 'Communication',
  'file-copy': 'Files & saving',
  'file-up': 'Files & saving',
  'file-down': 'Files & saving',
  'folder-up': 'Files & saving',
  'folder-down': 'Files & saving',
  'pause-circle': 'Media & Audio',
  'stop-circle': 'Media & Audio',
  'skip-prev': 'Media & Audio',
  'volume-2': 'Media & Audio',
  'eye-closed': 'Interface',
  'lock-unlocked': 'Interface',
  'bell-dot': 'Communication',
  'bookmark-plus': 'Interface',
  'calendar-plus': 'Interface',
  'check-double': 'Communication',
  'clock-alarm': 'Interface',
  'cloud-off': 'Files & saving',
  'compass-2': 'Interface',
  'copy-check': 'Interface',
  'download-cloud': 'Files & saving',
  'folder-heart': 'Files & saving',
  'heart-crack': 'Interface',
  'layers-2': 'Interface',
  'link-2': 'Interface',
  'map-pin-2': 'Interface',
  'message-square': 'Communication',
  'moon-star': 'Interface',
  'panel-bottom': 'Interface',
  'shield-plus': 'Interface',
  'sparkles-2': 'Interface',
} as const satisfies Record<IconName, string>;

export const categories = ['All', ...new Set(Object.values(iconCategories))] as const;
export const categoryTotals = new Map(
  categories.map((category) => [
    category,
    iconNames.filter((name) => category === 'All' || iconCategories[name] === category).length,
  ]),
);

export function searchIcons(query: string) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return iconNames.filter((name) => {
    const icon = getIcon(name);
    const text = [name, icon.label, icon.description, ...icon.states, ...keywords[name]]
      .join(' ')
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export function nextPose(name: IconName, state?: string) {
  if (name === 'toggle' || name === 'volume') return state === 'on' ? 'off' : 'on';
  if (name === 'bookmark') return state === 'saved' ? 'unsaved' : 'saved';
  if (name === 'heart') return state === 'liked' ? 'unliked' : 'liked';
  if (name === 'play-pause') return state === 'playing' ? 'paused' : 'playing';
  if (name === 'record') return state === 'recording' ? 'idle' : 'recording';
  if (name === 'clock-tick') return state === 'ticking' ? 'idle' : 'ticking';
  if (
    name === 'chevron-down' ||
    name === 'chevron-up' ||
    name === 'chevron-left' ||
    name === 'chevron-right'
  )
    return state === 'open' ? 'closed' : 'open';
  if (name === 'sort') return state === 'desc' ? 'asc' : 'desc';
  if (name === 'sidebar') return state === 'closed' ? 'open' : 'closed';
  return getIcon(name).preview;
}

export function example(
  format: Format,
  options: {
    name: IconName;
    state: string;
    variant: IconStyle;
    size: number;
    primaryColor: string;
    accentColor?: string;
    surfaceColor?: string;
  },
) {
  const { name, state, size, variant, primaryColor, accentColor } = options;
  const component = name
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('');
  if (format === 'React')
    return [
      `import { ${component} } from "gerak-ui/react";`,
      '',
      `export function ${component}Example() {`,
      '  return (',
      `    <${component}`,
      `      state=${JSON.stringify(state)}`,
      `      size={${size}}`,
      `      primaryColor=${JSON.stringify(primaryColor)}`,
      ...(accentColor ? [`      accentColor=${JSON.stringify(accentColor)}`] : []),
      ...(variant !== 'duotone' ? [`      variant=${JSON.stringify(variant)}`] : []),
      '    />',
      '  );',
      '}',
    ].join('\n');
  if (format === 'SVG') {
    let depth = 0;
    return (staticSvg(options).match(/<[^>]+>|[^<]+/g) ?? [])
      .map((part) => {
        if (part.startsWith('</')) depth--;
        const line = '  '.repeat(Math.max(0, depth)) + part;
        if (part.startsWith('<') && !part.startsWith('</') && !part.endsWith('/>')) depth++;
        return line;
      })
      .join('\n');
  }
  if (format === 'shadcn') return `npx shadcn add \\\n  https://gerak.dev/r/${name}.json`;
  if (format === 'Vue')
    return [
      '<script setup>',
      `  import { ${component} } from "gerak-ui/vue";`,
      '</script>',
      '',
      '<template>',
      `  <${component}`,
      `    :size="${size}"`,
      `    state="${state}"`,
      `    variant="${variant}"`,
      `    primary-color="${primaryColor}"`,
      ...(accentColor ? [`    accent-color="${accentColor}"`] : []),
      '  />',
      '</template>',
    ].join('\n');
  if (format === 'Svelte')
    return [
      '<script>',
      `  import { ${component} } from "gerak-ui/svelte";`,
      '</script>',
      '',
      `<${component}`,
      `  size={${size}}`,
      `  state="${state}"`,
      `  variant="${variant}"`,
      `  primaryColor="${primaryColor}"`,
      ...(accentColor ? [`  accentColor="${accentColor}"`] : []),
      '/>',
    ].join('\n');
  return [
    '<gerak-icon',
    `  name="${name}"`,
    `  size="${size}"`,
    `  state="${state}"`,
    `  variant="${variant}"`,
    '  style="',
    `    --gerak-primary: ${primaryColor};`,
    ...(accentColor ? [`    --gerak-accent: ${accentColor};`] : []),
    '  "',
    '></gerak-icon>',
    '',
    '<script type="module">',
    '  import {',
    '    defineGerakElement,',
    '  } from "gerak-ui/element";',
    '  defineGerakElement();',
    '</script>',
  ].join('\n');
}
