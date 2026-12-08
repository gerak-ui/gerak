import { useEffect, useId, useRef, useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { GerakIcon } from 'gerak/react';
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
        <Dialog.Trigger className="command-trigger" aria-label="Search icons and guides">
          <ChromeIcon name="search" size={15} />
          <span>Search icons &amp; guides</span>
          <kbd>⌘ K</kbd>
        </Dialog.Trigger>
      )}
      <Dialog.Portal>
        <Dialog.Backdrop className="command-backdrop" />
        <Dialog.Popup initialFocus={input} className="command-dialog">
          <Dialog.Title className="sr-only">Search icons and guides</Dialog.Title>
          <Dialog.Description className="sr-only">
            Use the arrow keys and Enter to open a result.
          </Dialog.Description>
          <div className="command-input">
            <ChromeIcon name="search" />
            <input
              ref={input}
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
          <div className="command-results" id={listId} role="listbox" aria-label="Search results">
            {groups.map(({ label, results: items }) => (
              <div key={label} role="group" aria-labelledby={`${listId}-${label}`}>
                <div className="command-group-label" id={`${listId}-${label}`}>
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
                      onMouseMove={() => setActive(index)}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => choose(href)}
                    >
                      <GerakIcon name={icon} size={17} trigger="manual" />
                      <span>{label}</span>
                      <small>{group}</small>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          {!results.length && (
            <p className="command-empty" role="status">
              No results. Try “paper plane” or “install”.
            </p>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
