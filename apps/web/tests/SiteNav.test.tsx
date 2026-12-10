import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, expect, it, vi } from 'vitest';
import { App } from '../src/App';
import { SiteNav } from '../src/components/ui/SiteNav';

afterEach(() => vi.unstubAllGlobals());

it.each([true, false])('renders an icon-only sound button with pressed=%s', (audible) => {
  const nav = renderToStaticMarkup(
    <SiteNav
      page="home"
      audible={audible}
      theme="light"
      setAudible={() => {}}
      setTheme={() => {}}
    />,
  );
  const button = nav.match(/<button[^>]*class="sound-button\b[^"]*"[^>]*>(.*?)<\/button>/)?.[0];
  expect(button).toContain('aria-label="Sound"');
  expect(button).toContain(`aria-pressed="${audible}"`);
  expect(button).toContain('data-rig-layer="speaker"');
  expect(button).not.toMatch(/>Sound (on|off)</);
  expect(nav).not.toContain('role="switch"');
});

it.each(['/', '/docs/', '/library/'])(
  'mounts the navbar muted at %s when sound is off in storage',
  (pathname) => {
    vi.stubGlobal('location', { pathname, hash: '' });
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => (key === 'gerak-sound' ? 'off' : null),
    });
    const nav = renderToStaticMarkup(<App />);
    const button = nav.match(/<button[^>]*class="sound-button\b[^"]*"[^>]*>(.*?)<\/button>/)?.[0];
    expect(button).toContain('aria-pressed="false"');
    expect(button).toContain('opacity:var(--gerak-near-opacity,0)');
    expect(button).toContain('opacity:var(--gerak-far-opacity,0)');
    expect(button).toContain('opacity:var(--gerak-mute-opacity,1)');
    expect(button).not.toMatch(/--gerak-(?:near|far|mute)-opacity:/);
  },
);

it.each(['light', 'dark'] as const)(
  'keeps theme-toggle sound artwork hidden in %s mode',
  (theme) => {
    const nav = renderToStaticMarkup(
      <SiteNav page="home" audible theme={theme} setAudible={() => {}} setTheme={() => {}} />,
    );
    const button = nav.match(/<button[^>]*class="theme-button\b[^"]*"[^>]*>(.*?)<\/button>/)?.[0];
    expect(button).toContain(`aria-label="Switch to ${theme === 'light' ? 'dark' : 'light'} mode"`);
    expect(button).toContain('aria-hidden="true" style="display:none"');
    expect(button).toContain('data-rig-layer="thumb"');
  },
);

it.each(['home', 'library', 'docs'] as const)(
  'shows only Library and Docs in the %s navbar',
  (page) => {
    const nav = renderToStaticMarkup(
      <SiteNav page={page} audible theme="light" setAudible={() => {}} setTheme={() => {}} />,
    );
    const plainNav = nav
      .replace(/<svg\b[\s\S]*?<\/svg>/g, '')
      .replace(/<span\b[^>]*>|<\/span>/g, '');
    expect(plainNav).toMatch(
      /<nav[^>]*aria-label="Main navigation"[^>]*><a[^>]*href="\/library\/"[^>]*>Library<\/a><a[^>]*href="\/docs\/"[^>]*>Docs<\/a><\/nav>/,
    );
    const current = [...nav.matchAll(/href="(\/[^"]+)" aria-current="page"/g)].map(
      ([, href]) => href,
    );
    expect(current).toEqual(page === 'home' ? [] : [`/${page}/`]);
    expect((nav.match(/class="highlighter-underline"/g) ?? []).length).toBe(
      page === 'home' ? 0 : 1,
    );
  },
);
