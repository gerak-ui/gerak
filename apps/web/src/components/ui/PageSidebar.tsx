import type { ReactNode } from 'react';
import { ProgressiveBlur } from './ProgressiveBlur';

/**
 * The shared sticky page sidebar. The inner viewport scrolls on its own so the
 * Library filters and the Docs navigation stay put while the article scrolls,
 * and both get the same progressive blur at the clipped edges.
 */
export function PageSidebar({
  className,
  label,
  footer,
  children,
}: {
  className: string;
  label: string;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <aside
      className={`page-sidebar sticky top-[calc(86px+env(safe-area-inset-top,0px))] flex h-[calc(100dvh-98px-env(safe-area-inset-top,0px))] max-h-[calc(100dvh-98px-env(safe-area-inset-top,0px))] min-w-0 flex-col self-start overflow-hidden border-r border-line pt-1 pr-4 pb-[7px] pl-1 max-[580px]:static max-[580px]:h-auto max-[580px]:max-h-none max-[580px]:border-r-0 max-[580px]:p-0 ${className}`}
      aria-label={label}
    >
      <ProgressiveBlur
        className="page-sidebar-scroll min-h-0 flex-auto"
        contentClassName="page-sidebar-content h-full overflow-y-auto [scrollbar-width:thin]"
      >
        {children}
      </ProgressiveBlur>
      {footer}
    </aside>
  );
}
