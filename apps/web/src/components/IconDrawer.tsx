import { useRef, useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Tabs } from '@base-ui/react/tabs';
import { getIcon, type IconName, type IconStyle } from 'gerak';
import { GerakIcon, type GerakHandle } from 'gerak/react';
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
      <Dialog.Backdrop className="drawer-backdrop" />
      <Dialog.Popup className="drawer">
        <div className="drawer-body">
          <div className="drawer-top">
            <div>
              <div className="eyebrow">ICON DETAILS</div>
              <Dialog.Title>{icon.name}</Dialog.Title>
            </div>
            <Dialog.Close className="button compact square" aria-label="Close icon details">
              <ChromeIcon name="close" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="drawer-description">{icon.description}</Dialog.Description>
          <Variants variant={variant} setVariant={setVariant}>
            {(tabs, panel) => (
              <>
                {panel(
                  <button
                    className="drawer-stage"
                    type="button"
                    aria-label={`Replay ${icon.name}`}
                    onClick={() => play(icon.motion[state] ? state : nextPose(name, state))}
                  >
                    <GerakIcon
                      ref={handle}
                      name={name}
                      state={state}
                      size={88}
                      variant={variant}
                      trigger="manual"
                      primaryColor={primaryColor}
                      accentColor={accentColor}
                    />
                    <span>Replay</span>
                  </button>,
                )}
                <div className="drawer-controls">
                  {tabs}
                  <ColorPopover settings={settings} name={name} />
                </div>
              </>
            )}
          </Variants>
          <div className="segments states" role="group" aria-label="Icon state">
            {icon.states.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={state === value}
                onClick={() => play(value)}
              >
                {value}
              </button>
            ))}
          </div>
          <h3 className="code-heading">Code</h3>
          <Tabs.Root defaultValue="React" className="code-box">
            <TabList label="Code format" values={formats} className="formats" />
            {formats.map((format) => (
              <Tabs.Panel key={format} value={format} className="snippet">
                <pre aria-label={`${format} code`} tabIndex={0}>
                  <code>{code(format)}</code>
                </pre>
                <CopyCode text={code(format)} label="Copy code" iconOnly />
              </Tabs.Panel>
            ))}
          </Tabs.Root>
        </div>
      </Dialog.Popup>
    </Dialog.Portal>
  );
}
