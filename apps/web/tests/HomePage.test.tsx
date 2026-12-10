import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, expect, it, vi } from 'vitest';
import { iconNames } from 'gerak-ui';
import { App } from '../src/App';
import { PricingSection } from '../src/components/PricingSection';
import { IconTile } from '../src/components/ui/IconTile';
import { MobileColophon } from '../src/components/ui/Colophon';
import { ProductPreview } from '../src/components/ProductPreview';
import { proIcons } from '../src/data/proCatalog';
import { signatures, type Theme } from '../src/data/signature';

afterEach(() => vi.unstubAllGlobals());

function tileStyles(pathname: string, theme: Theme) {
  vi.stubGlobal('location', { pathname, hash: '' });
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => (key === 'gerak-theme' ? theme : null),
  });
  const html = renderToStaticMarkup(<App />);
  return [...html.matchAll(/<article class="icon-card\b[^"]*" style="([^"]+)"/g)].map(
    ([, style]) => style,
  );
}

it.each(['light', 'dark'] as const)('uses signature colors on the %s homepage row', (theme) => {
  const names = ['bell', 'bookmark', 'gift', 'upload', 'check', 'toggle'] as const;
  expect(tileStyles('/', theme)).toEqual(
    names.map((name) => {
      const [primary, accent] = signatures[name][theme];
      return `--gerak-primary:${primary};--gerak-accent:${accent}`;
    }),
  );
});

it('keeps the compact sampler and its click hint without a large showcase', () => {
  vi.stubGlobal('location', { pathname: '/', hash: '' });
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  const html = renderToStaticMarkup(<App />);
  expect(html).not.toContain('showcase');
  expect(html).not.toContain('aria-label="Play Send"');
  expect(html).toContain('aria-label="Play Gift"');
  const hint = html.match(/<p class="play-annotation\b[^"]*"[^>]*>(.+?)<\/p>/)?.[1];
  expect(hint?.match(/class="play-letter\b/g)).toHaveLength('give one a click'.length);
  expect(hint).not.toContain('class="play-scribble"');
  expect(hint).toMatch(/class="play-arrow-wide\b/);
  expect(hint).toMatch(/class="play-arrow-mobile\b/);
  expect(html).not.toContain('data-complete');
});

it('keeps the mobile footer credit and project links together', () => {
  const html = renderToStaticMarkup(<MobileColophon />);
  expect(html.indexOf('Made by')).toBeLessThan(html.indexOf('GitHub'));
  for (const href of ['/llms.txt', '/privacy/', '/terms/', '/license/']) {
    expect(html).toContain(`href="${href}"`);
  }
});

it('shows a contextual preview with accessible like, save, and style actions', () => {
  const html = renderToStaticMarkup(<ProductPreview />);
  expect(html).toContain('Interactive example');
  expect(html.match(/aria-pressed="false"/g)).toHaveLength(2);
  expect(html).toContain('>Like</span>');
  expect(html).toContain('>Save</span>');
  expect(html).toContain('role="tablist"');
  expect(html).toContain('Made for real interfaces.');
});

it.each([
  ['light', '#66D1FF'],
  ['dark', '#55CBFF'],
] as const)('keeps all Library tiles Gerak blue in %s mode', (theme, accent) => {
  expect(tileStyles('/library/', theme)).toEqual(
    Array(48).fill(`--gerak-primary:#00B2FF;--gerak-accent:${accent}`),
  );
});

it("can omit a tile's visible name without removing its playback control", () => {
  const tile = { name: 'bell' as const, size: 24, colors: ['#123456'] as const, inspect: null };
  const home = renderToStaticMarkup(<IconTile {...tile} showLabel={false} />);
  expect(home).toContain('aria-label="Play Bell"');
  expect(home).not.toMatch(/class="tile-label\b/);
  expect(renderToStaticMarkup(<IconTile {...tile} />)).toMatch(/class="tile-label\b[^"]*">Bell/);
});

it('introduces the icons before the preview and keeps developer links by installation', () => {
  vi.stubGlobal('location', { pathname: '/', hash: '' });
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  const html = renderToStaticMarkup(<App />);
  const intro = html.match(/<p class="intro\b[^"]*">(.+?)<\/p>/)?.[1];
  expect(intro).toMatch(
    /<mark class="highlighter-highlight" style="--highlighter-delay:610ms">optional sound<svg aria-hidden="true" focusable="false"[^>]*><path [^>]+><\/path><\/svg><\/mark>\./,
  );
  const installSection = html.split(/class="home-get-started\b[^"]*"/)[1]?.split('</section>')[0];
  expect(html.search(/class="product-preview\b/)).toBeLessThan(
    html.search(/class="home-get-started\b/),
  );
  for (const [href, label, delay] of [
    ['/docs/#shadcn', 'shadcn registry', 1040],
    ['/llms.txt', 'llms.txt', 1220],
  ] as const) {
    const link = installSection?.split(`<a href="${href}">`)[1]?.split('</a>')[0];
    expect(link).toContain(
      `<span class="highlighter-underline" style="--highlighter-delay:${delay}ms">${label}`,
    );
    expect(link).toContain('<svg aria-hidden="true" focusable="false"');
    expect(link).toContain('pathLength="1"');
  }
  expect(intro).not.toContain('<strong>');
});

it('advertises the same number of Core icons as the Library shows', () => {
  expect(renderToStaticMarkup(<PricingSection />)).toContain(
    `${iconNames.length} animated icons in outline, solid, and duotone`,
  );
});

it('keeps only pricing below the homepage install strip', () => {
  const html = renderToStaticMarkup(<PricingSection />);
  expect(html).not.toContain('Styles &amp; colors');
  expect(html).not.toContain('In a real interface');
  expect(html).toContain('>Core</h3>');
  expect(html).toContain('Zero runtime dependencies');
  expect(html).toContain('>$0</span>');
  expect(html).toContain('>@gerak-ui/pro</h3>');
  expect(html).toContain('>$19</span>');
  expect(html).toContain('>$29</span>');
  expect(html).toContain('one time');
  expect(html).toContain(
    proIcons.length > 0
      ? `${proIcons.length} Pro icons today + every future release`
      : 'Expanded Pro icon library + every future release',
  );
  expect(html).not.toContain('300+');
  expect(html).not.toContain('Extra acoustic sound packs');
  expect(html).not.toContain('Figma components');
  expect(html).not.toContain('Locked Pro icon previews');
  expect(html).toContain('id="pricing"');
  expect(html).toContain('Launch price');
  expect(html).toContain('disabled="">Coming soon</button>');
});
