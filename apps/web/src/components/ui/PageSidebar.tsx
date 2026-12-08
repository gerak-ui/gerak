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
    <aside className={`page-sidebar ${className}`} aria-label={label}>
      <ProgressiveBlur className="page-sidebar-scroll" contentClassName="page-sidebar-content">
        {children}
      </ProgressiveBlur>
      {footer}
    </aside>
  );
}
