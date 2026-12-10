<p align="center">
  <a href="https://gerak.dev">
    <img src="apps/web/public/social-card.png" alt="Gerak — Icons in motion." width="100%" />
  </a>
</p>

<h3 align="center">Icons in motion.</h3>

<p align="center">
  Animated SVG icons with optional tactile sound for React, Vue, Svelte, and the web.
  <br />
  <br />
  <a href="https://gerak.dev"><strong>Website</strong></a> ·
  <a href="https://gerak.dev/library/"><strong>Icon Library</strong></a> ·
  <a href="https://gerak.dev/docs/"><strong>Docs</strong></a> ·
  <a href="https://www.npmjs.com/package/gerak-ui"><strong>npm</strong></a> ·
  <a href="https://gerak.dev/llms.txt"><strong>llms.txt</strong></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/gerak-ui"><img src="https://img.shields.io/npm/v/gerak-ui.svg?color=00b2ff" alt="npm version" /></a>
  <a href="https://github.com/gerak-ui/gerak/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-18181b.svg" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/icons-72%20free-18181b.svg" alt="72 Free Icons" />
  <img src="https://img.shields.io/badge/dependencies-0-18181b.svg" alt="Zero Dependencies" />
</p>

---

## Highlights

- **72 original 24×24 icons** — crafted in `duotone`, `outline`, and `solid` styles.
- **Cushioned WAAPI motion** — spring-like physics, SSR-safe, and respects `prefers-reduced-motion`.
- **Optional tactile sound** — silent by default; opt in with bundled recordings or automatic Web Audio fallback.
- **Works everywhere** — React, Vue 3, Svelte, Web Components, and [shadcn](https://gerak.dev/docs/#shadcn) copy-paste.

## Install

```sh
bun add gerak-ui
# or
npm install gerak-ui
```

Or copy a single icon via the shadcn registry:

```sh
npx shadcn add https://gerak.dev/r/bell.json
```

## Quick Start

### React / Next.js

```tsx
'use client';

import { Bell, Check, GerakProvider } from 'gerak-ui/react';
import { registerAllSounds } from 'gerak-ui/sounds';

registerAllSounds();

export function Notifications({ sound = true }: { sound?: boolean }) {
  return (
    <GerakProvider sound={sound} volume={0.45} variant="duotone">
      <button aria-label="Notifications">
        <Bell size={24} />
      </button>
      <Check sound={false} variant="outline" label="Confirmed" />
    </GerakProvider>
  );
}
```

<details>
<summary><strong>Vue 3</strong></summary>

```vue
<script setup>
import { ref } from 'vue';
import { Bell, GerakProvider } from 'gerak-ui/vue';
import { registerAllSounds } from 'gerak-ui/sounds';

const sound = ref(true);
registerAllSounds();
</script>

<template>
  <GerakProvider :sound="sound" :volume="0.45">
    <Bell :size="24" />
  </GerakProvider>
</template>
```

</details>

<details>
<summary><strong>Svelte / SvelteKit</strong></summary>

```svelte
<script>
  import { Send, GerakProvider } from 'gerak-ui/svelte';
  let status = 'idle';
</script>

<GerakProvider sound={false} volume={0.45}>
  <Send state={status} />
</GerakProvider>
```

</details>

<details>
<summary><strong>Vanilla / HTML / Astro</strong></summary>

```html
<gerak-icon name="bell" size="24"></gerak-icon>
<script type="module">
  import { defineGerakElement, gerak } from 'gerak-ui/element';
  import { registerAllSounds } from 'gerak-ui/sounds';

  defineGerakElement();
  registerAllSounds();
  gerak.set({ sound: true, volume: 0.45 });
</script>
```

</details>

## Props

| Prop                           | Default          | Description                                                            |
| ------------------------------ | ---------------- | ---------------------------------------------------------------------- |
| `variant`                      | `duotone`        | `duotone`, `outline`, or `solid`                                       |
| `size`                         | `24`             | Icon size in pixels (`24×24` viewBox)                                  |
| `state`                        | icon-specific    | Controlled pose (e.g. `open`/`closed`, `liked`/`unliked`)              |
| `trigger`                      | `click`          | `click`, `hover` (silent), `manual`, or `state`                        |
| `sound` / `volume`             | `false` / `0.45` | Opt-in audio and volume (`0`–`1`)                                      |
| `primaryColor` / `accentColor` | `#00B2FF`        | Color overrides (also supports `--gerak-primary` and `--gerak-accent`) |

Full API and guides at **[gerak.dev/docs](https://gerak.dev/docs/)**.

## Contributing

Contributions and new Free icons are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/architecture.md](docs/architecture.md) to get started.

```sh
npm ci
npm run dev
```

Before opening a PR, run `npm run build`, `npm run typecheck`, and `npm test`.

## License

[MIT](LICENSE) © [R. Dendi Anugerah Candra Diningrat](https://github.com/dendianugerah)
