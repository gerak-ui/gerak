import { describe, expect, it, vi } from 'vitest';
import { docsLocation, iconHref, scrollToIconSection } from '../src/utils/routes';

describe('docs links on a static route', () => {
  const route = (hash: string) => docsLocation(hash, ['bell', 'bookmark'], ['install', 'sound']);
  it('preserves guide aliases and canonical icon deep links', () => {
    for (const [old, page] of [
      ['colors', 'styles'],
      ['registry', 'shadcn'],
      ['contribute', 'custom'],
    ]) {
      expect(docsLocation(`#${old}`, [], ['styles', 'shadcn', 'custom'])).toEqual({
        page,
        section: undefined,
      });
    }
    const { page, section } = route('#bell/code');
    expect(iconHref(page, section)).toBe('/library/#bell/code');
  });
  it('resolves direct icon and guide routes', () => {
    expect(route('#bookmark')).toEqual({ page: 'bookmark', section: undefined });
    expect(route('#install')).toEqual({ page: 'install', section: undefined });
  });
  it('limits anchors to known sections of an icon', () => {
    expect(route('#bell/props')).toEqual({ page: 'bell', section: 'props' });
    expect(route('#bell/props/extra')).toEqual({ page: 'bell', section: undefined });
    expect(route('#sound/props')).toEqual({ page: 'sound', section: undefined });
    expect(route('#__proto__/code')).toEqual({ page: 'overview', section: undefined });
    expect(route('')).toEqual({ page: 'overview', section: undefined });
  });
});

it.each([
  [true, true, 'smooth'],
  [true, false, 'instant'],
  [false, true, 'instant'],
] as const)(
  'scrolls an icon section with smooth=%s and motion allowed=%s',
  (smooth, motionAllowed, behavior) => {
    const scrollIntoView = vi.fn();
    const getElementById = vi.fn(() => ({ scrollIntoView }));
    vi.stubGlobal('document', { getElementById });
    vi.stubGlobal('matchMedia', () => ({ matches: motionAllowed }));
    try {
      scrollToIconSection('code', smooth);
      expect(getElementById).toHaveBeenCalledWith('code');
      expect(scrollIntoView).toHaveBeenCalledWith({ behavior });
    } finally {
      vi.unstubAllGlobals();
    }
  },
);
