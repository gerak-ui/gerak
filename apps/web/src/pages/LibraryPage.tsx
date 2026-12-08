import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Menu } from '@base-ui/react/menu';
import { getIcon, iconNames, iconStyles, type IconName, type IconStyle } from 'gerak';
import { GerakIcon } from 'gerak/react';
import {
  ChromeIcon,
  CodeMark,
  Colophon,
  CommandPalette,
  ContentBlur,
  IconInspector,
  IconTile,
  MobileColophon,
  MobileSheet,
  PageSidebar,
  ProgressiveBlur,
  ProIconTile,
} from '@/components/ui';
import { categories as freeCategories, iconCategories, searchIcons } from '@/data/library';
import { getProIcon, proIcons, searchProIcons } from '@/data/proCatalog';
import type { Colors } from '@/data/signature';
import { isPlainActivation } from '@/utils/events';
import { docsLocation } from '@/utils/routes';

const sizes = [20, 24, 32, 40];
const categories = [...new Set([...freeCategories, ...proIcons.map((icon) => icon.category)])];
const tiers = ['All', 'Free', 'Pro'] as const;
const getProRoute = () => {
  const match = /^#pro\/([^/]+)/.exec(location.hash);
  return match ? getProIcon(match[1]) : undefined;
};
const getRoute = () => ({ ...docsLocation(location.hash, iconNames, []), pro: getProRoute() });

function LibraryFilters({
  hasPro,
  tier,
  setTier,
  tierCount,
  categoryCount,
  variant,
  setVariant,
  category,
  setCategory,
  size,
  setSize,
  colors,
}: {
  hasPro: boolean;
  tier: (typeof tiers)[number];
  setTier: (value: (typeof tiers)[number]) => void;
  tierCount: (value: (typeof tiers)[number]) => number;
  categoryCount: (value: (typeof categories)[number]) => number;
  variant: IconStyle;
  setVariant: (value: IconStyle) => void;
  category: (typeof categories)[number];
  setCategory: (value: (typeof categories)[number]) => void;
  size: number;
  setSize: (value: number) => void;
  colors: ReactNode;
}) {
  const id = useId();
  return (
    <div className="library-filters">
      {hasPro && (
        <div
          className="library-filter library-collection"
          role="group"
          aria-labelledby={`${id}-tier`}
        >
          <h2 id={`${id}-tier`}>Collection</h2>
          <div className="library-segmented">
            {tiers.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={tier === value}
                onClick={() => setTier(value)}
              >
                <span>{value}</span>
                <span className="category-count">{tierCount(value)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div
        className="library-filter library-style-filter"
        role="group"
        aria-labelledby={`${id}-style`}
      >
        <h2 id={`${id}-style`}>Style</h2>
        {iconStyles.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
          >
            <GerakIcon name="bell" size={15} variant={value} trigger="manual" />
            <span>{value}</span>
          </button>
        ))}
      </div>
      <div
        className="library-filter library-category-filter"
        role="group"
        aria-labelledby={`${id}-category`}
      >
        <h2 id={`${id}-category`}>Category</h2>
        <ProgressiveBlur
          className="library-category-scroll"
          contentClassName="library-category-list"
          contentProps={{ role: 'region', 'aria-label': 'Scrollable categories' }}
          focusable
        >
          {categories.map((value) => (
            <button
              key={value}
              type="button"
              title={value}
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
            >
              <span className="category-label">{value}</span>
              <span className="category-count">{categoryCount(value)}</span>
            </button>
          ))}
        </ProgressiveBlur>
      </div>
      <div
        className="library-filter mobile-size-filter"
        role="group"
        aria-labelledby={`${id}-size`}
      >
        <h2 id={`${id}-size`}>Size</h2>
        <div>
          {sizes.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={size === value}
              onClick={() => setSize(value)}
            >
              {value} px
            </button>
          ))}
        </div>
      </div>
      <div className="library-colors">{colors}</div>
    </div>
  );
}

