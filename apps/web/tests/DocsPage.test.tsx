import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, expect, it, vi } from 'vitest';
import { App } from '../src/App';
import { guideEntries } from '../src/data/guideCatalog';
import { proIcons } from '../src/data/proCatalog';

afterEach(() => vi.unstubAllGlobals());

function renderPage(pathname: string, hash: string) {
  vi.stubGlobal('location', { pathname, hash });
  return renderToStaticMarkup(<App />);
}

it.each(['', ...guideEntries.map(([guide]) => guide)])(
  'places one direct copy button beside the Docs heading for %s',
  (guide) => {
    const html = renderPage('/docs/', guide ? `#${guide}` : '');
    expect(html.match(/class="button compact page-copy-trigger\b/g)).toHaveLength(1);
    expect(html).toMatch(
      /class="docs-page-heading\b[^"]*"><h1[^>]*>[^<]+<\/h1>.*?>Copy page<\/button>/,
    );
  },
);

it('retains every code tab as a Markdown source, including hidden panels', () => {
  const html = renderPage('/docs/', '#install');
  for (const name of ['React', 'Vue', 'Svelte', 'Vanilla']) {
    expect(html).toContain(`data-markdown-heading="${name}"`);
  }
  expect(html).toContain('hidden=""');
});

it('documents shared icon props once instead of repeating them in Library', () => {
  const api = renderPage('/docs/', '#api');
  expect(api).toMatch(/<h1[^>]*>Icon API<\/h1>/);
  expect(api).toContain('<dt>trigger</dt>');
  expect(api).toContain('<dt>sound / volume</dt>');
  expect(api).toContain('0.45');
  expect(api).toContain('Playback');
  const icon = renderPage('/library/', '#volume');
  expect(icon).not.toContain('class="icon-props"');
  expect(icon).toMatch(/class="icon-grid\b/);
  expect(icon).not.toContain('class="page library-detail-page"');
});

it.skipIf(proIcons.length === 0)('keeps the browsing grid for a direct paid icon link', () => {
  const pro = renderPage('/library/', '#pro/crown');
  expect(pro).toMatch(/class="icon-grid\b/);
  expect(pro).toContain('aria-label="Search icons"');
  expect(pro).toContain('aria-label="Icon filters:');
  expect(pro).not.toContain('pro-stage-canvas');
});

it.each(guideEntries)(
  'identifies a directly opened %s guide in the collapsed mobile navigation',
  (id, guide) => {
    const html = renderPage('/docs/', `#${id}`);
    expect(html).toContain(`aria-label="Browse docs: ${guide.title.replaceAll('&', '&amp;')}"`);
    expect(html).toMatch(new RegExp(`href="#${id}" aria-current="page"`));
    expect(html).toContain('aria-label="Search icons and guides"');
    expect(html).not.toContain('role="dialog"');
  },
);

it('keeps Overview as the starting page and mobile sheets closed initially', () => {
  const docs = renderPage('/docs/', '');
  expect(docs).toContain('aria-label="Browse docs: Overview"');
  expect(docs).toMatch(/<h1[^>]*>Get started<\/h1>/);
  expect(docs).toContain('class="content-blur"');
  const library = renderPage('/library/', '');
  expect(library).toContain('aria-label="Icon filters: Filters"');
  expect(library).toContain('aria-label="Search icons"');
  expect(library).toMatch(/class="library-category-scroll\b/);
  expect(library).toContain('class="content-blur"');
  expect(library).toContain('aria-label="Scrollable categories"');
  expect(library).toMatch(/role="status" aria-live="polite" aria-atomic="true">\d+ icons shown/);
  expect(library).toContain('aria-label="Icon pages"');
  expect(library).toContain(`1–48 of ${129 + proIcons.length}`);
  expect(library).not.toContain('role="dialog"');
  expect(renderPage('/library/', '#bell')).toContain('aria-label="Icon filters:');
});
