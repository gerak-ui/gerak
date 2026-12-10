import { useRef, useState } from 'react';
import { Tooltip } from '@base-ui/react/tooltip';
import { Toggle, Volume, type GerakHandle } from 'gerak-ui/react';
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
  const navLinkClass =
    'rounded-[4px] hover:text-ink aria-[current]:text-ink transition-colors duration-150';
  return (
    <header
      className={
        page === 'home'
          ? 'site-header home-header relative z-auto bg-bg'
          : 'site-header sticky top-0 z-10 bg-bg pt-[calc(10px+env(safe-area-inset-top,0px))]'
      }
    >
      <div
        className={
          page === 'home'
            ? 'page home-column topbar mx-auto flex min-h-[54px] w-[min(680px,calc(100%-40px))] items-center gap-[14px]'
            : 'page topbar mx-auto flex min-h-[54px] w-[min(1152px,calc(100%-56px))] items-center gap-[14px]'
        }
      >
        <div className="header-navigation flex items-center gap-[clamp(14px,2.5vw,24px)]">
          <GerakBrand />
          <nav
            className="flex items-center gap-4 text-[13px] text-muted"
            aria-label="Main navigation"
          >
            <a
              className={navLinkClass}
              href="/library/"
              aria-current={page === 'library' ? 'page' : undefined}
            >
              {page === 'library' ? <Highlighter>Library</Highlighter> : 'Library'}
            </a>
            <a
              className={navLinkClass}
              href="/docs/"
              aria-current={page === 'docs' ? 'page' : undefined}
            >
              {page === 'docs' ? <Highlighter>Docs</Highlighter> : 'Docs'}
            </a>
          </nav>
        </div>
        <div className="header-controls ml-auto flex items-center gap-2">
          <a
            className="grid size-7 place-items-center rounded-[7px] text-ink [@media(hover:hover)_and_(pointer:fine)]:hover:bg-soft motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[0.97] motion-safe:active:duration-[80ms]"
            href="https://github.com/gerak-ui/gerak"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
          >
            <ChromeIcon name="github" size={16} />
          </a>
          <Tooltip.Root>
            <Tooltip.Trigger
              className="sound-button grid size-7 place-items-center rounded-[7px] border-0 bg-transparent text-ink [@media(hover:hover)_and_(pointer:fine)]:hover:bg-soft motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[0.97] motion-safe:active:duration-[80ms]"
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
              <Tooltip.Positioner
                className="sound-tooltip-positioner z-20"
                side="bottom"
                sideOffset={6}
              >
                <Tooltip.Popup className="sound-tooltip whitespace-nowrap rounded-[6px] border border-line bg-raised px-[7px] py-1 text-xs text-ink">
                  Sound {audible ? 'on' : 'off'}
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
          <button
            className="theme-button grid size-7 place-items-center rounded-[7px] border-0 bg-transparent text-ink [@media(hover:hover)_and_(pointer:fine)]:hover:bg-soft motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[0.97] motion-safe:active:duration-[80ms]"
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
