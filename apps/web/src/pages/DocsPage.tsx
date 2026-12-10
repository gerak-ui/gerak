import { useEffect, useState } from 'react';
import { getIcon, iconNames } from 'gerak';
import { GuideContent } from '@/components/docs/DocsGuides';
import {
  Colophon,
  CommandPalette,
  ContentBlur,
  CopyPage,
  MobileColophon,
  MobileSheet,
  PageSidebar,
  TryIcon,
} from '@/components/ui';
import { guideEntries, guides, type Guide } from '@/data/guideCatalog';
import { docsLocation, iconHref } from '@/utils/routes';

const intro = 'Add a Gerak icon to your app. Click to play it, with or without sound.';

function DocsNavigation({ guide, onNavigate }: { guide?: Guide; onNavigate?: () => void }) {
  const linkClass =
    'block rounded-[6px] px-[7px] py-[5px] text-[13px] text-muted hover:text-ink aria-[current=page]:bg-soft aria-[current=page]:font-[590] aria-[current=page]:text-ink';
  return (
    <nav className="docs-navigation" aria-label="Documentation">
      <a
        className={linkClass}
        href="#overview"
        aria-current={!guide ? 'page' : undefined}
        onClick={onNavigate}
      >
        Overview
      </a>
      <h2 className="mt-[15px] mb-1 px-[7px] text-[11px] font-[610] text-muted">Guides</h2>
      {guideEntries.map(([id, entry]) => (
        <a
          key={id}
          className={linkClass}
          href={`#${id}`}
          aria-current={guide === id ? 'page' : undefined}
          onClick={onNavigate}
        >
          {entry.title}
        </a>
      ))}
    </nav>
  );
}

