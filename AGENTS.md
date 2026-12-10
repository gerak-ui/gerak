# Working on gerak

Design for playful consumer apps. Silhouettes are ownable, movement is springy and cushioned, and sound is soft, tactile, and warm. Sound augments the action; never make it necessary.

- `packages/gerak/src/icons/`: one manifest per icon. `icon.ts`: drawing helpers. `motion.ts`: authored beats and WAAPI. `runtime.ts`: DOM, state, and adapter primitives. `audio.ts` and `synth.ts`: decoded samples and fallback.
- `packages/gerak/src/{react,vue,svelte,element}/`: entry points. Svelte components are in `packages/gerak/svelte-components/`. React/Vue/Svelte use reactive providers; vanilla uses `gerak.set()`. Per-icon options always win; sound is off in the SDK, volume defaults to 0.45. Do not add a separate global React configuration API.
- `apps/web/`: playground and authoritative MP3 files. `packages/gerak/src/sounds/` and `apps/web/public/r/` are generated. Don't hand-edit them.

Use Conventional Commit titles for every commit and PR: `type(scope): summary`. Use `feat`, `fix`, `chore`, `docs`, `refactor`, `ci`, `test`, `perf`, `build`, `style`, or `revert` with a lowercase scope (digits and hyphens are allowed). Keep the summary short and describe what changed, not the tool or vendor used. Example: `feat(icons): add phone icon`.

To add a Free icon:

1. Create an original 24×24 manifest (no Lucide or other existing icon set). Use a roughly 2-unit optical margin, 1.75px round strokes, named `[data-rig-layer]` SVG groups with intentional pivots, all three variants and both CSS variables. Author restrained anticipation, spring-like overshoot and a clean end pose. Click is the default; no hover playback in the playground.
2. Register it in `packages/gerak/src/icons.ts`; add the short component and matching `*Icon` alias in React/Vue/Svelte. Include semantic poses, WAAPI tracks and tests. Preserve reduced-motion and SSR behavior.
3. If the icon uses a recorded effect, bring a short MP3 you have permission to share. Save it as `apps/web/public/sounds/<name>.mp3`; map it with `effectUrl` in the first cue and keep a synthetic fallback.
4. Run `npm run build:sounds` after changing MP3s. For Free icon changes, regenerate the registry and agent index with `npm run build:registry` and `npm run build:llms` (both also run by `npm run build`). Commit the rebuilt artifacts.
5. On Node 22.18+, run `npm ci`, `npm run build`, `npm run typecheck`, then `npm test` serially. Preview via `npm run preview`. Confirm click/replay, muted fallback, state, styles and all applicable export formats. Do not publish or deploy to verify a package; run `npm pack -w gerak-ui --dry-run` separately from the tests.

See [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/architecture.md](docs/architecture.md).
