const sections = ['preview', 'code', 'props'] as const;
const aliases = new Map([
  ['colors', 'styles'],
  ['registry', 'shadcn'],
  ['contribute', 'custom'],
]);

export function docsLocation(hash: string, icons: readonly string[], guides: readonly string[]) {
  const [page, anchor, extra] = hash.slice(1).split('/');
  if (icons.includes(page)) {
    return {
      page,
      section: extra === undefined ? sections.find((section) => section === anchor) : undefined,
    };
  }
  const guide = aliases.get(page) ?? page;
  return { page: guides.includes(guide) ? guide : 'overview', section: undefined };
}

export function iconHref(name: string, section?: string) {
  return `/library/#${name}${section ? `/${section}` : ''}`;
}

export function scrollToIconSection(section: string, smooth: boolean) {
  document.getElementById(section)?.scrollIntoView({
    behavior:
      smooth && matchMedia('(prefers-reduced-motion: no-preference)').matches
        ? 'smooth'
        : 'instant',
  });
}
