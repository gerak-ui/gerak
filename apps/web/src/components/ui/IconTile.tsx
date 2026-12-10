import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { getIcon, type IconName, type IconStyle } from 'gerak-ui';
import type { GerakHandle } from 'gerak-ui/react';
import { TryIcon } from './Controls';
import type { Colors } from '@/data/signature';

export function IconTile({
  name,
  size,
  variant,
  colors,
  inspect,
  labelHref,
  onInspect,
  previewOnEnter = false,
  showLabel = true,
  onPlay,
}: {
  name: IconName;
  size: number;
  variant?: IconStyle;
  colors: Colors;
  inspect: ReactNode;
  labelHref?: string;
  onInspect?: (event: MouseEvent<HTMLAnchorElement>) => void;
  previewOnEnter?: boolean;
  showLabel?: boolean;
  onPlay?: () => void;
}) {
  const preview = useRef<GerakHandle>(null);
  const previewHandled = useRef(false);
  const [primary, accent] = colors;
  return (
    <article
      className="icon-card min-w-0 text-center"
      style={{ '--gerak-primary': primary, '--gerak-accent': accent } as CSSProperties}
      onClickCapture={
        previewOnEnter
          ? () => {
              previewHandled.current = true;
            }
          : undefined
      }
      onAnimationEnd={
        previewOnEnter
          ? (event) => {
              if (
                event.target !== event.currentTarget ||
                event.animationName !== 'home-tile-enter' ||
                previewHandled.current
              )
                return;
              previewHandled.current = true;
              preview.current?.play({ sound: false });
            }
          : undefined
      }
    >
      <div className="icon-tile relative">
        <TryIcon
          name={name}
          size={size}
          variant={variant}
          className="tile-trigger grid aspect-square w-full place-items-center rounded-[13px] border border-line bg-soft [--gerak-surface:var(--soft)] active:shadow-[inset_0_1px_4px_#0001] [@media(hover:hover)_and_(pointer:fine)]:hover:border-edge [@media(hover:hover)_and_(pointer:fine)]:hover:bg-panel [@media(hover:hover)_and_(pointer:fine)]:hover:[--gerak-surface:var(--panel)]"
          handleRef={previewOnEnter ? preview : undefined}
          onPlay={onPlay}
        />
        {inspect}
      </div>
      {showLabel &&
        (labelHref ? (
          <a
            className="tile-label tile-label-link mt-[6px] block text-xs font-semibold text-inherit no-underline hover:text-accent focus-visible:text-accent"
            href={labelHref}
            onClick={onInspect}
          >
            {getIcon(name).name}
          </a>
        ) : (
          <strong className="tile-label mt-[6px] block text-xs font-[560]">
            {getIcon(name).name}
          </strong>
        ))}
    </article>
  );
}
