import { useRef, useState } from 'react';
import { Tooltip } from '@base-ui/react/tooltip';
import { Toggle, Volume, type GerakHandle } from 'gerak/react';
import type { Theme } from '@/data/signature';
import { ChromeIcon } from './ChromeIcon';
import { GerakBrand } from './GerakBrand';
import { Highlighter } from './Highlighter';

export function SiteNav({
  page,
  audible,
  setAudible,
  theme,
  setTheme,
}: {
  page: 'home' | 'library' | 'docs' | 'legal';
  audible: boolean;
  setAudible: (value: boolean) => void;
  theme: Theme;
  setTheme: (value: Theme) => void;
}) {
  const soundToggle = useRef<GerakHandle>(null);
  const themeToggle = useRef<GerakHandle>(null);
  const [themeChanged, setThemeChanged] = useState(false);
  const nextTheme = theme === 'light' ? 'dark' : 'light';
  return (
    <header className={page === 'home' ? 'site-header home-header' : 'site-header'}>
      <div className={page === 'home' ? 'page home-column topbar' : 'page topbar'}>
        <div className="header-navigation">
          <GerakBrand />
          <nav aria-label="Main navigation">
            <a href="/library/" aria-current={page === 'library' ? 'page' : undefined}>
              {page === 'library' ? <Highlighter>Library</Highlighter> : 'Library'}
            </a>
            <a href="/docs/" aria-current={page === 'docs' ? 'page' : undefined}>
              {page === 'docs' ? <Highlighter>Docs</Highlighter> : 'Docs'}
            </a>
          </nav>
        </div>
        <div className="header-controls">
          <Tooltip.Root>
            <Tooltip.Trigger
              className="sound-button"
              type="button"
              aria-label="Sound"
              aria-pressed={audible}
              onClick={() => {
                soundToggle.current?.play({
                  state: audible ? 'off' : 'on',
                  sound: !audible,
                  gesture: true,
                });
                setAudible(!audible);
              }}
            >
              <Volume
                ref={soundToggle}
                state={audible ? 'on' : 'off'}
                variant="outline"
                trigger="manual"
                primaryColor="currentColor"
                size={18}
                sound
              />
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner className="sound-tooltip-positioner" side="bottom" sideOffset={6}>
                <Tooltip.Popup className="sound-tooltip">
                  Sound {audible ? 'on' : 'off'}
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
          <button
            className="theme-button"
            type="button"
            aria-label={`Switch to ${nextTheme} mode`}
            data-theme-changed={themeChanged || undefined}
            onClick={() => {
              if (audible) {
                themeToggle.current?.play({
                  state: nextTheme === 'dark' ? 'on' : 'off',
                  gesture: true,
                });
              }
              setThemeChanged(true);
              setTheme(nextTheme);
            }}
          >
            <ChromeIcon key={theme} name={theme === 'light' ? 'moon' : 'sun'} />
            <Toggle ref={themeToggle} trigger="manual" style={{ display: 'none' }} />
          </button>
        </div>
      </div>
    </header>
  );
}
