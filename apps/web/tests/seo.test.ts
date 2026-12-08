import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { pages, renderRobots, renderSeo, renderSitemap, siteUrl } from '../seo';

const shell = '<html><head><!--seo:start--><!--seo:end--></head><body>app</body></html>';

it.each(Object.entries(pages))('renders crawler-readable metadata for %s', (path, page) => {
  const html = renderSeo(shell, path);
  expect(html).toContain(`<title>${page.title}</title>`);
  expect(html).toContain(`name="description" content="${page.description}"`);
  expect(html).toContain(`rel="canonical" href="${siteUrl}${path}"`);
  expect(html).toContain(`property="og:url" content="${siteUrl}${path}"`);
  expect(html).toContain(`property="og:title" content="${page.title}"`);
  expect(html).toContain('name="twitter:card" content="summary_large_image"');
  expect(html).toContain(`property="og:image" content="${siteUrl}/social-card.png"`);
  expect(html).toContain(`name="twitter:image" content="${siteUrl}/social-card.png"`);
  expect(renderSeo(shell, `${path}index.html`)).toBe(html);
  expect(renderSeo(shell, `${path}?from=share#preview`)).toBe(html);
  // Regenerating the docs head must replace rather than duplicate the homepage metadata.
  expect(renderSeo(renderSeo(shell, '/'), path)).toBe(html);
});

it('fails new entries without metadata or a head marker rather than silently shipping defaults', () => {
  expect(() => renderSeo(shell, '/missing/')).toThrow('Missing SEO metadata');
  expect(() => renderSeo('<head></head>', '/')).toThrow('Missing SEO head marker');
});

it('keeps the sitemap and robots file aligned with the canonical routes', () => {
  const sitemap = renderSitemap();
  for (const path of Object.keys(pages)) expect(sitemap).toContain(`<loc>${siteUrl}${path}</loc>`);
  expect(sitemap.match(/<loc>/g)).toHaveLength(Object.keys(pages).length);
  expect(renderRobots()).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
});

it('ships real PNG share and app icons at the advertised dimensions', () => {
  for (const [name, width, height] of [
    ['social-card', 1200, 630],
    ['icon-192', 192, 192],
    ['icon-512', 512, 512],
  ] as const) {
    const png = readFileSync(new URL(`../public/${name}.png`, import.meta.url));
    expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([width, height]);
  }
});
