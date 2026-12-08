import type { HTMLAttributes, ReactNode } from 'react';
import { useScrollEdges } from '@/hooks/useScrollEdges';

/**
 * Adds the progressive fade/backdrop blur to a clipped scroll area.
 *
 * The wrapper must not scroll itself: the pseudo-element edges live on the
 * wrapper so they stay pinned while the inner viewport scrolls. Surface colour
 * and edge size are set from CSS through --progressive-blur-surface,
 * --progressive-blur-height and --progressive-blur-inset.
 */
export function ProgressiveBlur({
  className,
  contentClassName,
  contentProps,
  focusable = false,
  children,
}: {
  className?: string;
  contentClassName?: string;
  contentProps?: HTMLAttributes<HTMLDivElement>;
  /** Let the scroll area take keyboard focus only while it can actually scroll. */
  focusable?: boolean;
  children: ReactNode;
}) {
  const { ref, edges, onScroll } = useScrollEdges<HTMLDivElement>();
  const { onScroll: consumerScroll, tabIndex, ...rest } = contentProps ?? {};
  const scrollable = edges.up || edges.down;
  return (
    <div
      className={className}
      data-progressive-blur=""
      data-scroll-up={edges.up || undefined}
      data-scroll-down={edges.down || undefined}
    >
      <div
        {...rest}
        ref={ref}
        className={contentClassName}
        tabIndex={focusable && scrollable ? 0 : tabIndex}
        onScroll={(event) => {
          onScroll();
          consumerScroll?.(event);
        }}
      >
        {children}
      </div>
    </div>
  );
}
