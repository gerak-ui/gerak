/// <reference types="node" />

import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const css = readFileSync(new URL('../src/styles/globals.css', import.meta.url), 'utf8');

it('uses the same sidebar track in Library and Docs', () => {
  expect(css).toMatch(
    /\.library-browse,\s*\.docs \{[^}]*--sidebar-width: 220px;[^}]*grid-template-columns: var\(--sidebar-width\) minmax\(0, 1fr\);/,
  );
  expect(css).toMatch(
    /\.docs \{[^}]*grid-template-columns: var\(--sidebar-width\) minmax\(0, 1fr\) clamp\(/,
  );
  expect(css).toMatch(
    /\.page-sidebar \{[^}]*position: sticky;[^}]*max-height: calc\(100dvh - 98px - env\(safe-area-inset-top, 0px\)\);/,
  );
});

it('folds sidebars and icon sizing into sheets only at the mobile breakpoint', () => {
  const start = css.indexOf('@media (max-width: 580px)');
  const mobile = css.slice(start, css.indexOf('@media (prefers-reduced-motion: reduce)', start));
  expect(mobile).toMatch(/\.library-sidebar \{\s*display: none;/);
  expect(mobile).toMatch(/\.docs-sidebar \.docs-navigation \{\s*display: none;/);
  expect(mobile).toMatch(/\.button\.mobile-sheet-trigger \{\s*display: flex;\s*min-height: 44px;/);
  expect(mobile).toMatch(/\.library-size \{\s*display: none;/);
  expect(mobile).toMatch(/\.mobile-size-filter \{\s*display: grid;/);
  expect(mobile).toMatch(/\.library-filters \{\s*grid-template-columns: minmax\(0, 1fr\);/);
  expect(mobile).toMatch(
    /\.category-label \{[^}]*text-overflow: ellipsis;[^}]*white-space: nowrap;/,
  );
  expect(mobile).toMatch(/\.category-count \{\s*flex-shrink: 0;\s*white-space: nowrap;/);
  expect(mobile).toMatch(/\.library-category-filter \{\s*grid-template-columns: minmax\(0, 1fr\);/);
  expect(css.slice(0, start)).toMatch(
    /\.mobile-sheet-trigger,\s*\.mobile-size-filter \{\s*display: none;/,
  );
});
const palette = readFileSync(
  new URL('../src/components/ui/CommandPalette.tsx', import.meta.url),
  'utf8',
);

it('puts homepage breathing room below the shared navbar', () => {
  const header = css.match(/^\.site-header\.home-header \{([^}]*)\}/m)?.[1];
  expect(header).toBeDefined();
  expect(header).not.toMatch(/\bpadding(?:-[\w-]+)?\s*:/);
  expect(css).toMatch(/main\.home-column \{\s*padding-block: clamp\(34px, 5vh, 48px\) 32px;/);
});

it('tightens the mobile homepage gap and floats the click hint outside the grid flow', () => {
  const mobile = css.match(/^@media \(max-width: 580px\) \{[\s\S]*?^}/m)?.[0];
  expect(mobile).toMatch(/main\.home-column \{\s*padding-block-start: 36px;/);
  expect(mobile).toMatch(/\.play-annotation \{[^}]*position: absolute;[^}]*pointer-events: none;/);
});

it('matches the mobile click hint arrow weight to the lettering without changing wider layouts', () => {
  const mobile = css.match(/^@media \(max-width: 580px\) \{[\s\S]*?^}/m)?.[0] ?? '';
  expect(mobile).toMatch(
    /\.play-annotation path \{\s*stroke-width: 1\.35px;\s*vector-effect: non-scaling-stroke;/,
  );
  expect(css.replace(mobile, '')).not.toMatch(
    /\.play-annotation path \{[^}]*vector-effect: non-scaling-stroke;/,
  );
});

it('uses the horizontal click hint arrow only on mobile', () => {
  const mobile = css.match(/^@media \(max-width: 580px\) \{[\s\S]*?^}/m)?.[0] ?? '';
  expect(css.replace(mobile, '')).toMatch(/\.play-arrow-mobile \{\s*display: none;/);
  expect(mobile).toMatch(/\.play-arrow-wide \{\s*display: none;/);
  expect(mobile).toMatch(/\.play-arrow-mobile \{\s*display: inline;/);
  expect(mobile).toMatch(/\.play-annotation svg \{[^}]*transform: none;/);
});

it('limits Docs prose typography to the article, not the sidebar colophon', () => {
  expect(css).toMatch(/\.docs \.docs-article :is\(p, li\) \{[^}]*font-size: 14px;/);
  expect(css).not.toMatch(/(?:^|\n)\.docs (?:p|li)[,{\s]/);
});

it('lets the homepage intro fill the shared hero column', () => {
  const intro = css.match(/^\.intro \{([^}]*)\}/m)?.[1];
  expect(intro).toBeDefined();
  expect(intro).not.toMatch(/\b(?:width|inline-size)\s*:/);
});

it('keeps keyboard search independent of the drawer transition', () => {
  expect(palette).toMatch(/<Dialog\.Backdrop\s+className="command-backdrop"/);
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
  const end = css.indexOf('\n.install {', start);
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
  expect(css).toMatch(/\.colophon-mobile \{\s*display: none;/);
  const mobileStart = css.indexOf('@media (max-width: 580px)');
  const mobileEnd = css.indexOf('@media (prefers-reduced-motion: reduce)', mobileStart);
  const mobile = css.slice(mobileStart, mobileEnd);
  expect(mobile).toMatch(
    /\.library-sidebar \.colophon-sidebar,\s*\.docs-sidebar \.colophon-sidebar \{\s*display: none;/,
  );
  expect(mobile).toMatch(/\.colophon-mobile \{[^}]*display: block;/);
  expect(mobile).not.toMatch(/\border\s*:/);
});

it('adds movement to the install, press, and popup feedback only when motion is allowed', () => {
  const motion = [
    ...css.matchAll(/^@media \(prefers-reduced-motion: no-preference\) \{[\s\S]*?^}/gm),
  ];
  for (const [effect, selector] of [
    ['install-command-in', '.install-command:not([hidden]) code'],
    ['theme-detent', '.theme-button[data-theme-changed] > svg:first-child'],
    ['transform 220ms', '.install-indicator'],
    ['transform: translateY(1px)', '.tile-trigger'],
    ['transform 160ms', '.sound-tooltip, .page-menu, .drawer'],
    ['transform: translateX(2px)', '.docs-link-arrow'],
  ]) {
    expect(motion.some(([block]) => block.includes(effect) && block.includes(selector))).toBe(true);
  }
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
