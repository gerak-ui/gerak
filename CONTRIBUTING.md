# Contributing to gerak

Use Node 22.18 or newer. Run `npm ci` and `npm run dev` from the repo root. Vite serves the playground and Gerak source directly without a package build. For a production preview, run `npm run build && npm run preview`; the build generates the shadcn registry, builds the npm package, then builds the playground.

## Site metadata

Edit `apps/web/seo.ts` to change page titles, descriptions, or the canonical site URL.
Each HTML entry keeps a `<!--seo:start--><!--seo:end-->` marker in its head; Vite fills
it with shared favicon, canonical, Open Graph, and Twitter tags before serving or building.
Add new public routes to `pages` and the Vite build inputs. The sitemap and robots.txt
are generated from that same configuration; the documentation entry gets its own metadata.
The share image lives in `apps/web/public/social-card.svg` with its 1200×630 PNG export.
Keep the PNG export and the 192/512 PNG app icons in sync with the official Gerak mark.

## Add a Free icon

1. Draw an original 24×24 SVG in a new manifest in `packages/gerak/src/icons/`. Use rounded strokes and draw duotone, outline, and solid variants with `--gerak-primary` and `--gerak-accent`.
2. Wrap each moving part in a named `<g data-rig-layer="part">` and give it a pivot in SVG coordinates. Author WAAPI tracks for the click action and a clean resting pose. Register the manifest and add adapter exports as described in [AGENTS.md](AGENTS.md).
3. Optionally, attach any short sound you have rights to distribute: recorded Foley, a DAW or synth, a CC0 sample, or generated audio. Convert it to MP3 with a tool of your choice if needed. Put it at `apps/web/public/sounds/<name>.mp3` and set the first cue’s `effectUrl` to `"/sounds/<name>.mp3"`. Keep the synthetic cues so the icon works before the MP3 is decoded or when it cannot load.
4. Run `npm run build:sounds` to embed the clips and `npm run build:registry` to generate the shadcn items. Commit the source MP3 and regenerated files rather than hand-editing the generated code.
5. Preview all three variants in light and dark, then check rapid replays, muted playback, and reduced motion. Add or update tests in `packages/gerak/src/gerak.test.tsx`.

Finish with `npm run build`, `npm run typecheck`, and `npm test`. Only a maintainer publishes the npm package.
