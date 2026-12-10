import { useEffect, useId, useRef, useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { GerakIcon } from 'gerak-ui/react';
import { commandSearch, type CommandSearchContext } from '@/utils/commandSearch';
import { ChromeIcon } from './ChromeIcon';

export function CommandPalette({
  context,
  shortcutOnly = false,
}: {
  context: CommandSearchContext;
  shortcutOnly?: boolean;
}) {
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const groups = commandSearch(query, context);
  const results = groups.flatMap((group) => group.results);
  const activeId = results[active] ? `${listId}-${active}` : undefined;
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    if (open && activeId) document.getElementById(activeId)?.scrollIntoView({ block: 'nearest' });
  }, [open, activeId]);
  function choose(href: string) {
    changeOpen(false);
    location.assign(href);
  }
  function changeOpen(value: boolean) {
    setOpen(value);
    if (!value) {
      setQuery('');
      setActive(0);
    }
  }
  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      {!shortcutOnly && (
        <Dialog.Trigger
          className="command-trigger inline-flex max-w-full items-center gap-[7px] rounded-[8px] border border-line bg-panel px-2 py-[6px] text-xs text-muted hover:border-edge hover:text-ink [&_svg]:flex-none"
          aria-label="Search icons and guides"
        >
          <ChromeIcon name="search" size={15} />
          <span className="truncate">Search icons &amp; guides</span>
          <kbd className="ml-auto whitespace-nowrap rounded-[4px] border border-line px-1 py-[1px] text-[10px]">
            ⌘ K
          </kbd>
        </Dialog.Trigger>
      )}
      <Dialog.Portal>
        <Dialog.Backdrop className="command-backdrop fixed inset-0 z-20 bg-[#05050880]" />
        <Dialog.Popup
          initialFocus={input}
          className="command-dialog fixed top-[min(16vh,120px)] left-1/2 z-[41] w-[min(520px,calc(100%-32px))] -translate-x-1/2 overflow-hidden rounded-[14px] border border-edge bg-raised shadow-[0_20px_70px_#0004]"
        >
          <Dialog.Title className="sr-only">Search icons and guides</Dialog.Title>
          <Dialog.Description className="sr-only">
            Use the arrow keys and Enter to open a result.
          </Dialog.Description>
          <div className="command-input flex items-center gap-[9px] border-b border-line p-[10px] text-muted">
            <ChromeIcon name="search" />
            <input
              ref={input}
              className="min-w-0 flex-1 text-[14px] text-ink outline-none"
              role="combobox"
              aria-label="Search icons and guides"
              aria-expanded="true"
              aria-autocomplete="list"
              aria-controls={listId}
              aria-activedescendant={activeId}
              value={query}
              placeholder="e.g. bell or install"
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={(event) => {
                if (event.nativeEvent.isComposing || !results.length) return;
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault();
                  setActive(
                    (index) =>
                      (index + (event.key === 'ArrowDown' ? 1 : -1) + results.length) %
                      results.length,
                  );
                } else if (event.key === 'Enter') {
                  event.preventDefault();
                  choose(results[active].href);
                }
              }}
            />
            <Dialog.Close className="button compact square" aria-label="Close search">
              <ChromeIcon name="close" size={14} />
            </Dialog.Close>
          </div>
          <div
            className="command-results max-h-[min(52vh,420px)] overflow-y-auto p-[5px] empty:p-0 [&_[role='group']+[role='group']]:mt-[5px] [&_[role='group']+[role='group']]:border-t [&_[role='group']+[role='group']]:border-line"
            id={listId}
            role="listbox"
            aria-label="Search results"
          >
            {groups.map(({ label, results: items }) => (
              <div key={label} role="group" aria-labelledby={`${listId}-${label}`}>
                <div
                  className="command-group-label px-2 pt-[6px] pb-[3px] text-[11px] font-semibold text-muted"
                  id={`${listId}-${label}`}
                >
                  {label}
                </div>
                {items.map((item) => {
                  const { label, group, href, icon } = item;
                  const index = results.indexOf(item);
                  return (
                    <div
                      key={href}
                      id={`${listId}-${index}`}
                      role="option"
                      aria-selected={index === active}
                      className="flex min-h-[37px] cursor-pointer items-center gap-2 rounded-[7px] px-2 py-[6px] text-[13px] aria-selected:bg-soft"
                      onMouseMove={() => setActive(index)}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => choose(href)}
                    >
                      <GerakIcon name={icon} size={17} trigger="manual" />
                      <span>{label}</span>
                      <small className="ml-auto whitespace-nowrap text-[11px] text-muted">
                        {group}
                      </small>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          {!results.length && (
            <p className="command-empty p-3 text-[13px] text-muted" role="status">
              No results. Try “paper plane” or “install”.
            </p>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