export function LibraryPage({
  audible,
  colorsFor,
  colors,
}: {
  audible: boolean;
  colorsFor: (name: IconName) => Colors;
  colors: (name: IconName) => ReactNode;
}) {
  const [route, setRoute] = useState(getRoute);
  const selectedPro = route.pro;
  const previouslyInspecting = useRef(false);
  const inspecting = Boolean(selectedPro || iconNames.includes(route.page as IconName));
  const browsing = useRef<HTMLElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const tilePositions = useRef(new Map<Element, { left: number; top: number }>());
  const tileMotions = useRef(new WeakMap<Element, Animation>());
  const inspectorTrigger = useRef<HTMLElement | null>(null);
  const skipNavigation = useRef(false);
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  const [variant, setVariant] = useState<IconStyle>('duotone');
  const [size, setSize] = useState(32);
  const [tier, setTier] = useState<(typeof tiers)[number]>('All');
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  const hasPro = proIcons.length > 0;
  useLayoutEffect(() => {
    const container = grid.current;
    const tiles = Array.from(container?.children ?? []);
    const next = new Map<Element, { left: number; top: number }>();
    const origin = container?.getBoundingClientRect();
    const animate = matchMedia('(prefers-reduced-motion: no-preference)').matches;
    for (const tile of tiles) {
      tileMotions.current.get(tile)?.cancel();
      const rect = tile.getBoundingClientRect();
      const previous = tilePositions.current.get(tile);
      const position = {
        left: rect.left - (origin?.left ?? 0),
        top: rect.top - (origin?.top ?? 0),
      };
      next.set(tile, position);
      if (!animate || !previous || !(tile instanceof HTMLElement)) continue;
      const x = previous.left - position.left;
      const y = previous.top - position.top;
      if (Math.abs(x) < 1 && Math.abs(y) < 1) continue;
      const motion = tile.animate(
        [{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }],
        {
          duration: 200,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
      );
      tileMotions.current.set(tile, motion);
    }
    tilePositions.current = next;
  }, [query, tier, category]);
  const matches = searchIcons(query);
  const freeNames =
    tier === 'Pro'
      ? []
      : matches.filter((name) => category === 'All' || iconCategories[name] === category);
  const proMatches = hasPro && tier !== 'Free' ? searchProIcons(query) : [];
  const visiblePro = proMatches.filter(
    (entry) => category === 'All' || entry.category === category,
  );
  const selected = selectedPro ? undefined : iconNames.find((name) => name === route.page);
  const categoryCount = (value: (typeof categories)[number]) => {
    const freeCount =
      tier === 'Pro'
        ? 0
        : iconNames.filter((name) => value === 'All' || iconCategories[name] === value).length;
    const proCount =
      !hasPro || tier === 'Free'
        ? 0
        : proIcons.filter((entry) => value === 'All' || entry.category === value).length;
    return freeCount + proCount;
  };
  const tierCount = (value: (typeof tiers)[number]) =>
    value === 'Free'
      ? iconNames.length
      : value === 'Pro'
        ? proIcons.length
        : iconNames.length + proIcons.length;
  useEffect(() => {
    const update = () => setRoute(getRoute());
    const skip = (event: globalThis.MouseEvent) => {
      if (!isPlainActivation(event)) return;
      if (event.target instanceof Element && event.target.closest('a[href="#main"]'))
        skipNavigation.current = true;
    };
    window.addEventListener('hashchange', update);
    window.addEventListener('popstate', update);
    document.addEventListener('click', skip);
    return () => {
      window.removeEventListener('hashchange', update);
      window.removeEventListener('popstate', update);
      document.removeEventListener('click', skip);
    };
  }, []);
  useEffect(() => {
    document.title = selectedPro
      ? `${selectedPro.name} (Pro) | Gerak`
      : selected
        ? `${getIcon(selected).name} | Gerak`
        : 'Icon library | Gerak';
  }, [route, selected, selectedPro]);

  useLayoutEffect(() => {
    if (inspecting && !previouslyInspecting.current) {
      skipNavigation.current = false;
    }
    if (!inspecting && previouslyInspecting.current) {
      // An explicit skip link targets main; dismissal back to #main targets the opener.
      if (skipNavigation.current) browsing.current?.focus({ preventScroll: true });
      else {
        const target = inspectorTrigger.current?.isConnected
          ? inspectorTrigger.current
          : searchInput.current;
        target?.focus({ preventScroll: true });
      }
    }
    previouslyInspecting.current = inspecting;
  }, [inspecting]);

  function inspect(event: MouseEvent<HTMLAnchorElement>, name: string) {
    if (!isPlainActivation(event)) return;
    event.preventDefault();
    event.stopPropagation();
    inspectorTrigger.current = event.currentTarget;
    const href = `${location.pathname}${location.search}#${name}`;
    if (inspecting) history.replaceState(history.state, '', href);
    else history.pushState({ ...history.state, gerakInspector: true }, '', href);
    setRoute(getRoute());
  }

  function closeInspector() {
    if (history.state?.gerakInspector) history.back();
    else {
      // A direct link has no Library entry to go back to. Close in place instead
      // of navigating away from the site or adding an extra history entry.
      history.replaceState(history.state, '', location.pathname + location.search);
      setRoute(getRoute());
    }
  }

  function clearSearch() {
    setTier('All');
    setCategory('All');
    setQuery('');
    searchInput.current?.focus();
  }

  const filters = () => (
    <LibraryFilters
      hasPro={hasPro}
      tier={tier}
      setTier={setTier}
      tierCount={tierCount}
      categoryCount={categoryCount}
      variant={variant}
      setVariant={setVariant}
      category={category}
      setCategory={setCategory}
      size={size}
      setSize={setSize}
      colors={colors(freeNames[0] ?? 'bell')}
    />
  );
  const resultCount = freeNames.length + visiblePro.length;
  const activeFilters =
    Number(tier !== 'All') +
    Number(category !== 'All') +
    Number(variant !== 'duotone') +
    Number(size !== 32);
  const filterLabel = activeFilters ? `Filters · ${activeFilters}` : 'Filters';
  const inspector = (
    <IconInspector
      name={selected}
      proEntry={selectedPro}
      audible={audible}
      initialVariant={variant}
      initialSize={size}
      colors={colorsFor(selected ?? 'bell')}
      section={route.section}
      onClose={closeInspector}
    />
  );

  return (
    <main ref={browsing} className="page library-page library-browse" id="main" tabIndex={-1}>
      {!selected && !selectedPro && <CommandPalette context="library" shortcutOnly />}
      <>
        <PageSidebar className="library-sidebar" label="Icon filters" footer={<Colophon sidebar />}>
          {filters()}
        </PageSidebar>
        <section className="library-content" aria-labelledby="library-title">
          <ContentBlur />
          <h1 className="sr-only" id="library-title">
            Icon library
          </h1>
          <div className="library-top">
            <label className="search">
              <ChromeIcon name="search" />
              <input
                ref={searchInput}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search icons"
                placeholder="e.g. bell, crown"
              />
            </label>
            <MobileSheet
              title="Icon filters"
              label={filterLabel}
              icon="gear"
              footer={(close) => (
                <button type="button" className="button strong mobile-sheet-done" onClick={close}>
                  Show {resultCount} {resultCount === 1 ? 'icon' : 'icons'}
                </button>
              )}
            >
              {filters}
            </MobileSheet>
            <Menu.Root>
              <Menu.Trigger
                className="button compact library-size"
                aria-label={`Icon size: ${size} px`}
              >
                {size} px <ChromeIcon name="chevron" size={12} />
              </Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner sideOffset={5} align="end" className="color-positioner">
                  <Menu.Popup className="page-menu">
                    <Menu.RadioGroup
                      value={String(size)}
                      onValueChange={(value) => setSize(Number(value))}
                    >
                      {sizes.map((value) => (
                        <Menu.RadioItem value={String(value)} key={value}>
                          {value} px
                        </Menu.RadioItem>
                      ))}
                    </Menu.RadioGroup>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          </div>
          <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
            {resultCount === 0
              ? trimmedQuery
                ? `No icons matching ${trimmedQuery}.`
                : 'No icons in this category.'
              : `${resultCount} ${resultCount === 1 ? 'icon' : 'icons'} shown.`}
          </p>
          {freeNames.length || visiblePro.length ? (
            <div ref={grid} className="icon-grid">
              {freeNames.map((name) => (
                <IconTile
                  key={name}
                  name={name}
                  size={size}
                  variant={variant}
                  colors={colorsFor(name)}
                  labelHref={`${location.pathname}${location.search ?? ''}#${name}`}
                  onInspect={(event) => inspect(event, name)}
                  inspect={
                    <a
                      className="button compact tile-inspect"
                      href={`${location.pathname}${location.search ?? ''}#${name}`}
                      aria-label={`Inspect ${getIcon(name).name}`}
                      data-inspector-key={name}
                      onClick={(event) => inspect(event, name)}
                    >
                      <CodeMark size={14} />
                    </a>
                  }
                />
              ))}
              {visiblePro.map((entry) => (
                <ProIconTile
                  key={`pro-${entry.id}`}
                  entry={entry}
                  size={size}
                  onInspect={(event) => inspect(event, `pro/${entry.id}`)}
                />
              ))}
            </div>
          ) : (
            <div className="library-empty">
              <span>
                {trimmedQuery
                  ? `No icons matching “${trimmedQuery}”.`
                  : 'No icons in this category.'}
              </span>
              <button className="empty-clear" type="button" onClick={clearSearch}>
                Clear
              </button>
            </div>
          )}
        </section>
        <MobileColophon />
      </>
      {inspector}
    </main>
  );
}
