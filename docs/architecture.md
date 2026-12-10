# gerak — Production & Open-Source Architecture Specification

**Design direction:** Gerak is for playful consumer products. Each silhouette, spring, and quiet sound should feel warm, cushioned, and joyful.

See the root README for shipped commands and current API examples.

> **gerak** is a zero-dependency, framework-agnostic animated icon library with hand-crafted 24×24 SVG rigs, dual-color semantic theming, native Web Animations API (WAAPI) spring choreography, and matched tactile sound effects. MIT-licensed for both runtime code and original icon/audio assets.

---

## 1. Repository & Package Structure

Use a **single publishable npm package (`gerak-ui`) with clean subpath exports** inside a Bun/pnpm workspace monorepo. One `bun add gerak-ui` or `npm install gerak-ui` gives every framework user the exact same core, with zero runtime dependencies and full tree-shaking.

```text
gerak/
├── package.json                 # Workspace root (bun / pnpm workspaces)
├── LICENSE                      # MIT (covers runtime, SVG icons, and audio assets)
├── README.md                    # Quickstart, API overview, links
├── CONTRIBUTING.md              # Icon authoring rules & SFX pipeline
├── packages/
│   └── gerak/                   # Published to npm as "gerak-ui"
│       ├── package.json         # exports map, "sideEffects": false, peerDeps optional
│       ├── tsup.config.ts       # ESM + CJS + .d.ts per entrypoint
│       └── src/
│           ├── index.ts         # Core types, manifests, gerak.set(), mountIcon()
│           ├── core/
│           │   ├── manifest.ts  # IconManifest, RigLayer, Cue types
│           │   ├── store.ts     # Tiny reactive config store powering GerakProvider & gerak.set()
│           │   ├── motion.ts    # Pre-baked spring keyframes + WAAPI runner
│           │   ├── audio.ts     # Opt-in Web Audio player, volume, soft EQ, fallback
│           │   └── synth.ts     # Lightweight PCM fallback when offline/unloaded
│           ├── icons/
│           │   ├── index.ts     # Re-exports all icon manifests
│           │   ├── bell.ts      # Individual tree-shakeable icon manifest
│           │   ├── bookmark.ts
│           │   ├── send.ts
│           │   ├── upload.ts
│           │   ├── check.ts
│           │   └── toggle.ts
│           ├── sounds/          # Opt-in embedded micro-MP3 data modules (~6–11 kB each)
│           │   ├── index.ts     # registerAllSounds() helper
│           │   ├── bell.ts
│           │   └── ...
│           ├── element/
│           │   └── index.ts     # <gerak-icon> Custom Element + gerak.set()
│           ├── react/
│           │   └── index.ts     # <GerakProvider>, Bell/Check/Send/... + *Icon aliases
│           ├── vue/
│           │   └── index.ts     # <GerakProvider>, Bell/Check/Send/... + *Icon aliases (Vue 3)
│           └── svelte/
│               └── index.ts     # <GerakProvider>, Bell/Check/Send/... + *Icon aliases (Svelte)
├── apps/
│   └── web/                     # Interactive playground, docs site, shadcn /r/*.json registry
│       ├── public/sounds/       # Source MP3s served on the playground
│       └── src/
└── scripts/
    ├── build-sounds.ts          # Embeds finished MP3s
    └── build-registry.ts        # Generates shadcn-compatible /r/<icon>.json files
```

### Package `exports` map (`packages/gerak/package.json`)

```json
{
  "name": "gerak-ui",
  "version": "0.1.0",
  "license": "MIT",
  "type": "module",
  "sideEffects": false,
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js",
      "require": "./dist/index.cjs"
    },
    "./react": {
      "types": "./dist/react/index.d.ts",
      "import": "./dist/react/index.js",
      "require": "./dist/react/index.cjs"
    },
    "./vue": {
      "types": "./dist/vue/index.d.ts",
      "import": "./dist/vue/index.js",
      "require": "./dist/vue/index.cjs"
    },
    "./svelte": { "types": "./dist/svelte/index.d.ts", "import": "./dist/svelte/index.js" },
    "./element": { "types": "./dist/element/index.d.ts", "import": "./dist/element/index.js" },
    "./icons/*": { "types": "./dist/icons/*.d.ts", "import": "./dist/icons/*.js" },
    "./sounds": { "types": "./dist/sounds/index.d.ts", "import": "./dist/sounds/index.js" },
    "./sounds/*": { "types": "./dist/sounds/*.d.ts", "import": "./dist/sounds/*.js" }
  },
  "peerDependencies": {
    "react": ">=18",
    "vue": ">=3.3",
    "svelte": ">=4"
  },
  "peerDependenciesMeta": {
    "react": { "optional": true },
    "vue": { "optional": true },
    "svelte": { "optional": true }
  }
}
```

---

## 2. What Happens When a User Runs `bun add gerak-ui` / `npm install gerak-ui`

