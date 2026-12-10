import { useEffect, useRef, useState } from 'react';
import { Gift, type GerakHandle } from 'gerak-ui/react';
import { proOffer } from '@/data/proOffer';
import { ChromeIcon } from './ChromeIcon';

const STORAGE_KEY = 'gerak-launch-banner-dismissed';
const ENDS_AT_MS = Date.parse(proOffer.launchEndsAt);

function formatClock(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    compact: `${days}d ${pad(hours)}h`,
    full: `${days}d ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
    label: `${days} days, ${hours} hours, ${minutes} minutes remaining`,
  };
}

export function LaunchBanner() {
  const [dismissed, setDismissed] = useState(false);
  const [remainingMs, setRemainingMs] = useState<number | null>(null);
  const gift = useRef<GerakHandle>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') {
        setDismissed(true);
        return;
      }
    } catch {
      /* ignore storage restrictions */
    }
    const update = () => setRemainingMs(ENDS_AT_MS - Date.now());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (dismissed || (remainingMs !== null && remainingMs <= 0)) return null;

  const clock = remainingMs !== null ? formatClock(remainingMs) : null;

  return (
    <div
      className="launch-banner sticky top-0 z-20 mb-2 border-b border-line bg-ink text-bg"
      role="region"
      aria-label="Launch offer"
    >
      <div className="mx-auto flex h-10 w-[min(1152px,calc(100%-32px))] items-center justify-center pr-7 text-[12.5px]">
        <a
          href="#pricing"
          onClick={() => gift.current?.play({ gesture: true })}
          className="group flex min-w-0 items-center gap-3 whitespace-nowrap text-bg no-underline max-[580px]:gap-2"
        >
          <span
            className="flex-none [--gerak-accent:var(--accent)] [--gerak-primary:var(--accent)] [--gerak-surface:var(--ink)]"
            aria-hidden="true"
          >
            <Gift ref={gift} size={16} variant="duotone" trigger="manual" />
          </span>

          <span className="flex items-center gap-1.5 font-medium">
            <span className="max-[580px]:hidden">Gerak Pro launch</span>
            <span className="hidden max-[580px]:inline">Gerak Pro</span>
            <strong className="font-semibold text-bg">{proOffer.launchPrice}</strong>
            <span className="font-mono text-[11.5px] opacity-55 line-through">
              {proOffer.regularPrice}
            </span>
          </span>

          {clock && (
            <>
              <span className="opacity-30" aria-hidden="true">
                /
              </span>
              <span
                className="font-mono text-[11.5px] tracking-[0.01em] text-bg/75 tabular-nums"
                aria-label={clock.label}
              >
                <span className="max-[580px]:hidden">{clock.full} left</span>
                <span className="hidden max-[580px]:inline">{clock.compact}</span>
              </span>
            </>
          )}

          <span className="inline-flex items-center gap-1 font-semibold text-accent transition-opacity group-hover:opacity-90">
            <span className="max-[580px]:hidden">Get Pro</span>
            <span
              className="inline-block transition-transform duration-150 group-hover:translate-x-[2px]"
              aria-hidden="true"
            >
              →
            </span>
          </span>
        </a>

        <button
          type="button"
          aria-label="Dismiss launch banner"
          className="absolute right-2.5 grid size-6 place-items-center rounded-[5px] text-bg/55 transition-colors hover:bg-bg/15 hover:text-bg"
          onClick={() => {
            setDismissed(true);
            try {
              sessionStorage.setItem(STORAGE_KEY, '1');
            } catch {
              /* ignore */
            }
          }}
        >
          <ChromeIcon name="close" size={12} />
        </button>
      </div>
    </div>
  );
}
