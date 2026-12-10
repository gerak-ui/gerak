import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import avatar from '../src/assets/dendi-avatar.png';
import { Colophon } from '../src/components/ui/Colophon';

it('keeps the author credit and project resources together', () => {
  const footer = renderToStaticMarkup(<Colophon sidebar />);
  expect(footer).toMatch(/class="colophon colophon-sidebar\b/);
  expect(footer).toMatch(/<\/nav><p[^>]*>Made by .*<button[^>]*>Dendi Anugerah<\/button>/);
  expect(footer).toContain(`src="${avatar}" alt="" width="18" height="18"`);
  expect(footer).not.toContain('https://github.com/dendianugerah.png');
  expect(footer).not.toContain('href="https://github.com/dendianugerah"');
  expect(footer).not.toContain('https://x.com/dendianug');
  expect(footer).toContain('href="/llms.txt"');
  expect(footer).toContain('href="https://github.com/gerak-ui/gerak"');
});

it('renders the structured landing footer with brand, links, and credit', () => {
  const footer = renderToStaticMarkup(<Colophon />);
  expect(footer).toMatch(/class="colophon colophon-centered\b/);
  expect(footer).toContain('Icons in motion.');
  expect(footer).toContain('href="/library/"');
  expect(footer).toContain('href="/docs/"');
  expect(footer).toContain('href="https://www.npmjs.com/package/gerak-ui"');
  expect(footer).toContain('Dendi Anugerah');
});

it.each([false, true])('includes legal links in the colophon (sidebar=%s)', (sidebar) => {
  const footer = renderToStaticMarkup(<Colophon sidebar={sidebar} />);
  expect(footer).toMatch(
    /<a[^>]*href="\/privacy\/"[^>]*>Privacy<\/a><a[^>]*href="\/terms\/"[^>]*>Terms<\/a><a[^>]*href="\/license\/"[^>]*>License<\/a>/,
  );
});
