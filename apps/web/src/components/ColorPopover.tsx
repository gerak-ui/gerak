import type { CSSProperties } from 'react';
import { Popover } from '@base-ui/react/popover';
import type { IconName } from 'gerak-ui';
import { ChromeIcon } from '@/components/ui';
import { palettes, type ColorSettings } from '@/utils/iconColors';

function ColorControls({ settings, name }: { settings: ColorSettings; name: IconName }) {
  const { preset, setColors, setPreset } = settings;
  const colors = settings.colorsFor(name);
  return (
    <div className="color-tools grid gap-[10px]">
      <div className="swatches flex flex-wrap gap-[7px]" role="group" aria-label="Color presets">
        {palettes.map(({ name, swatch }, i) => (
          <button
            key={name}
            type="button"
            className="size-[22px] rounded-full border border-line bg-[var(--swatch)] aria-[pressed=true]:outline-2 aria-[pressed=true]:outline-offset-2 aria-[pressed=true]:outline-ink"
            aria-label={name}
            title={name}
            aria-pressed={preset === i}
            style={{ '--swatch': swatch } as CSSProperties}
            onClick={() => setPreset(i)}
          />
        ))}
      </div>
      <label className="flex items-center justify-between gap-2 rounded-[5px] text-xs text-muted has-[input[type='color']:focus-visible]:outline-2 has-[input[type='color']:focus-visible]:outline-offset-2 has-[input[type='color']:focus-visible]:outline-accent">
        Primary
        <input
          className="h-[25px] w-[31px] rounded-[5px] border border-edge p-[3px] focus:outline-none"
          type="color"
          value={colors[0]}
          onChange={(event) => setColors([event.target.value, colors[1]])}
        />
      </label>
      <label className="flex items-center justify-between gap-2 rounded-[5px] text-xs text-muted has-[input[type='color']:focus-visible]:outline-2 has-[input[type='color']:focus-visible]:outline-offset-2 has-[input[type='color']:focus-visible]:outline-accent">
        Accent
        <input
          className="h-[25px] w-[31px] rounded-[5px] border border-edge p-[3px] focus:outline-none"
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
        <span
          className="color-chip inline-block size-3 flex-none rounded-full border border-black/15"
          style={{ background: accent ?? primary }}
        />{' '}
        Colors <ChromeIcon name="chevron" size={12} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner align={align} sideOffset={8} className="color-positioner z-40">
          <Popover.Popup className="color-popup grid w-[200px] gap-[10px] rounded-[10px] border border-edge bg-raised p-3 shadow-[0_8px_24px_#0002]">
            <Popover.Title className="popup-title text-xs font-semibold text-ink">
              Icon colors
            </Popover.Title>
            <ColorControls settings={settings} name={name} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
