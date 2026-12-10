import { useEffect, useState } from 'react';
import { GerakProvider } from 'gerak/react';
import { ColorPopover } from '@/components/ColorPopover';
import { Colophon, SiteNav } from '@/components/ui';
import { legalLinks } from '@/data/legalLinks';
import type { Theme } from '@/data/signature';
import { DocsPage } from '@/pages/DocsPage';
import { HomePage } from '@/pages/HomePage';
import { LegalPage } from '@/pages/LegalPage';
import { LibraryPage } from '@/pages/LibraryPage';
import { useIconColors } from '@/utils/iconColors';

const soundPreferenceKey = 'gerak-sound';
let soundsLoaded = false;

function ensureSoundsLoaded() {
  if (soundsLoaded) return;
  soundsLoaded = true;
  void import('gerak/sounds').then(({ registerAllSounds }) => {
    registerAllSounds();
  });
}

export function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      if (localStorage.getItem('gerak-theme') === 'dark') return 'dark';
    } catch {
      /* Use light. */
    }
    return 'light';
  });
  const [audible, setAudible] = useState(() => {
    try {
      return localStorage.getItem(soundPreferenceKey) !== 'off';
    } catch {
      return true;
    }
  });
  function updateAudible(value: boolean) {
    setAudible(value);
    try {
      localStorage.setItem(soundPreferenceKey, value ? 'on' : 'off');
    } catch {
      /* The toggle still works. */
    }
  }
  const docs = /^\/docs\/?$/.test(location.pathname);
  const library = /^\/library\/?$/.test(location.pathname);
  const legal = legalLinks.find(({ path }) => path === location.pathname.replace(/\/?$/, '/'));
  const settings = useIconColors(theme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#ffffff');
    try {
      localStorage.setItem('gerak-theme', theme);
    } catch {
      /* The toggle still works. */
    }
  }, [theme]);
  useEffect(() => {
    if (audible) ensureSoundsLoaded();
  }, [audible]);
  useEffect(() => {
    if (!docs && !library) document.title = `${legal?.title ?? 'Icons in motion.'} | Gerak`;
  }, [docs, library, legal]);
  return (
    <GerakProvider sound={audible} volume={0.45} variant="duotone">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteNav
        page={docs ? 'docs' : library ? 'library' : legal ? 'legal' : 'home'}
        audible={audible}
        setAudible={updateAudible}
        theme={theme}
        setTheme={setTheme}
      />
      {docs ? (
        <DocsPage audible={audible} />
      ) : library ? (
        <LibraryPage
          audible={audible}
          colorsFor={settings.colorsFor}
          colors={(name) => <ColorPopover settings={settings} name={name} align="start" />}
        />
      ) : legal ? (
        <LegalPage page={legal} />
      ) : (
        <HomePage settings={settings} />
      )}
      {!docs && !library && <Colophon />}
    </GerakProvider>
  );
}