1. **Zero runtime dependencies**: Installs only `gerak-ui` — no Framer Motion, GSAP, Lottie, or Lucide pulled into `node_modules`.
2. **Short primary names + `*Icon` aliases**: Every icon is exported under its short name (such as `Bell` and `Copy`) with a corresponding `*Icon` alias (`BellIcon`, `CopyIcon`) for collision-free imports.
3. **True tree-shaking**: `"sideEffects": false` + per-icon entrypoints mean importing `Bell` bundles only the shared WAAPI core (~2.5 kB gzip) + `bell` manifest (~1 kB gzip). Unused icons add **0 bytes**.
4. **Zero audio overhead by default**: Audio clips are NOT bundled unless the user imports `gerak-ui/sounds` (or a single sound like `gerak-ui/sounds/bell`, ~6–11 kB). Users who only want visual motion pay **0 bytes** for audio.
5. **No broken `/sounds/*.mp3` 404s**:
   - **Zero-config mode**: `import { registerAllSounds } from 'gerak-ui/sounds'` registers compact base64/data-URI micro-MP3s directly in JS — works out of the box in Vite, Next.js, Remix, Astro, Cloudflare, or Storybook without copying static files.
   - **Self-hosted / CDN mode**: Pass `soundBaseUrl="/sounds"` on `<GerakProvider>` or `gerak.set({ soundBaseUrl: '/sounds' })` to fetch MP3s lazily over HTTP on demand.
   - **Offline / SSR fallback**: If audio hasn't decoded yet or fails, the lightweight PCM fallback plays cleanly so clicks are never silently dropped.
6. **Copy-paste with `shadcn add`**: Teams who prefer owning source code run:
   ```bash
   npx shadcn add https://gerak.dev/r/bell.json
   # or
   bunx shadcn add https://gerak.dev/r/bell.json
   ```
   This drops clean, self-contained TSX right into `components/icons/` using the same `--gerak-primary` / `--gerak-accent` CSS variables and optional sound support.

---

## 3. Framework-Agnostic Usage

Because the entire motion engine (pre-baked WAAPI springs) and audio engine (Web Audio API) run on native browser standards, framework adapters are thin (~40–60 line) wrappers over the exact same core.

### React / Next.js (`<GerakProvider>` + Tailwind CSS vars + per-icon overrides)

```tsx
import { useState } from 'react';
import { Bell, Check, GerakProvider } from 'gerak-ui/react';
import { registerAllSounds } from 'gerak-ui/sounds';

registerAllSounds();

export function App() {
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    // Reactive provider: flipping soundEnabled or volume updates every mounted icon live
    <GerakProvider sound={soundEnabled} volume={0.45} variant="duotone">
      {/* Colors come from CSS vars and work directly with Tailwind */}
      <div className="[--gerak-primary:#18181b] dark:[--gerak-primary:#f4f4f5] [--gerak-accent:theme(colors.indigo.500)]">
        <Bell size={24} />

        {/* Per-icon props always override <GerakProvider> */}
        <Check
          size={24}
          sound={false}
          variant="solid"
          className="[--gerak-primary:#16a34a] [--gerak-accent:#dcfce7]"
        />
      </div>
    </GerakProvider>
  );
}
```

_(Drop-in `*Icon` aliases like `import { BellIcon, CheckIcon } from 'gerak-ui/react'` work identically.)_

### Vanilla JS / HTML / Astro / HTMX (`<gerak-icon>` attributes + `gerak.set()`)

```html
<gerak-icon
  name="bell"
  variant="duotone"
  size="32"
  style="--gerak-primary: #18181b; --gerak-accent: #6366f1;"
></gerak-icon>

<!-- Per-icon attribute overrides global gerak.set() -->
<gerak-icon name="check" sound="false"></gerak-icon>

<script type="module">
  import { gerak } from 'gerak-ui/element';
  import { registerAllSounds } from 'gerak-ui/sounds';

  registerAllSounds();

  // Reactive global update: flips sound & volume live on every mounted <gerak-icon>
  gerak.set({ sound: true, volume: 0.45 });
</script>
```

### Vue 3

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Bell, GerakProvider } from 'gerak-ui/vue';

const sound = ref(true);
</script>

<template>
  <GerakProvider :sound="sound" :volume="0.45">
    <Bell variant="duotone" :size="28" />
  </GerakProvider>
</template>
```

### Svelte

```svelte
<script lang="ts">
  import { Send, GerakProvider } from 'gerak-ui/svelte';
  let sound = true;
  let status: 'idle' | 'sending' | 'sent' = 'idle';
</script>

<GerakProvider {sound} volume={0.45}>
  <Send variant="duotone" state={status} />
