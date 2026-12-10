import { useRef, type MouseEvent } from 'react';
import { IconView, type GerakHandle } from 'gerak-ui/react';
import { CodeMark } from './CodeMark';
import { ProPreviewImage } from './ProPreviewImage';
import { useProAudition } from '@/data/proAuditions';
import type { ProIconEntry } from '@/data/proCatalog';
import { gerakBlueColors } from '@/data/signature';

export function ProIconTile({
  entry,
  size,
  onInspect,
}: {
  entry: ProIconEntry;
  size: number;
  onInspect?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const href = `/library/#pro/${entry.id}`;
  const audition = useProAudition(entry.id);
  const handle = useRef<GerakHandle>(null);
  const triggerClass =
    'tile-trigger grid aspect-square w-full place-items-center rounded-[13px] border border-line bg-soft [--gerak-surface:var(--soft)] active:shadow-[inset_0_1px_4px_#0001] [@media(hover:hover)_and_(pointer:fine)]:hover:border-edge [@media(hover:hover)_and_(pointer:fine)]:hover:bg-panel [@media(hover:hover)_and_(pointer:fine)]:hover:[--gerak-surface:var(--panel)]';
  return (
    <article className="icon-card is-pro min-w-0 text-center">
      <div className="icon-tile relative">
        {audition ? (
          <button
            type="button"
            className={triggerClass}
            aria-label={`Play ${entry.name} Pro preview`}
            onClick={() => handle.current?.play({ state: audition.preview, gesture: true })}
          >
            <IconView
              ref={handle}
              icon={audition}
              size={size}
              primaryColor={gerakBlueColors.light[0]}
              accentColor={gerakBlueColors.light[1]}
              soundBaseUrl=""
              trigger="manual"
            />
          </button>
        ) : (
          <a
            className={triggerClass}
            href={href}
            aria-label={`View ${entry.name} Pro preview`}
            onClick={onInspect}
          >
            <ProPreviewImage id={entry.id} size={size} />
          </a>
        )}
        <a
          className="button compact tile-inspect tile-lock h-[22px] min-h-[22px] w-auto gap-[3px] rounded-[5px] border-line bg-raised px-[5px] text-muted opacity-100 hover:border-edge hover:bg-panel hover:text-ink focus-visible:border-edge focus-visible:bg-panel focus-visible:text-ink"
          href={href}
          aria-label={`View ${entry.name} Pro details`}
          data-inspector-key={`pro/${entry.id}`}
          title="View Pro details"
          onClick={(event) => {
            event.stopPropagation();
            onInspect?.(event);
          }}
        >
          <CodeMark size={13} />
          <span className="tile-lock-text font-mono text-[9px] leading-none font-semibold tracking-[0.02em]">
            PRO
          </span>
        </a>
      </div>
      <a
        className="tile-label tile-label-link mt-[6px] block text-xs font-semibold text-inherit no-underline hover:text-accent focus-visible:text-accent"
        href={href}
        onClick={onInspect}
      >
        {entry.name}
      </a>
    </article>
  );
}
