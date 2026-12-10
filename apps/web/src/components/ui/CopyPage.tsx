import { useEffect, useRef, useState } from 'react';
import { Menu } from '@base-ui/react/menu';
import { GerakIcon } from 'gerak-ui/react';
import { useCopyMotion } from './Controls';
import { ChromeIcon } from './ChromeIcon';
import { docsMarkdown } from '@/utils/docsMarkdown';

export function CopyPage({ path, prompt }: { path: string; prompt: string }) {
  const [status, setStatus] = useState('');
  const [query, setQuery] = useState('');
  const controls = useRef<HTMLDivElement>(null);
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { copy, check, write } = useCopyMotion();
  const copied = status === 'Copied';
  useEffect(() => () => clearTimeout(timeout.current), []);
  function currentMarkdown() {
    const article = controls.current?.closest('article');
    return article ? docsMarkdown(article) : '';
  }
  async function copyMarkdown() {
    clearTimeout(timeout.current);
    try {
      await write(currentMarkdown());
      setStatus('Copied');
      timeout.current = setTimeout(() => setStatus(''), 1600);
    } catch {
      setStatus('Copy failed. Check your browser’s clipboard permissions and try again.');
    }
  }
  const itemClass =
    'block cursor-pointer rounded-[5px] px-2 py-[6px] text-xs data-[highlighted]:bg-soft aria-[checked=true]:bg-soft';
  return (
    <div ref={controls} className="page-copy" data-markdown-ignore>
      <div className="page-copy-controls flex gap-1">
        <button
          className="button compact page-copy-trigger min-w-[100px]"
          type="button"
          onClick={copyMarkdown}
        >
          <span
            className="page-copy-icons inline-grid"
            data-copied={copied || undefined}
            aria-hidden="true"
          >
            <GerakIcon ref={copy} name="copy" size={16} trigger="manual" />
            <GerakIcon ref={check} name="check" size={16} trigger="manual" />
          </span>
          {copied ? 'Copied' : 'Copy page'}
        </button>
        <Menu.Root
          onOpenChange={(open) => {
            if (!open) return;
            const page = new URL(path, location.origin).href;
            setQuery(encodeURIComponent(`${prompt} Reference: ${page}\n\n${currentMarkdown()}`));
          }}
        >
          <Menu.Trigger className="button compact square" aria-label="More page options">
            <ChromeIcon name="chevron" size={13} />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner align="end" sideOffset={5} className="color-positioner z-40">
              <Menu.Popup className="page-menu min-w-[172px] rounded-[8px] border border-edge bg-raised p-1 shadow-[0_8px_24px_#0002]">
                <Menu.LinkItem className={itemClass} href="/llms.txt">
                  View llms.txt
                </Menu.LinkItem>
                <Menu.Separator className="menu-divider my-[3px] border-t border-line" />
                <Menu.LinkItem
                  className={itemClass}
                  href={`https://chatgpt.com/?q=${query}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in ChatGPT ↗
                </Menu.LinkItem>
                <Menu.LinkItem
                  className={itemClass}
                  href={`https://claude.ai/new?q=${query}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Claude ↗
                </Menu.LinkItem>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
      <span
        className={
          status && !copied ? 'page-copy-status mt-[5px] block text-[11px] text-muted' : 'sr-only'
        }
        role="status"
      >
        {status}
      </span>
    </div>
  );
}
