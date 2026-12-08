import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { getIcon, type IconName, type IconStyle } from 'gerak';
import type { GerakHandle } from 'gerak/react';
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
      className="icon-card"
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
      <div className="icon-tile">
        <TryIcon
          name={name}
          size={size}
          variant={variant}
          className="tile-trigger"
          handleRef={previewOnEnter ? preview : undefined}
          onPlay={onPlay}
        />
        {inspect}
      </div>
      {showLabel &&
        (labelHref ? (
          <a className="tile-label tile-label-link" href={labelHref} onClick={onInspect}>
            {getIcon(name).name}
          </a>
        ) : (
          <strong className="tile-label">{getIcon(name).name}</strong>
        ))}
    </article>
  );
}
