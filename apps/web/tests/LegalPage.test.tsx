/// <reference types="node" />

import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, expect, it, vi } from 'vitest';
import { App } from '../src/App';
import { renderSeo } from '../seo';

afterEach(() => vi.unstubAllGlobals());

it.each([
  ['privacy', 'Privacy', 'Merchant of Record'],
  ['terms', 'Terms', 'Refunds'],
  ['license', 'License', 'MIT License'],
])('loads the %s page with its own entry and shared chrome', (slug, title, policy) => {
  const entry = readFileSync(new URL(`../${slug}/index.html`, import.meta.url), 'utf8');
  expect(renderSeo(entry, `/${slug}/`)).toContain(`<title>${title} | Gerak</title>`);
  for (const pathname of [`/${slug}/`, `/${slug}`]) {
    vi.stubGlobal('location', { pathname, hash: '' });
    const page = renderToStaticMarkup(<App />);
    expect(page).toContain('aria-label="Main navigation"');
    expect(page).toMatch(new RegExp(`<h1 id="legal-title"[^>]*>${title}</h1>`));
    expect(page).toContain(policy);
    expect(page).toMatch(/class="colophon colophon-centered\b/);
  }
});
