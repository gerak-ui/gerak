import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { GerakIcon, type GerakHandle } from 'gerak/react';
import type { IconName } from 'gerak';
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
        className="button compact mobile-sheet-trigger"
        aria-label={`${title}: ${label}`}
        onClick={() => handle.current?.play({ gesture: true })}
      >
        <GerakIcon ref={handle} name={icon} size={18} trigger="manual" />
        <span>{label}</span>
        <ChromeIcon name="chevron" size={14} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="mobile-sheet-backdrop" />
        <Dialog.Popup className="mobile-sheet" aria-describedby={undefined}>
          <header className="mobile-sheet-heading">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Close
              className="button compact square"
              aria-label={`Close ${title.toLowerCase()}`}
            >
              <ChromeIcon name="close" size={18} />
            </Dialog.Close>
          </header>
          <div className="mobile-sheet-content">{children(close)}</div>
          {footer && <div className="mobile-sheet-footer">{footer(close)}</div>}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
