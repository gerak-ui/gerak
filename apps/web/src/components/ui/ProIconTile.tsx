import { useRef, type MouseEvent } from 'react';
import { IconView, type GerakHandle } from 'gerak/react';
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
  return (
    <article className="icon-card is-pro">
      <div className="icon-tile">
        {audition ? (
          <button
            type="button"
            className="tile-trigger"
            aria-label={`Play ${entry.name} Pro preview`}
            onClick={() => handle.current?.play({ state: audition.preview, gesture: true })}
          >
            <IconView
              ref={handle}
              icon={audition}
              size={size}
              primaryColor={gerakBlueColors.light[0]}
              accentColor={gerakBlueColors.light[1]}
              trigger="manual"
            />
          </button>
        ) : (
          <a
            className="tile-trigger"
            href={href}
            aria-label={`View ${entry.name} Pro preview`}
            onClick={onInspect}
          >
            <ProPreviewImage id={entry.id} size={size} />
          </a>
        )}
        <a
          className="button compact tile-inspect tile-lock"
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
          <span className="tile-lock-text">PRO</span>
        </a>
      </div>
      <a className="tile-label tile-label-link" href={href} onClick={onInspect}>
        {entry.name}
      </a>
    </article>
  );
}
