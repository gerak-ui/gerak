import { Popover } from '@base-ui/react/popover';
import avatar from '@/assets/dendi-avatar.png';
import { legalLinks } from '@/data/legalLinks';
import { ChromeIcon } from './ChromeIcon';
import { GerakBrand } from './GerakBrand';

function AuthorCredit() {
  return (
    <Popover.Root>
      <Popover.Trigger
        className="author-trigger inline rounded-[3px] font-semibold text-ink hover:underline hover:underline-offset-[3px] data-[popup-open]:underline data-[popup-open]:underline-offset-[3px]"
        openOnHover
        delay={120}
        closeDelay={180}
      >
        Dendi Anugerah
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner className="color-positioner z-40" side="top" sideOffset={8}>
          <Popover.Popup className="author-popup grid min-w-[108px] origin-[var(--transform-origin)] gap-[2px] rounded-[9px] border border-edge bg-raised p-[6px] shadow-[0_8px_24px_#0002] transition-[transform,opacity] duration-150 ease-[var(--ease-out)] data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0">
            <Popover.Title className="sr-only">Dendi Anugerah’s profiles</Popover.Title>
            <a
              className="flex items-center gap-[7px] rounded-[5px] px-[7px] py-[5px] text-xs hover:bg-soft"
              href="https://github.com/dendianugerah"
              target="_blank"
              rel="noreferrer"
            >
              <ChromeIcon name="github" size={14} /> GitHub
            </a>
            <a
              className="flex items-center gap-[7px] rounded-[5px] px-[7px] py-[5px] text-xs hover:bg-soft"
              href="https://x.com/dendianug"
              target="_blank"
              rel="noreferrer"
            >
              <ChromeIcon name="x" size={14} /> X
            </a>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

function Byline({ className = '' }: { className?: string }) {
  return (
    <p className={`colophon-credit flex items-center gap-[5px] ${className}`.trim()}>
      Made by{' '}
      <span
        className="author-avatar size-[18px] flex-none overflow-hidden rounded-full bg-soft"
        aria-hidden="true"
      >
        <img className="size-full object-cover" src={avatar} alt="" width={18} height={18} />
      </span>
      <AuthorCredit />
    </p>
  );
}

/** The trailing colophon both pages show below their content on mobile. */
export function MobileColophon() {
  const linkClass =
    'inline-flex items-center gap-1 rounded-[4px] py-1 hover:text-ink hover:underline hover:underline-offset-[3px]';
  return (
    <footer className="colophon colophon-mobile mt-auto hidden border-t border-line pt-6 pb-[calc(32px+env(safe-area-inset-bottom,0px))] text-center text-xs leading-[1.6] text-muted max-[580px]:flex max-[580px]:flex-col max-[580px]:items-center max-[580px]:gap-2.5">
      <Byline className="justify-center text-xs" />
      <nav className="flex flex-col items-center gap-1" aria-label="Project resources">
        <div className="colophon-mobile-row flex flex-wrap items-center justify-center gap-x-2 gap-y-0 text-xs">
          <a className={linkClass} href="https://github.com/gerak-ui/gerak">
            <ChromeIcon name="github" size={13} />
            GitHub
          </a>
          <span aria-hidden="true" className="opacity-45">
            ·
          </span>
          <a className={linkClass} href="/llms.txt">
            <ChromeIcon name="file" size={13} />
            llms.txt
          </a>
        </div>
        <div className="colophon-mobile-row flex flex-wrap items-center justify-center gap-x-2 gap-y-0 text-[11px] opacity-85">
          {legalLinks.map(({ path, title }, index) => (
            <span key={path} className="inline-flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="opacity-45">
                  ·
                </span>
              )}
              <a className={linkClass} href={path}>
                {title}
              </a>
            </span>
          ))}
        </div>
      </nav>
    </footer>
  );
}

export function Colophon({
  sidebar = false,
  className,
}: {
  sidebar?: boolean;
  className?: string;
}) {
  if (sidebar) {
    const linkClass =
      'inline-flex items-center gap-[7px] rounded-[3px] px-1 py-[2px] hover:text-ink hover:underline hover:underline-offset-[3px]';
    const policies = legalLinks.map(({ path, title }) => (
      <a className={linkClass} href={path} key={path}>
        {title}
      </a>
    ));
    const classes = [
      'colophon colophon-sidebar mt-auto text-[11px] leading-[1.7] text-muted max-[580px]:hidden',
      className,
    ]
      .filter(Boolean)
      .join(' ');
    return (
      <footer className={classes}>
        <nav className="grid justify-items-start gap-[2px]" aria-label="Project resources">
          <a className={linkClass} href="https://github.com/gerak-ui/gerak">
            <ChromeIcon name="github" size={13} />
            GitHub
          </a>
          <a className={linkClass} href="/llms.txt">
            <ChromeIcon name="file" size={13} />
            llms.txt
          </a>
          <div className="colophon-policies flex flex-wrap gap-[2px]">{policies}</div>
        </nav>
        <Byline className="mt-2 border-t border-line pt-[9px]" />
      </footer>
    );
  }

  const colHeadingClass = 'mb-2 font-mono text-[11px] font-semibold text-ink';
  const colLinkClass =
    'block w-fit rounded-[3px] py-[2px] text-xs text-muted hover:text-ink transition-colors duration-150';
  const classes = [
    'colophon colophon-centered mx-auto mt-auto w-[min(680px,calc(100%-40px))] border-t border-line pt-9 pb-8 text-xs text-muted',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <footer className={classes}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-8 max-[580px]:grid-cols-1 max-[580px]:gap-7">
        <div className="min-w-0 [&_svg]:w-[68px]">
          <GerakBrand />
          <p className="mt-2 text-xs text-muted font-display">Icons in motion.</p>
        </div>
        <nav
          className="grid grid-cols-3 gap-x-8 gap-y-6 max-[580px]:gap-x-6"
          aria-label="Project resources"
        >
          <div>
            <h2 className={colHeadingClass}>Product</h2>
            <a className={colLinkClass} href="/library/">
              Library
            </a>
            <a className={colLinkClass} href="/docs/">
              Docs
            </a>
            <a className={colLinkClass} href="/#pricing">
              Pricing
            </a>
          </div>
          <div>
            <h2 className={colHeadingClass}>Developers</h2>
            <a
              className={colLinkClass}
              href="https://github.com/gerak-ui/gerak"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className={colLinkClass}
              href="https://www.npmjs.com/package/gerak-ui"
              target="_blank"
              rel="noreferrer"
            >
              npm
            </a>
            <a className={colLinkClass} href="/docs/#shadcn">
              shadcn
            </a>
            <a className={colLinkClass} href="/llms.txt">
              llms.txt
            </a>
          </div>
          <div>
            <h2 className={colHeadingClass}>Legal</h2>
            {legalLinks.map(({ path, title }) => (
              <a className={colLinkClass} href={path} key={path}>
                {title}
              </a>
            ))}
          </div>
        </nav>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-5 text-[11px] max-[580px]:justify-center">
        <Byline />
        <span className="font-mono text-[11px] text-muted">MIT License</span>
      </div>
    </footer>
  );
}