</GerakProvider>
```

### Imperative Control (Any Framework)

```ts
// Trigger animation + sound from a parent button click or async event
iconRef.current?.play('success');
iconRef.current?.stop();
```

---

## 4. Exact Runtime Behavior Specification

### Configuration Precedence (Highest → Lowest)

1. **Per-icon prop / HTML attribute** (`sound`, `volume`, `variant`, `trigger`, inline CSS vars) — always wins.
2. **Nearest `<GerakProvider>`** (React / Vue / Svelte) or **`gerak.set()`** (Vanilla / `<gerak-icon>`) — reactive; changing a setting updates all mounted icons live without remounting.
3. **Library defaults** (`trigger: 'click'`, `variant: 'duotone'`, `sound: false`, `volume: 0.45`).

### Triggers

| Mode     | Default?                            | Behavior                                                                                                                                                                                                                          |
| -------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `click`  | **Yes**                             | Plays the icon's primary choreography + sound when clicked/tapped. Hover only affects parent UI styling — never auto-wiggles.                                                                                                     |
| `state`  | Automatic when `state` prop changes | Transitions smoothly between semantic states (`bookmark`: `unsaved ↔ saved`; `toggle`: `off ↔ on`; `send`: `idle → sending → sent`; `upload`: `idle → uploading → done`). Persists the final state visually after WAAPI finishes. |
| `manual` | Opt-in                              | Only plays when `ref.play(state?)` is called imperatively (ideal when wrapping the icon inside a larger `<button>`).                                                                                                              |
| `hover`  | Opt-in only                         | Never enabled by default; available explicitly via `trigger="hover"` if a developer specifically wants it.                                                                                                                        |

- **Repeat clicks**: Cancel any in-flight WAAPI animation on the same icon and restart cleanly from frame 0 with `< 5 ms` main-thread cost.
- **No framework re-render interruption**: WAAPI animations attach directly to `[data-rig-layer]` `<g>` nodes using pre-baked keyframe arrays cached at module load.

### Visual Styles & Dual-Color Theming (CSS Vars + Tailwind)

- **Styles**: `duotone` (default), `outline`, `solid`.
- **Two semantic CSS variables**:
  - `--gerak-primary` (defaults to `#00B2FF`) — main strokes and solid fills.
  - `--gerak-accent` (defaults to a soft tint of the primary color) — secondary fills, clapper, sparks, checkmark, toggle thumb.
- **Tailwind-native**: Set colors directly via Tailwind utilities (`[--gerak-primary:#18181b] dark:[--gerak-primary:#f4f4f5] [--gerak-accent:theme(colors.indigo.500)]`) or CSS classes. Optional `primaryColor` / `accentColor` props set the same CSS variables inline as a per-icon override.

### Sound Behavior

- **SDK default**: `sound: false` (strictly opt-in so libraries never surprise end users). Playground enables sound by default so evaluators hear it on the first click.
- **Reactive global & per-icon control**: Flip `<GerakProvider sound={enabled} volume={0.45}>` (or `gerak.set({ sound, volume })` in Vanilla) and every mounted icon responds immediately; pass `sound={false}` or `volume={0.25}` on any individual icon to override.
- **Autoplay & unlock**: First user gesture unlocks `AudioContext` and preserves the queued cue (never drops the first click). Rapid repeats gently attenuate and voice-limit so overlapping clicks never clip.
- **Samples**: The runtime consumes finished MP3 files. Embedded modules and self-hosted URLs share the same cue IDs. A failed or pending sample decode falls back to the synthetic cues.

### Accessibility & SSR

- **Decorative by default**: Renders `aria-hidden="true" focusable="false"`. Passing `label="Notifications"` switches to `role="img" aria-label="Notifications"`.
- **Reduced motion**: Honors `prefers-reduced-motion: reduce` automatically — skips WAAPI motion while still applying semantic end states (e.g., toggle still flips on/off, bookmark still shows saved).
- **SSR-safe**: Renders clean static rest-pose SVG on the server (Next.js App Router, Remix, Astro, Nuxt) with zero hydration mismatch and zero `window`/`AudioContext` access during SSR.

---

## 5. Open-Source Readiness & Authoring Standards

- **License**: See [LICENSE](../LICENSE). Only contribute audio you have permission to redistribute.
- **Icon authoring rules** (enforced in `CONTRIBUTING.md`):
  - Original 24×24 viewBox, 2px optical margin, 1.75px rounded strokes (`round` caps/joins) — **never derived from Lucide or third-party sets**.
  - Every moving part sits in a named `<g data-rig-layer="...">` with explicit SVG-space `transform-origin`.
  - Every icon ships all 3 variants (`duotone`, `outline`, `solid`) and meaningful click/state choreography (<= 700ms, 60fps WAAPI). Audio is optional.
- **Release & versioning**: Changesets for semver releases to npm (`gerak-ui`), automated bundle-size check, and TypeScript strict mode across all subpaths.

---

## 6. Add Your Own Icon

Draw an original 24×24 SVG, name the moving `data-rig-layer` groups, and define click tracks for the rig. To attach your own sound, drop a finished MP3 into `apps/web/public/sounds/<name>.mp3` and reference `/sounds/<name>.mp3` in the manifest's first cue. Run `npm run build:sounds` and `npm run build:registry`. See the [step-by-step guide](../CONTRIBUTING.md#add-a-free-icon).
