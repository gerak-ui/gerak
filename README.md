# gerak

Original animated icons for playful consumer products: warm silhouettes, cushioned motion, and soft sounds that earn their place.

## Install

```sh
bun add gerak
# or
npm install gerak
```

These commands are for the npm release. This repository does not publish from a build; while evaluating a checkout, use `npm run dev` or `npm pack -w gerak`.

### React / Next.js

```tsx
'use client';

import { Bell, Check, GerakProvider } from 'gerak/react';
import { registerAllSounds } from 'gerak/sounds';

registerAllSounds();

export function Notifications({ soundEnabled }: { soundEnabled: boolean }) {
  return (
    <GerakProvider sound={soundEnabled} volume={0.45} variant="duotone">
      <button aria-label="Ring bell">
        <Bell size={24} className="[--gerak-primary:#18181b] [--gerak-accent:#818cf8]" />
      </button>
      <Check sound={false} variant="outline" label="Confirmed" />
    </GerakProvider>
  );
}
```

Use `Check` by default; `CheckIcon` is the same export if a name collides. The provider is reactive and scopes settings without a global React configuration call. A prop wins over the nearest provider; nested providers inherit unspecified settings. Keep the accessible label on an actual button for keyboard interaction. To trigger from the entire button, set `trigger="manual"` and call the bound handle’s `play()` in its `onClick`.

### Vue 3

```vue
<script setup>
import { ref } from 'vue';
import { Bell, GerakProvider } from 'gerak/vue';
import { registerAllSounds } from 'gerak/sounds';
const sound = ref(true);
registerAllSounds();
</script>

<template>
  <GerakProvider :sound="sound" :volume="0.45"><Bell :size="28" /></GerakProvider>
</template>
```

### Svelte / SvelteKit

```svelte
<script>
  import { Send, GerakProvider } from 'gerak/svelte';
  let sound = false;
  let status = 'idle';
</script>

<GerakProvider {sound} volume={0.45}>
  <Send state={status} />
</GerakProvider>
```

Use a Svelte-aware bundler for components (the `svelte` export condition); use `gerak/svelte/action` for the `gerakIcon` action or when invoking the compiled adapter directly.

### Vanilla, Astro, or HTMX

```html
<gerak-icon name="bell" size="32" style="--gerak-accent: #818cf8"></gerak-icon>
<gerak-icon name="check" sound="false"></gerak-icon>
<script type="module">
  import { defineGerakElement, gerak } from 'gerak/element';
  import { registerAllSounds } from 'gerak/sounds';
  defineGerakElement();
  registerAllSounds();
  gerak.set({ sound: true, volume: 0.45 });
</script>
```

Use a bundler or an import map for these bare imports. The element inherits `gerak.set()` live; explicit attributes win. Supported attributes: `name`, `variant`, `size`, `sound`, `volume`, `state`, `trigger`, `label`, `sound-base-url`. Vanilla apps can also import `mountIcon(host, manifest, options)` from `gerak` and a manifest from `gerak/icons/bell`; keep its returned handle and call `destroy()` on cleanup.

### shadcn copy-paste

```sh
npx shadcn add https://<your-playground-host>/r/bell.json
# or bunx shadcn add https://<your-playground-host>/r/bell.json
```

The web playground’s **shadcn add** button copies the exact command for its current origin and selected icon. The registry installs owned source and its small shared runtime in `components/icons/`; it doesn't need an installed `gerak`. The copy-paste version uses procedural fallback audio unless you supply samples.

## Behavior

| Setting   | Default   | Behavior                                                                                                                                                        |
| --------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant` | `duotone` | Also `outline` and `solid`.                                                                                                                                     |
| `size`    | `24`      | Number of pixels; every icon uses a 24×24 viewBox.                                                                                                              |
| `trigger` | `click`   | Click-only by default. Explicit `hover` is silent. `manual` uses `play()`; `state` skips automatic click. Semantic state changes animate except in manual mode. |
| `sound`   | `false`   | Opt-in in the SDK; the playground starts on.                                                                                                                    |
| `volume`  | `0.45`    | Clamped to 0–1. Live settings apply to the next cue and mute cancels active cues.                                                                               |
| `label`   | none      | Decorative by default; a label exposes it as an image.                                                                                                          |

Colors default to Gerak blue (`#00B2FF`) and a tint of the primary color. Override them with `--gerak-primary` and `--gerak-accent` on an ancestor or with a class such as Tailwind’s `[--gerak-accent:#818cf8]`, or use the `primaryColor` and `accentColor` props. Focus belongs to the containing control, not the SVG.

`play("success")` and `stop()` are available through React and Vue refs, Svelte `bind:this`, the element, or the imperative handle. Keep state props/attributes as the source of truth for persistent states in framework components. Reduced motion skips WAAPI; semantic poses still render. React, Vue, and Svelte components render their static SVG on the server.

Sound is unlocked by a user gesture. For a delayed confirmation, call `unlockAudio()` during the button gesture, then play the cue on completion. Import `registerAllSounds()` for all local embedded samples, or use `registerSound("check", clip)` with the default export of `gerak/sounds/check`. Alternatively, set `soundBaseUrl="/sounds"` and serve the named MP3s there. With no registered samples or base URL, Gerak makes no MP3 requests and uses the synth only. Failed or pending decoding also falls back to synth.

## Add your own icon

Draw a 24×24 SVG, name the moving parts with `data-rig-layer`, and animate those layers on click. To add sound, bring any clip you have permission to share and save the MP3 in `apps/web/public/sounds/`. Link it from the manifest, then run `npm run build:sounds` and `npm run build:registry`. Follow the [full authoring guide](CONTRIBUTING.md#add-a-free-icon).

Development: `npm ci`, then `npm run dev`. Before opening a change, run `npm run typecheck`, `npm test`, and `npm run build`. See [the architecture](docs/architecture.md) for runtime details.

[MIT](LICENSE). Use audio you have permission to distribute.
