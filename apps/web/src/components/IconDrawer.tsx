import { useRef, useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Tabs } from '@base-ui/react/tabs';
import { getIcon, type IconName, type IconStyle } from 'gerak-ui';
import { GerakIcon, type GerakHandle } from 'gerak-ui/react';
import { ColorPopover } from '@/components/ColorPopover';
import { ChromeIcon, CopyCode, TabList, Variants } from '@/components/ui';
import { example, formats, nextPose, type Format } from '@/data/library';
import type { ColorSettings } from '@/utils/iconColors';

export function IconDrawer({
  name,
  size,
  variant,
  setVariant,
  settings,
}: {
  name: IconName;
  size: number;
  variant: IconStyle;
  setVariant: (value: IconStyle) => void;
  settings: ColorSettings;
}) {
  const handle = useRef<GerakHandle>(null);
  const icon = getIcon(name);
  const [state, setState] = useState(icon.states[0]);
  const [primaryColor, accentColor] = settings.colorsFor(name);
  const code = (format: Format) =>
    example(format, {
      name,
      state,
      size,
      variant,
      primaryColor,
      accentColor,
      surfaceColor: settings.theme === 'light' ? '#fafafa' : '#141416',
    });
  function play(next: string) {
    setState(next);
    handle.current?.play({ state: next, gesture: true });
  }
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="drawer-backdrop fixed inset-0 z-20 bg-[#05050880]" />
      <Dialog.Popup className="drawer fixed inset-y-0 right-0 z-[21] w-[min(464px,100%)] overflow-y-auto border-l border-line bg-bg shadow-[-14px_0_48px_#0002]">
        <div className="drawer-body grid gap-3 p-[25px]">
          <div className="drawer-top flex items-start justify-between gap-[9px]">
            <div>
              <div className="eyebrow font-mono text-[11px] leading-[1.4] font-medium tracking-[0.055em] text-muted">
                ICON DETAILS
              </div>
              <Dialog.Title className="text-[34px] leading-[1.06] font-[630] tracking-[-0.055em]">
                {icon.name}
              </Dialog.Title>
            </div>
            <Dialog.Close className="button compact square" aria-label="Close icon details">
              <ChromeIcon name="close" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="drawer-description text-[14px] text-muted">
            {icon.description}
          </Dialog.Description>
          <Variants variant={variant} setVariant={setVariant}>
            {(tabs, panel) => (
              <>
                {panel(
                  <button
                    className="drawer-stage group relative grid min-h-[164px] w-full place-items-center rounded-[12px] border border-line bg-panel bg-[radial-gradient(circle,var(--line)_1px,transparent_1px)] bg-[length:14px_14px] p-4 [--gerak-surface:var(--panel)] hover:border-edge"
                    type="button"
                    aria-label={`Replay ${icon.name}`}
                    onClick={() => play(icon.motion[state] ? state : nextPose(name, state))}
                  >
                    <GerakIcon
                      ref={handle}
                      name={name}
                      state={state}
                      size={80}
                      variant={variant}
                      trigger="manual"
                      primaryColor={primaryColor}
                      accentColor={accentColor}
                    />
                    <span className="pointer-events-none absolute bottom-2.5 text-[11px] font-medium text-muted/75 transition-colors group-hover:text-muted">
                      Click to replay
                    </span>
                  </button>,
                )}
                <div className="drawer-controls mt-[9px] flex flex-wrap items-center gap-[7px]">
                  {tabs}
                  <ColorPopover settings={settings} name={name} />
                </div>
              </>
            )}
          </Variants>
          <div
            className="segments states inline-flex w-fit flex-wrap items-center gap-[2px] rounded-[7px] bg-soft p-[2px]"
            role="group"
            aria-label="Icon state"
          >
            {icon.states.map((value) => (
              <button
                key={value}
                type="button"
                className="min-h-[27px] whitespace-nowrap rounded-[5px] border border-transparent px-[9px] py-[3px] text-xs font-[540] capitalize text-muted hover:text-ink aria-[pressed=true]:border-line aria-[pressed=true]:bg-raised aria-[pressed=true]:text-ink"
                aria-pressed={state === value}
                onClick={() => play(value)}
              >
                {value}
              </button>
            ))}
          </div>
          <h3 className="code-heading mt-[7px] text-[15px] font-semibold">Code</h3>
          <Tabs.Root
            defaultValue="React"
            className="code-box min-w-0 rounded-[10px] border border-line"
          >
            <TabList label="Code format" values={formats} className="formats m-[6px]" />
            {formats.map((format) => (
              <Tabs.Panel
                key={format}
                value={format}
                className="snippet relative rounded-b-[9px] border-t border-line bg-panel"
              >
                <pre
                  className="max-h-[245px] min-w-0 overflow-auto rounded-b-[9px] border-0 bg-panel p-[13px] pr-[42px] font-mono text-xs leading-[1.65]"
                  aria-label={`${format} code`}
                  tabIndex={0}
                >
                  <code>{code(format)}</code>
                </pre>
                <div className="absolute top-[6px] right-[6px]">
                  <CopyCode text={code(format)} label="Copy code" iconOnly />
                </div>
              </Tabs.Panel>
            ))}
          </Tabs.Root>
        </div>
      </Dialog.Popup>
    </Dialog.Portal>
  );
}