function Overview() {
  return (
    <>
      <div className="docs-page-heading flex flex-wrap items-center justify-between gap-x-[10px] gap-y-1">
        <h1 className="m-0 text-[clamp(33px,5vw,52px)] leading-[1.08] font-[635] tracking-[-0.06em]">
          Get started
        </h1>
        <CopyPage path="/docs/" prompt="Help me get started with Gerak." />
      </div>
      <p className="docs-intro mb-[23px]">{intro}</p>
      <section className="docs-overview-section" aria-labelledby="overview-guides">
        <h2 className="mb-3" id="overview-guides">
          Guides
        </h2>
        <div className="guide-cards grid grid-cols-2 gap-2.5 max-[580px]:grid-cols-1">
          {guideEntries.map(([id, guide]) => (
            <div
              className="guide-card flex min-w-0 flex-wrap items-center gap-3 rounded-[10px] border border-line bg-panel p-3 transition-colors duration-150 hover:border-edge"
              key={id}
            >
              <TryIcon
                name={guide.icon}
                size={22}
                className="guide-play grid h-[38px] w-[34px] place-items-center rounded-[7px] border border-line bg-raised [--gerak-surface:var(--raised)] hover:bg-soft active:bg-soft motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[0.97] motion-safe:active:duration-[80ms]"
                label={`Play ${getIcon(guide.icon).name}`}
              />
              <a
                className="grid min-w-0 flex-[1_1_100px] gap-[2px] rounded-[3px] motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[0.97] motion-safe:active:duration-[80ms]"
                href={`#${id}`}
                data-markdown="card"
              >
                <strong className="text-[13px] font-semibold">{guide.title}</strong>
                <span className="text-xs text-muted">{guide.summary}</span>
              </a>
            </div>
          ))}
          <div className="guide-card flex min-w-0 flex-wrap items-center gap-3 rounded-[10px] border border-line bg-panel p-3 transition-colors duration-150 hover:border-edge">
            <TryIcon
              name="toggle"
              size={22}
              className="guide-play grid h-[38px] w-[34px] place-items-center rounded-[7px] border border-line bg-raised [--gerak-surface:var(--raised)] hover:bg-soft active:bg-soft motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[0.97] motion-safe:active:duration-[80ms]"
            />
            <a
              className="grid min-w-0 flex-[1_1_100px] gap-[2px] rounded-[3px] motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[0.97] motion-safe:active:duration-[80ms]"
              href="/library/"
              data-markdown="card"
            >
              <strong className="text-[13px] font-semibold">
                Icon library <span className="docs-link-arrow">→</span>
              </strong>
              <span className="text-xs text-muted">
                Try icons, change their colors, and copy the code.
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export function DocsPage({ audible }: { audible: boolean }) {
  const [route, setRoute] = useState(() =>
    docsLocation(location.hash, iconNames, Object.keys(guides)),
  );
  const iconName = iconNames.find((name) => name === route.page);
  const guide = Object.hasOwn(guides, route.page) ? (route.page as Guide) : undefined;
  useEffect(() => {
    function onHash() {
      setRoute(docsLocation(location.hash, iconNames, Object.keys(guides)));
    }
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => {
    if (iconName) location.replace(iconHref(iconName, route.section));
    else if (route.page !== 'overview' || location.hash !== '#main')
      window.scrollTo({ top: 0, behavior: 'instant' });
  }, [iconName, route]);
  useEffect(() => {
    document.title = `${guide ? guides[guide].title : 'Documentation'} | Gerak`;
  }, [guide]);
  return (
    <main
      className="page docs mx-auto grid w-[min(1152px,calc(100%-56px))] grid-cols-[220px_minmax(0,1fr)] items-start gap-[clamp(16px,2vw,24px)] pt-[29px] min-[941px]:grid-cols-[220px_minmax(0,1fr)_clamp(130px,13vw,165px)] max-[580px]:grid-cols-1 max-[580px]:gap-4 max-[580px]:pt-[25px]"
      id="main"
    >
      <PageSidebar
        className="docs-sidebar max-[580px]:border-b max-[580px]:border-line max-[580px]:pb-3 [&_.command-trigger]:mb-3 [&_.command-trigger]:w-full [&_.command-trigger]:text-left [&_.docs-navigation]:mb-5 max-[580px]:[&_.docs-navigation]:hidden"
        label="Documentation"
        footer={<Colophon sidebar />}
      >
        <div className="docs-toolbar max-[580px]:flex max-[580px]:items-center max-[580px]:gap-2 max-[580px]:[&_.command-trigger]:mb-0 max-[580px]:[&_.command-trigger]:min-h-11 max-[580px]:[&_.command-trigger]:flex-1">
          <MobileSheet
            title="Browse docs"
            label={guide ? guides[guide].title : 'Overview'}
            icon="bookmark"
          >
            {(close) => <DocsNavigation guide={guide} onNavigate={close} />}
          </MobileSheet>
          <CommandPalette context="docs" />
        </div>
        <DocsNavigation guide={guide} />
      </PageSidebar>
      <article className="docs-article min-w-0 pb-8">
        <ContentBlur />
        {!iconName &&
          (guide ? <GuideContent key={guide} guide={guide} audible={audible} /> : <Overview />)}
      </article>
      <aside
        className="docs-rail sticky top-[75px] min-w-0 border-l border-line pl-[13px] [overflow-wrap:anywhere] max-[940px]:static max-[940px]:col-start-2 max-[580px]:col-start-1 max-[580px]:flex max-[580px]:flex-wrap max-[580px]:items-center max-[580px]:gap-x-4 max-[580px]:gap-y-1 max-[580px]:border-t max-[580px]:border-l-0 max-[580px]:pt-4 max-[580px]:pl-0"
        aria-label="Resources"
      >
        <div className="eyebrow font-mono text-[11px] leading-[1.4] font-medium tracking-[0.055em] text-muted max-[580px]:w-full">
          RESOURCES
        </div>
        <a
          className="mt-2 block rounded-[4px] text-[13px] text-muted hover:text-ink max-[580px]:mt-1"
          href="/library/"
        >
          Icon library <span className="docs-link-arrow">→</span>
        </a>
        <a
          className="mt-2 block rounded-[4px] text-[13px] text-muted hover:text-ink max-[580px]:mt-1"
          href="/llms.txt"
        >
          Agent index <span className="docs-link-arrow">↗</span>
        </a>
      </aside>
      <MobileColophon />
    </main>
  );
}
