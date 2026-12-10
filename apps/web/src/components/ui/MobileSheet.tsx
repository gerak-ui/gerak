import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { GerakIcon, type GerakHandle } from 'gerak-ui/react';
import type { IconName } from 'gerak-ui';
import { ChromeIcon } from './ChromeIcon';

export function MobileSheet({
  title,
  label,
  icon,
  children,
  footer,
}: {
  title: string;
  label: string;
  icon: IconName;
  children: (close: () => void) => ReactNode;
  footer?: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const handle = useRef<GerakHandle>(null);
  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 580px)');
    const onResize = () => {
      if (!mobile.matches) setOpen(false);
    };
    mobile.addEventListener('change', onResize);
    return () => mobile.removeEventListener('change', onResize);
  }, []);
  const close = () => setOpen(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className="button compact mobile-sheet-trigger hidden shrink-0 gap-2 max-[580px]:flex max-[580px]:min-h-[44px]"
        aria-label={`${title}: ${label}`}
        onClick={() => handle.current?.play({ gesture: true })}
      >
        <GerakIcon ref={handle} name={icon} size={18} trigger="manual" />
        <span className="min-w-0 truncate">{label}</span>
        <ChromeIcon name="chevron" size={14} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="mobile-sheet-backdrop fixed inset-0 z-30 bg-[#0006] opacity-100 transition-opacity duration-[180ms] ease-in-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          className="mobile-sheet fixed inset-x-0 bottom-0 z-[31] flex max-h-[85dvh] translate-y-0 flex-col rounded-t-[20px] border border-b-0 border-line bg-raised pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_50px_#0002] transition-transform duration-[220ms] ease-[var(--ease-out)] data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full"
          aria-describedby={undefined}
        >
          <span
            className="mx-auto mt-2.5 h-1 w-9 shrink-0 rounded-full bg-edge/70"
            aria-hidden="true"
          />
          <header className="mobile-sheet-heading flex items-center justify-between gap-3 border-b border-line px-4 pt-2 pb-3">
            <Dialog.Title className="text-[18px] font-semibold">{title}</Dialog.Title>
            <Dialog.Close
              className="button compact square min-h-[44px] min-w-[44px]"
              aria-label={`Close ${title.toLowerCase()}`}
            >
              <ChromeIcon name="close" size={18} />
            </Dialog.Close>
          </header>
          <div className="mobile-sheet-content min-h-0 overflow-y-auto overscroll-contain p-4">
            {children(close)}
          </div>
          {footer && (
            <div className="mobile-sheet-footer border-t border-line px-4 py-3">
              {footer(close)}
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
