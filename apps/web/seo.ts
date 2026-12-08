// Shared by every static entry, including the generated documentation page.
export const siteUrl = 'https://gerak.dendiaa.com';
export const siteDescription =
  'Free animated SVG icons for React, Vue, Svelte, and the web. Customize colors, choose from three styles, and add optional sound.';
export const pages = {
  '/': { title: 'Icons in motion. | Gerak', description: siteDescription },
  '/library/': {
    title: 'Icon library | Gerak',
    description:
      'Explore Gerak’s animated SVG icons. Try three styles, customize the colors, and copy the code.',
  },
  '/docs/': {
    title: 'Documentation | Gerak',
    description:
      'Install Gerak and use animated SVG icons in React, Vue, Svelte, and vanilla JavaScript.',
  },
  '/privacy/': {
    title: 'Privacy | Gerak',
    description: 'How Gerak handles site preferences and purchase information.',
  },
  '/terms/': {
    title: 'Terms | Gerak',
    description: 'Gerak’s terms for using the site and buying @gerak/pro.',
  },
  '/license/': {
    title: 'License | Gerak',
    description: 'The licenses for Gerak Core and @gerak/pro.',
  },
} as const;

export type PagePath = keyof typeof pages;
const escape = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

export function renderSeo(html: string, path: string) {
  const route = new URL(path, siteUrl).pathname
    .replace(/index\.html$/, '')
    .replace(/\/?$/, '/') as PagePath;
  const page = pages[route];
  if (!page) throw new Error(`Missing SEO metadata for ${path}`);
  const meta = (attribute: 'name' | 'property', name: string, content: string) =>
    `<meta ${attribute}="${name}" content="${escape(content)}" />`;
  const image = `${siteUrl}/social-card.png`;
  const tags = [
    `<title>${escape(page.title)}</title>`,
    meta('name', 'description', page.description),
    `<link rel="canonical" href="${siteUrl}${route}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'Gerak'),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:url', `${siteUrl}${route}`),
    meta('property', 'og:image', image),
    meta('property', 'og:image:type', 'image/png'),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', 'Gerak — Icons in motion.'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', page.title),
    meta('name', 'twitter:description', page.description),
    meta('name', 'twitter:image', image),
    meta('name', 'twitter:image:alt', 'Gerak — Icons in motion.'),
    '<link rel="icon" href="/favicon.svg?v=gerak" type="image/svg+xml" />',
    '<link rel="icon" href="/favicon.ico?v=gerak" sizes="16x16 32x32 48x48" />',
    '<link rel="apple-touch-icon" href="/icon-192.png?v=gerak" />',
    '<link rel="manifest" href="/manifest.webmanifest?v=gerak" crossorigin="use-credentials" />',
  ];
  const marker = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
  if (!marker.test(html)) throw new Error(`Missing SEO head marker for ${path}`);
  return html.replace(marker, `<!--seo:start-->\n    ${tags.join('\n    ')}\n    <!--seo:end-->`);
}

export function renderSitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages)
  .map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`)
  .join('\n')}
</urlset>
`;
}

export function renderRobots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}
