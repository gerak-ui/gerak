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
import { getIcon, iconNames, iconStyles, type IconName, type IconStyle } from 'gerak-ui';
import { GerakIcon, type GerakHandle } from 'gerak-ui/react';
import {
  ChromeIcon,
  CodeMark,
  CommandPalette,
  ContentBlur,
  IconInspector,
  IconTile,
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
const targetPageSize = 48;
const categories = [...new Set([...freeCategories, ...proIcons.map((icon) => icon.category)])];

function measureColumns(container: HTMLElement | null) {
  if (!container) return 0;
  const tracks = getComputedStyle(container).gridTemplateColumns.trim();
  if (!tracks || tracks === 'none') return 0;
  return tracks.split(/\s+/).length;
}

function pageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}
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
  showColors = true,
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
  showColors?: boolean;
}) {
  const id = useId();
  const styleHandles = useRef<Partial<Record<IconStyle, GerakHandle | null>>>({});
  const filterButtonClass =
    'flex min-w-0 items-center gap-2 rounded-[7px] px-2 py-[6px] text-left text-[13px] text-muted hover:bg-soft hover:text-ink aria-[pressed=true]:bg-soft aria-[pressed=true]:text-ink motion-safe:transition-[background-color,color,transform] motion-safe:duration-150 motion-safe:ease-[var(--ease-out)] motion-safe:active:scale-[0.97] motion-safe:active:duration-[80ms]';
  return (
    <div className="library-filters grid gap-3 max-[580px]:grid-cols-1 min-[581px]:flex min-[581px]:min-h-0 min-[581px]:flex-1 min-[581px]:flex-col">
      {hasPro && (
        <div
          className="library-filter library-collection grid min-w-0 shrink-0 gap-[2px]"
          role="group"
          aria-labelledby={`${id}-tier`}
        >
          <h2 className="px-2 pb-1 text-[11px] font-semibold text-muted" id={`${id}-tier`}>
            Collection
          </h2>
          <div className="library-segmented grid grid-cols-3 gap-[2px] rounded-[8px] bg-soft p-[2px]">
            {tiers.map((value) => (
              <button
                key={value}
                type="button"
                className="flex items-center justify-center gap-1 rounded-[6px] px-1 py-[5px] text-xs text-muted hover:text-ink aria-[pressed=true]:bg-raised aria-[pressed=true]:text-ink aria-[pressed=true]:shadow-[0_1px_2px_color-mix(in_srgb,var(--ink)_8%,transparent)]"
                aria-pressed={tier === value}
                onClick={() => setTier(value)}
              >
                <span>{value}</span>
                <span className="category-count ml-0 shrink-0 whitespace-nowrap font-mono text-[11px] opacity-70">
                  {tierCount(value)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div
        className="library-filter library-style-filter grid min-w-0 shrink-0 gap-[2px]"
        role="group"
        aria-labelledby={`${id}-style`}
      >
        <h2 className="px-2 pb-1 text-[11px] font-semibold text-muted" id={`${id}-style`}>
          Style
        </h2>
        {iconStyles.map((value) => (
          <button
            key={value}
            type="button"
            className={filterButtonClass}
            aria-pressed={variant === value}
            onClick={() => {
              setVariant(value);
              styleHandles.current[value]?.play({ sound: false });
            }}
          >
            <GerakIcon
              ref={(node) => {
                styleHandles.current[value] = node;
              }}
              name="bell"
              size={15}
              variant={value}
              trigger="manual"
            />
            <span className="capitalize">{value}</span>
          </button>
        ))}
      </div>
      <div
        className="library-filter library-category-filter grid min-w-0 gap-[2px] max-[580px]:grid-cols-1 min-[581px]:flex min-[581px]:min-h-0 min-[581px]:flex-1 min-[581px]:flex-col"
        role="group"
        aria-labelledby={`${id}-category`}
      >
        <h2
          className="shrink-0 px-2 pb-1 text-[11px] font-semibold text-muted"
          id={`${id}-category`}
        >
          Category
        </h2>
        <ProgressiveBlur
          className="library-category-scroll min-[581px]:flex min-[581px]:min-h-0 min-[581px]:flex-1 min-[581px]:flex-col [--progressive-blur-inset:4px] [--progressive-blur-surface:var(--bg)]"
          contentClassName="library-category-list grid max-h-[260px] content-start gap-[2px] overflow-y-auto pr-[2px] pb-3 [scroll-padding-block:20px] [scrollbar-width:thin] min-[581px]:min-h-0 min-[581px]:flex-1 min-[581px]:max-h-none"
          contentProps={{ role: 'region', 'aria-label': 'Scrollable categories' }}
          focusable
        >
          {categories.map((value) => (
            <button
              key={value}
              type="button"
              className={filterButtonClass}
              title={value}
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
            >
              <span className="category-label min-w-0 flex-auto truncate">{value}</span>
              <span className="category-count ml-auto shrink-0 whitespace-nowrap font-mono text-[11px]">
                {categoryCount(value)}
              </span>
            </button>
          ))}
        </ProgressiveBlur>
      </div>
      <div
        className="library-filter mobile-size-filter hidden min-w-0 gap-[2px] max-[580px]:grid"
        role="group"
        aria-labelledby={`${id}-size`}
      >
        <h2 className="px-2 pb-1 text-[11px] font-semibold text-muted" id={`${id}-size`}>
          Size
        </h2>
        <div className="flex flex-wrap gap-1">
          {sizes.map((value) => (
            <button
              key={value}
              type="button"
              className={filterButtonClass}
              aria-pressed={size === value}
              onClick={() => setSize(value)}
            >
              {value} px
            </button>
          ))}
        </div>
      </div>
      {showColors && (
        <div className="library-colors [&>.button]:min-h-0 [&>.button]:w-full [&>.button]:justify-start [&>.button]:border-0 [&>.button]:bg-soft [&>.button]:px-2 [&>.button]:py-[6px] [&>.button]:text-[13px] [&>.button]:text-muted [&>.button_svg:last-child]:ml-auto">
          {colors}
        </div>
      )}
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
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(targetPageSize);
  const hasPro = proIcons.length > 0;
  useLayoutEffect(() => {
    const container = grid.current;
    if (!container) return;
    const sync = () => {
      const columns = measureColumns(container);
      if (!columns) return;
      const nextSize = Math.ceil(targetPageSize / columns) * columns;
      setPageSize((current) => (current === nextSize ? current : nextSize));
    };
    sync();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(sync);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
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

  const filters = (showColors = true) => (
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
      showColors={showColors}
    />
  );
  const resultCount = freeNames.length + visiblePro.length;
  const totalPages = Math.max(1, Math.ceil(resultCount / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(resultCount, startIndex + pageSize);
  const shownFree = freeNames.slice(
    Math.min(startIndex, freeNames.length),
    Math.min(endIndex, freeNames.length),
  );
  const proStart = Math.max(0, startIndex - freeNames.length);
  const proEnd = Math.max(0, endIndex - freeNames.length);
  const shownPro = visiblePro.slice(proStart, proEnd);

  useEffect(() => {
    setPage(1);
  }, [query, tier, category]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey || inspecting) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      searchInput.current?.focus();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspecting]);

  function resetFilters() {
    setTier('All');
    setCategory('All');
    setVariant('duotone');
    setSize(32);
  }

  function goToPage(nextPage: number) {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === currentPage) return;
    setPage(clamped);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
  }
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
    <main
      ref={browsing}
      className="page library-page library-browse mx-auto grid w-[min(1152px,calc(100%-56px))] flex-1 grid-cols-[220px_minmax(0,1fr)] items-start gap-[clamp(16px,2vw,24px)] pt-[29px] max-[580px]:grid-cols-1 max-[580px]:content-start max-[580px]:gap-4 max-[580px]:pt-[25px]"
      id="main"
      tabIndex={-1}
    >
      {!selected && !selectedPro && <CommandPalette context="library" shortcutOnly />}
      <>
        <PageSidebar
          className="library-sidebar max-[580px]:hidden [&_.page-sidebar-content]:flex [&_.page-sidebar-content]:flex-col [&_.page-sidebar-content]:overflow-hidden"
          label="Icon filters"
          footer={
            <div className="library-colors shrink-0 border-t border-line pt-3 [&>.button]:min-h-0 [&>.button]:w-full [&>.button]:justify-start [&>.button]:border-0 [&>.button]:bg-soft [&>.button]:px-2 [&>.button]:py-[6px] [&>.button]:text-[13px] [&>.button]:text-muted [&>.button_svg:last-child]:ml-auto">
              {colors(freeNames[0] ?? 'bell')}
            </div>
          }
        >
          {filters(false)}
        </PageSidebar>
        <section className="library-content min-w-0 pb-[29px]" aria-labelledby="library-title">
          <ContentBlur />
          <h1 className="sr-only" id="library-title">
            Icon library
          </h1>
          <div className="library-top sticky top-[calc(64px+env(safe-area-inset-top,0px))] z-10 -mx-1 -mt-2 mb-3 flex flex-wrap items-center gap-2 bg-bg/92 px-1 py-2 backdrop-blur-sm">
            <label className="search flex min-h-8 min-w-0 flex-1 items-center gap-[7px] rounded-[8px] border border-line bg-raised px-[9px] text-muted focus-within:border-accent focus-within:shadow-[0_0_0_3px_rgb(0_178_255/22%)] max-[580px]:min-h-11 motion-safe:transition-[border-color,box-shadow] motion-safe:duration-150 motion-safe:ease-[var(--ease-out)] [&_svg]:flex-none">
              <ChromeIcon name="search" />
              <input
                ref={searchInput}
                className="w-full min-w-0 py-[5px] text-[13px] text-ink outline-none [&::-webkit-search-cancel-button]:hidden"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search icons"
                placeholder="e.g. bell, crown"
              />
              {query ? (
                <button
                  type="button"
                  className="grid size-5 flex-none place-items-center rounded-full text-muted hover:bg-soft hover:text-ink"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery('');
                    searchInput.current?.focus();
                  }}
                >
                  <ChromeIcon name="close" size={12} />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="pointer-events-none hidden h-[18px] min-w-[18px] flex-none place-items-center rounded-[4px] border border-line bg-soft px-1 font-mono text-[10px] text-muted sm:grid"
                >
                  /
                </kbd>
              )}
            </label>
            {activeFilters > 0 && (
              <button
                type="button"
                className="button compact whitespace-nowrap text-muted hover:text-ink max-[580px]:hidden"
                onClick={resetFilters}
              >
                Reset
              </button>
            )}
            <MobileSheet
              title="Icon filters"
              label={filterLabel}
              icon="gear"
              footer={(close) => (
                <button
                  type="button"
                  className="button strong mobile-sheet-done min-h-11 w-full justify-center"
                  onClick={close}
                >
                  Show {resultCount} {resultCount === 1 ? 'icon' : 'icons'}
                </button>
              )}
            >
              {() => filters(true)}
            </MobileSheet>
            <Menu.Root>
              <Menu.Trigger
                className="button compact library-size whitespace-nowrap max-[580px]:hidden"
                aria-label={`Icon size: ${size} px`}
              >
                {size} px <ChromeIcon name="chevron" size={12} />
              </Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner sideOffset={5} align="end" className="color-positioner z-40">
                  <Menu.Popup className="page-menu min-w-[172px] rounded-[8px] border border-edge bg-raised p-1 shadow-[0_8px_24px_#0002]">
                    <Menu.RadioGroup
                      value={String(size)}
                      onValueChange={(value) => setSize(Number(value))}
                    >
                      {sizes.map((value) => (
                        <Menu.RadioItem
                          className="block cursor-pointer rounded-[5px] px-2 py-[6px] text-xs data-[highlighted]:bg-soft aria-[checked=true]:bg-soft"
                          value={String(value)}
                          key={value}
                        >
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
            <>
              <div
                ref={grid}
                className="icon-grid grid grid-cols-[repeat(auto-fill,minmax(90px,1fr))] gap-3 [&_.icon-card]:[contain-intrinsic-size:auto_116px] [&_.icon-card]:[content-visibility:auto] [&_.tile-trigger]:aspect-[1.08]"
              >
                {shownFree.map((name) => (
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
                {shownPro.map((entry) => (
                  <ProIconTile
                    key={`pro-${entry.id}`}
                    entry={entry}
                    size={size}
                    onInspect={(event) => inspect(event, `pro/${entry.id}`)}
                  />
                ))}
              </div>
              {totalPages > 1 && (
                <nav
                  className="library-pagination mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 max-[580px]:flex-col max-[580px]:items-center max-[580px]:gap-2.5"
                  aria-label="Icon pages"
                >
                  <span className="font-mono text-xs text-muted">
                    {startIndex + 1}–{endIndex} of {resultCount}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      className="button compact disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={currentPage <= 1}
                      onClick={() => goToPage(currentPage - 1)}
                    >
                      Prev
                    </button>
                    {pageNumbers(currentPage, totalPages).map((entry, index) =>
                      entry === 'ellipsis' ? (
                        <span
                          key={`ellipsis-${index}`}
                          className="px-1.5 text-xs text-muted"
                          aria-hidden="true"
                        >
                          …
                        </span>
                      ) : (
                        <button
                          key={entry}
                          type="button"
                          aria-current={entry === currentPage ? 'page' : undefined}
                          className={`min-h-8 min-w-8 rounded-[8px] border px-2 text-xs font-medium transition-colors ${
                            entry === currentPage
                              ? 'border-line bg-soft font-semibold text-ink'
                              : 'border-transparent text-muted hover:bg-soft hover:text-ink'
                          }`}
                          onClick={() => goToPage(entry)}
                        >
                          {entry}
                        </button>
                      ),
                    )}
                    <button
                      type="button"
                      className="button compact disabled:cursor-not-allowed disabled:opacity-40"
                      disabled={currentPage >= totalPages}
                      onClick={() => goToPage(currentPage + 1)}
                    >
                      Next
                    </button>
                  </div>
                </nav>
              )}
            </>
          ) : (
            <div className="library-empty flex min-w-0 items-center justify-center gap-2 whitespace-nowrap px-3 py-8 text-[13px] text-muted">
              <span className="min-w-0 truncate">
                {trimmedQuery
                  ? `No icons matching “${trimmedQuery}”.`
                  : 'No icons in this category.'}
              </span>
              <button
                className="empty-clear min-h-6 flex-none rounded-[4px] text-ink underline underline-offset-[3px]"
                type="button"
                onClick={clearSearch}
              >
                Clear
              </button>
            </div>
          )}
        </section>
      </>
      {inspector}
    </main>
  );
}
