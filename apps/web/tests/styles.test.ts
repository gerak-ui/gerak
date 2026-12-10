/// <reference types="node" />

import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const css = read('../src/styles/globals.css');
const home = read('../src/pages/HomePage.tsx');
const library = read('../src/pages/LibraryPage.tsx');
const docs = read('../src/pages/DocsPage.tsx');
const nav = read('../src/components/ui/SiteNav.tsx');
const colophon = read('../src/components/ui/Colophon.tsx');
const sidebar = read('../src/components/ui/PageSidebar.tsx');
const sheet = read('../src/components/ui/MobileSheet.tsx');
const palette = read('../src/components/ui/CommandPalette.tsx');

it('uses the same sidebar track in Library and Docs', () => {
  expect(library).toContain('grid-cols-[220px_minmax(0,1fr)]');
  expect(docs).toContain('grid-cols-[220px_minmax(0,1fr)]');
  expect(docs).toContain('min-[941px]:grid-cols-[220px_minmax(0,1fr)_clamp(130px,13vw,165px)]');
  expect(sidebar).toContain('sticky');
  expect(sidebar).toContain('max-h-[calc(100dvh-98px-env(safe-area-inset-top,0px))]');
});

it('folds sidebars and icon sizing into sheets only at the mobile breakpoint', () => {
  expect(library).toContain('library-sidebar max-[580px]:hidden');
  expect(docs).toContain('max-[580px]:[&_.docs-navigation]:hidden');
  expect(sheet).toContain('mobile-sheet-trigger hidden');
  expect(sheet).toContain('max-[580px]:flex max-[580px]:min-h-[44px]');
  expect(library).toContain('library-size whitespace-nowrap max-[580px]:hidden');
  expect(library).toContain('mobile-size-filter hidden');
  expect(library).toContain('max-[580px]:grid');
  expect(library).toContain('category-label min-w-0 flex-auto truncate');
  expect(library).toContain('category-count ml-auto shrink-0 whitespace-nowrap');
});

it('puts homepage breathing room below the shared navbar', () => {
  expect(nav).toContain("page === 'home'");
  expect(nav).toContain('site-header home-header relative z-auto bg-bg');
  expect(home).toContain('pt-[clamp(34px,5vh,48px)] pb-8');
});

it('tightens the mobile homepage gap and floats the click hint outside the grid flow', () => {
  expect(home).toContain('max-[580px]:pt-9');
  expect(home).toContain('max-[580px]:pointer-events-none max-[580px]:absolute');
});

it('matches the mobile click hint arrow weight to the lettering without changing wider layouts', () => {
  expect(home).toContain('play-arrow-wide max-[580px]:hidden');
  expect(home).toContain(
    'play-arrow-mobile hidden max-[580px]:inline max-[580px]:[stroke-width:1.35px] max-[580px]:[vector-effect:non-scaling-stroke]',
  );
  expect(home).toContain('max-[580px]:rotate-0');
});

