import { Popover } from '@base-ui/react/popover';
import avatar from '@/assets/dendi-avatar.png';
import { legalLinks } from '@/data/legalLinks';
import { ChromeIcon } from './ChromeIcon';

function AuthorCredit() {
  return (
    <Popover.Root>
      <Popover.Trigger className="author-trigger" openOnHover delay={120} closeDelay={180}>
        Dendi Anugerah
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner className="color-positioner" side="top" sideOffset={8}>
          <Popover.Popup className="author-popup">
            <Popover.Title className="sr-only">Dendi Anugerah’s profiles</Popover.Title>
            <a href="https://github.com/dendianugerah" target="_blank" rel="noreferrer">
              <ChromeIcon name="github" size={14} /> GitHub
            </a>
            <a href="https://x.com/dendianug" target="_blank" rel="noreferrer">
              <ChromeIcon name="x" size={14} /> X
            </a>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

function Byline() {
  return (
    <p className="colophon-credit">
      Made by{' '}
      <span className="author-avatar" aria-hidden="true">
        <img src={avatar} alt="" width={18} height={18} />
      </span>
      <AuthorCredit />
    </p>
  );
}

/** The trailing colophon both pages show below their content on mobile. */
export function MobileColophon() {
  return (
    <footer className="colophon colophon-mobile">
      <Byline />
      <nav aria-label="Project resources">
        <div className="colophon-mobile-row">
          <a href="https://github.com/gerak-ui/gerak">GitHub</a>
          <a href="/llms.txt">llms.txt</a>
        </div>
        <div className="colophon-mobile-row">
          {legalLinks.map(({ path, title }) => (
            <a href={path} key={path}>
              {title}
            </a>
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
  const policies = legalLinks.map(({ path, title }) => (
    <a href={path} key={path}>
      {title}
    </a>
  ));
  const resources = (
    <nav aria-label="Project resources">
      <a href="https://github.com/gerak-ui/gerak">
        {sidebar && <ChromeIcon name="github" size={13} />}GitHub
      </a>
      <a href="/llms.txt">{sidebar && <ChromeIcon name="file" size={13} />}llms.txt</a>
      {sidebar ? <div className="colophon-policies">{policies}</div> : policies}
    </nav>
  );
  const classes = ['colophon', sidebar ? 'colophon-sidebar' : 'colophon-centered', className]
    .filter(Boolean)
    .join(' ');
  return (
    <footer className={classes}>
      {sidebar && resources}
      <Byline />
      {!sidebar && resources}
    </footer>
  );
}
