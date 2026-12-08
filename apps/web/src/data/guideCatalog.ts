export const guides = {
  install: {
    title: 'Quick Start',
    summary: 'Install Gerak and ring your first bell.',
    icon: 'bell',
    keywords: ['install', 'setup', 'first icon', 'examples', 'bun', 'npm', 'pnpm'],
  },
  sound: {
    title: 'Sound & Motion',
    summary: 'Set the volume and choose when an icon moves.',
    icon: 'check',
    keywords: ['sound', 'volume', 'audio', 'triggers', 'manual', 'reduced motion'],
  },
  styles: {
    title: 'Colors & Styles',
    summary: 'Try three styles and give each icon your colors.',
    icon: 'bookmark',
    keywords: ['colors', 'theme', 'primary', 'accent', 'variant', 'duotone', 'outline', 'solid'],
  },
  shadcn: {
    title: 'Shadcn Registry',
    summary: 'Bring an editable React icon into your project.',
    icon: 'send',
    keywords: ['copy', 'source', 'cli', 'component'],
  },
  custom: {
    title: 'Custom Icons',
    summary: 'Draw the layers, set them in motion, add a sound.',
    icon: 'upload',
    keywords: ['custom', 'draw', 'svg', 'rig', 'layers', 'tracks', 'mp3'],
  },
  api: {
    title: 'Icon API',
    summary: 'Shared props, defaults, and playback methods.',
    icon: 'gear',
    keywords: ['api', 'props', 'reference', 'size', 'state', 'trigger', 'play', 'stop'],
  },
} as const;

export type Guide = keyof typeof guides;
export const guideEntries = Object.entries(guides) as [Guide, (typeof guides)[Guide]][];
