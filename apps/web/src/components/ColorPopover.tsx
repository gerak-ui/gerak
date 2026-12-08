import type { CSSProperties } from 'react';
import { Popover } from '@base-ui/react/popover';
import type { IconName } from 'gerak';
import { ChromeIcon } from '@/components/ui';
import { palettes, type ColorSettings } from '@/utils/iconColors';

function ColorControls({ settings, name }: { settings: ColorSettings; name: IconName }) {
  const { preset, setColors, setPreset } = settings;
  const colors = settings.colorsFor(name);
  return (
    <div className="color-tools">
      <div className="swatches" role="group" aria-label="Color presets">
        {palettes.map(({ name, swatch }, i) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            title={name}
            aria-pressed={preset === i}
            style={{ '--swatch': swatch } as CSSProperties}
            onClick={() => setPreset(i)}
          />
        ))}
      </div>
      <label>
        Primary
        <input
          type="color"
          value={colors[0]}
          onChange={(event) => setColors([event.target.value, colors[1]])}
        />
      </label>
      <label>
        Accent
        <input
          type="color"
          value={colors[1] ?? colors[0]}
          onChange={(event) => setColors([colors[0], event.target.value])}
        />
      </label>
    </div>
  );
}

export function ColorPopover({
  settings,
  name = 'bell',
  align = 'end',
}: {
  settings: ColorSettings;
  name?: IconName;
  align?: 'start' | 'end';
}) {
  const [primary, accent] = settings.colorsFor(name);
  return (
    <Popover.Root>
      <Popover.Trigger className="button compact">
        <span className="color-chip" style={{ background: accent ?? primary }} /> Colors{' '}
        <ChromeIcon name="chevron" size={12} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner align={align} sideOffset={8} className="color-positioner">
          <Popover.Popup className="color-popup">
            <Popover.Title className="popup-title">Icon colors</Popover.Title>
            <ColorControls settings={settings} name={name} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