it('limits Docs prose typography to the article, not the sidebar colophon', () => {
  expect(css).toMatch(/\.docs \.docs-article :is\(p, li\) \{[^}]*text-\[14px\]/);
  expect(css).not.toMatch(/(?:^|\n)\.docs (?:p|li)[,{\s]/);
});

it('keeps keyboard search independent of the drawer transition', () => {
  expect(palette).toMatch(/<Dialog\.Backdrop className="command-backdrop\b/);
  expect(palette).not.toContain('drawer-backdrop');
  for (const [, selector, declarations] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (/\.command-(backdrop|dialog)\b/.test(selector)) {
      expect(declarations).not.toMatch(/\b(?:animation|transition)(?:-[\w-]+)?\s*:/);
    }
  }
});

it('keeps homepage entrance motion opt-in and off the tile buttons', () => {
  const start = css.lastIndexOf(
    '@media (prefers-reduced-motion: no-preference)',
    css.indexOf('@keyframes home-rise'),
  );
  const end = css.indexOf('/* Interactive micro-motions', start);
  const entrance = css.slice(start, end);
  expect(entrance).toContain('@keyframes home-arrow-draw');
  expect(entrance).toMatch(/\.icon-card \{\s*animation: home-tile-enter .* backwards;/);
  expect(entrance).toMatch(/:is\([^)]*\.product-preview[^)]*\)\s*\{\s*animation: home-rise/);
  expect(entrance).toMatch(/\.product-preview\s*\{\s*animation-delay: 480ms;/);
  expect(entrance).toMatch(/\.home-get-started\s*\{\s*animation-delay: 560ms;/);
  expect(entrance).toMatch(
    /\.home-header:has\(~ main\[data-home-entrance\]\) \.topbar \{\s*animation: home-rise 520ms var\(--ease-out\) backwards;/,
  );
  expect(entrance).not.toMatch(/\.tile-trigger|\.home-title span|\bforwards\b|transition:\s*all\b/);
  expect(css.replace(entrance, '')).not.toMatch(/animation:\s*home-/);
});

it('hides the in-sidebar colophon and shows the trailing mobile colophon on mobile', () => {
  expect(colophon).toContain('colophon-sidebar');
  expect(colophon).toContain('max-[580px]:hidden');
  expect(colophon).toContain('colophon-mobile');
  expect(colophon).toContain('hidden');
  expect(colophon).toContain('max-[580px]:block');
});

it('adds movement to the install, press, and popup feedback only when motion is allowed', () => {
  const motion = [
    ...css.matchAll(/^@media \(prefers-reduced-motion: no-preference\) \{[\s\S]*?^}/gm),
  ];
  for (const [effect, selector] of [
    ['install-command-in', '.install-command:not([hidden]) code'],
    ['theme-detent', '.theme-button[data-theme-changed] > svg:first-child'],
    ['transform: translateY(1px)', '.tile-trigger'],
    ['transform 160ms', '.sound-tooltip, .page-menu, .drawer'],
    ['transform: translateX(2px)', '.docs-link-arrow'],
  ]) {
    expect(motion.some(([block]) => block.includes(effect) && block.includes(selector))).toBe(true);
  }
  expect(home).toContain('motion-safe:transition-transform motion-safe:duration-[220ms]');
});

it('shares one progressive blur recipe across content edges and clipped scrollers', () => {
  expect(css).toMatch(
    /\[data-progressive-blur\]::before,\s*\[data-progressive-blur\]::after,\s*\.content-blur,\s*\.library-content::after,\s*\.docs-article::after \{\s*backdrop-filter: blur\(2px\);/,
  );
  expect(css).toMatch(
    /\.library-content::after,\s*\.docs-article::after \{[^}]*position: sticky;[^}]*bottom: 0;[^}]*height: var\(--progressive-blur-height\);/,
  );
  expect(css).not.toMatch(/\.library-category-scroll::(?:before|after)/);
});

it('hides the bottom content edge blur on mobile and coarse-pointer devices', () => {
  const mobile = css.match(/^@media \(max-width: 580px\) \{[\s\S]*?^}/m)?.[0] ?? '';
  const touch =
    css.match(/^@media \(hover: none\) and \(pointer: coarse\) \{[\s\S]*?^}/m)?.[0] ?? '';
  expect(mobile).toMatch(/\.library-content::after,\s*\.docs-article::after \{\s*display: none;/);
  expect(touch).toMatch(/\.library-content::after,\s*\.docs-article::after \{\s*display: none;/);
});

it('paints and draws highlighters only when motion is allowed', () => {
  expect(css).toMatch(/\.highlighter-underline path \{\s*stroke-dashoffset: 0;/);
  const motion = css.match(
    /^@media \(prefers-reduced-motion: no-preference\) \{\s*@keyframes highlighter-draw[\s\S]*?^}/m,
  )?.[0];
  expect(motion).toMatch(/animation: highlighter-draw 500ms .* backwards;/);
  expect(motion).toMatch(
    /\.highlighter-highlight\[data-revealed\] > svg \{\s*animation: highlighter-sweep 420ms .* backwards;/,
  );
  expect(css.replace(motion ?? '', '')).not.toMatch(/animation: highlighter-(draw|sweep)/);
});

it('preserves the light yellow marker and uses gold with near-white ink in dark mode', () => {
  expect(css).toMatch(/^\.highlighter-highlight \{\s*--marker-fill: #f5dc7e;/m);
  expect(css).toMatch(
    /^\[data-theme='dark'\] \.highlighter-highlight \{\s*--marker-fill: #986100;\s*color: #fafafa;/m,
  );
});
