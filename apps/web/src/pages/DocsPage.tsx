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
  return (
    <nav className="docs-navigation" aria-label="Documentation">
      <a href="#overview" aria-current={!guide ? 'page' : undefined} onClick={onNavigate}>
        Overview
      </a>
      <h2>Guides</h2>
      {guideEntries.map(([id, entry]) => (
        <a
          key={id}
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
      <div className="docs-page-heading">
        <h1>Get started</h1>
        <CopyPage path="/docs/" prompt="Help me get started with Gerak." />
      </div>
      <p className="docs-intro">{intro}</p>
      <section className="docs-overview-section" aria-labelledby="overview-guides">
        <h2 id="overview-guides">Guides</h2>
        <div className="guide-cards">
          {guideEntries.map(([id, guide]) => (
            <div className="guide-card" key={id}>
              <TryIcon
                name={guide.icon}
                size={22}
                className="guide-play"
                label={`Play ${getIcon(guide.icon).name}`}
              />
              <a href={`#${id}`} data-markdown="card">
                <strong>{guide.title}</strong>
                <span>{guide.summary}</span>
              </a>
            </div>
          ))}
          <div className="guide-card">
            <TryIcon name="toggle" size={22} className="guide-play" />
            <a href="/library/" data-markdown="card">
              <strong>
                Icon library <span className="docs-link-arrow">→</span>
              </strong>
              <span>Try icons, change their colors, and copy the code.</span>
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
    <main className="page docs" id="main">
      <PageSidebar className="docs-sidebar" label="Documentation" footer={<Colophon sidebar />}>
        <div className="docs-toolbar">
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
      <article className="docs-article">
        <ContentBlur />
        {!iconName &&
          (guide ? <GuideContent key={guide} guide={guide} audible={audible} /> : <Overview />)}
      </article>
      <aside className="docs-rail" aria-label="Resources">
        <div className="eyebrow">RESOURCES</div>
        <a href="/library/">
          Icon library <span className="docs-link-arrow">→</span>
        </a>
        <a href="/llms.txt">
          Agent index <span className="docs-link-arrow">↗</span>
        </a>
      </aside>
      <MobileColophon />
    </main>
  );
}
