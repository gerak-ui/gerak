import { useEffect, useRef, useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Tabs } from '@base-ui/react/tabs';
import { getIcon, iconStyles, type Icon, type IconName, type IconStyle } from 'gerak-ui';
import { IconView, type GerakHandle } from 'gerak-ui/react';
import { example, formats, iconCategories, nextPose, type Format } from '@/data/library';
import { useProAudition } from '@/data/proAuditions';
import type { ProIconEntry } from '@/data/proCatalog';
import { proOffer } from '@/data/proOffer';
import { gerakBlue, gerakBlueColors, type Colors } from '@/data/signature';
import { scrollToIconSection } from '@/utils/routes';
import { ChromeIcon } from './ChromeIcon';
import { CopyCode } from './Controls';
import { ProPreviewImage } from './ProPreviewImage';

type InspectorProps = {
  name: IconName;
  audible: boolean;
  initialVariant: IconStyle;
  initialSize: number;
  colors: Colors;
  section?: string;
};

function InspectorHeading({
  name,
  description,
  category,
  pro = false,
}: {
  name: string;
  description: string;
  category: string;
  pro?: boolean;
}) {
  return (
    <>
      <header className="inspector-heading flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="inspector-title flex min-w-0 items-center gap-2">
          <Dialog.Title
            className="min-w-0 truncate text-[16px] leading-[1.3] font-semibold tracking-[-0.025em]"
            id="inspector-title"
          >
            {name}
          </Dialog.Title>
          {pro && (
            <span className="pro-pill rounded-full border border-line bg-soft px-[7px] py-[2px] font-mono text-[9px] leading-[1.2] font-semibold tracking-[0.03em] text-muted">
              PRO
            </span>
          )}
          <span className="inspector-category truncate rounded-full bg-soft px-2 py-[2px] text-[11px] font-medium text-muted max-[580px]:hidden">
            {category}
          </span>
        </div>
        <Dialog.Close
          className="grid size-7 shrink-0 place-items-center rounded-[7px] text-muted hover:bg-soft hover:text-ink max-[580px]:size-10"
          aria-label="Close icon details"
        >
          <ChromeIcon name="close" size={15} />
        </Dialog.Close>
      </header>
      <Dialog.Description id="inspector-description" className="sr-only">
        {description}
      </Dialog.Description>
    </>
  );
}

function InspectorLinks() {
  return (
    <footer
      className="inspector-links flex items-center justify-between gap-3 pt-0.5 text-[11px] text-muted [&_a:hover]:text-ink [&_a:hover]:underline [&_a:hover]:underline-offset-[3px]"
      id="props"
    >
      <a href="/docs/#install">
        Quick start <span aria-hidden="true">↗</span>
      </a>
      <a href="/docs/#api">
        API reference <span aria-hidden="true">↗</span>
      </a>
    </footer>
  );
}

export function IconInspectorContent({
  name,
  audible,
  initialVariant,
  initialSize,
  colors,
  section,
}: InspectorProps) {
  const icon = getIcon(name);
  const handle = useRef<GerakHandle>(null);
  const [state, setState] = useState(icon.states[0]);
  const [variant, setVariant] = useState(initialVariant);
  const [size, setSize] = useState(initialSize);
  const [primary, setPrimary] = useState(colors[0]);
  const [accent, setAccent] = useState(colors[1]);
  const [format, setFormat] = useState<Format>('React');
  const colorsCustomized = primary !== colors[0] || accent !== colors[1];
  const code = example(format, {
    name,
    state,
    variant,
    size,
    primaryColor: primary,
    accentColor: accent,
  });

  function play(value: string) {
    setState(value);
    handle.current?.play({ state: value, gesture: true });
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.code !== 'Space' || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'BUTTON' ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      const next = nextPose(name, state);
      setState(next);
      handle.current?.play({ state: next, gesture: true });
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [name, state]);

  useEffect(() => {
    if (!section) return;
    const frame = requestAnimationFrame(() => scrollToIconSection(section, false));
    return () => cancelAnimationFrame(frame);
  }, [section]);

  const segmentTrackClass = 'relative grid gap-[2px] rounded-[8px] bg-soft p-[3px]';
  const segmentIndicatorClass =
    'pointer-events-none absolute top-[var(--active-tab-top)] left-[var(--active-tab-left)] h-[var(--active-tab-height)] w-[var(--active-tab-width)] rounded-[6px] border border-line bg-raised shadow-[0_1px_2px_color-mix(in_srgb,var(--ink)_7%,transparent)] motion-safe:transition-[left,top,width,height] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]';
  const segmentButtonClass =
    'relative z-[1] flex min-h-[28px] items-center justify-center rounded-[6px] px-2 text-xs font-medium capitalize text-muted hover:text-ink aria-[selected=true]:text-ink max-[580px]:min-h-9';

  return (
    <>
      <InspectorHeading
        name={icon.name}
        description={icon.description}
        category={iconCategories[name]}
      />
      <div className="inspector-content grid min-h-0 auto-rows-max gap-4 overflow-y-auto overscroll-contain p-4 [scrollbar-width:thin]">
        <div
          className="inspector-workbench grid grid-cols-[140px_minmax(0,1fr)] items-stretch gap-4 max-[580px]:grid-cols-1 max-[580px]:gap-3"
          id="preview"
        >
          <button
            type="button"
            className="inspector-play group relative flex min-h-[140px] flex-col items-center justify-center rounded-[12px] border border-line bg-panel bg-[radial-gradient(circle,var(--line)_1px,transparent_1px)] bg-[length:14px_14px] [--gerak-surface:var(--panel)] hover:border-edge max-[580px]:min-h-[120px] motion-safe:transition-[border-color,transform] motion-safe:duration-150 motion-safe:ease-[var(--ease-out)] motion-safe:active:scale-[0.97] motion-safe:active:duration-[80ms] [&>svg]:scale-125"
            aria-label={`Play ${icon.name} preview`}
            onClick={() => play(nextPose(name, state))}
          >
            <IconView
              ref={handle}
              icon={icon}
              size={Math.min(Math.max(size, 28), 44)}
              state={state}
              variant={variant}
              primaryColor={primary}
              accentColor={accent}
              sound={audible}
              trigger="manual"
            />
            <span className="pointer-events-none absolute bottom-2 text-[10px] font-medium text-muted/70 transition-colors group-hover:text-muted">
              Click
              <span className="max-[580px]:hidden"> or Space</span>
            </span>
          </button>

          <div className="inspector-controls flex min-w-0 flex-col justify-between gap-2.5">
            <div className="grid gap-1">
              <span className="text-[11px] font-medium text-muted">State</span>
              <Tabs.Root value={state} onValueChange={(value) => play(String(value))}>
                <Tabs.List
                  className={segmentTrackClass}
                  style={{ gridTemplateColumns: `repeat(${icon.states.length}, minmax(0, 1fr))` }}
                  aria-label="Icon state"
                >
                  {icon.states.map((value) => (
                    <Tabs.Tab
                      key={value}
                      value={value}
                      className={segmentButtonClass}
                      onClick={() => {
                        if (state === value) play(value);
                      }}
                    >
                      {value}
                    </Tabs.Tab>
                  ))}
                  <Tabs.Indicator className={segmentIndicatorClass} />
                </Tabs.List>
              </Tabs.Root>
            </div>

            <div className="grid gap-1">
              <span className="text-[11px] font-medium text-muted">Style</span>
              <Tabs.Root value={variant} onValueChange={(value) => setVariant(value as IconStyle)}>
                <Tabs.List className={`${segmentTrackClass} grid-cols-3`} aria-label="Icon style">
                  {iconStyles.map((value) => (
                    <Tabs.Tab key={value} value={value} className={segmentButtonClass}>
                      {value}
                    </Tabs.Tab>
                  ))}
                  <Tabs.Indicator className={segmentIndicatorClass} />
                </Tabs.List>
              </Tabs.Root>
            </div>

            <div className="inspector-settings flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <label className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                <span>Size</span>
                <span className="inspector-select relative inline-flex">
                  <select
                    className="min-h-[30px] appearance-none rounded-[7px] border border-line bg-panel pr-6 pl-2 text-xs font-medium text-ink hover:border-edge max-[580px]:min-h-9"
                    aria-label="Icon size"
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                  >
                    {[...new Set([20, 24, 32, 40, 48, 64, initialSize])]
                      .sort((a, b) => a - b)
                      .map((value) => (
                        <option key={value} value={value}>
                          {value} px
                        </option>
                      ))}
                  </select>
                  <span className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-muted">
                    <ChromeIcon name="chevron" size={11} />
                  </span>
                </span>
              </label>

              <div className="flex items-center gap-2">
                <label className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                  <span>Primary</span>
                  <input
                    className="size-[26px] rounded-[6px] border border-line bg-panel p-[2px] hover:border-edge max-[580px]:size-9"
                    type="color"
                    aria-label="Primary color"
                    value={primary}
                    onChange={(e) => setPrimary(e.target.value)}
                  />
                </label>
                <label className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                  <span>Accent</span>
                  <input
                    className="size-[26px] rounded-[6px] border border-line bg-panel p-[2px] hover:border-edge max-[580px]:size-9"
                    type="color"
                    aria-label="Accent color"
                    value={accent ?? gerakBlue}
                    onChange={(e) => setAccent(e.target.value)}
                  />
                </label>
                {colorsCustomized && (
                  <button
                    type="button"
                    className="rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium text-muted hover:bg-soft hover:text-ink"
                    aria-label="Reset colors"
                    onClick={() => {
                      setPrimary(colors[0]);
                      setAccent(colors[1]);
                    }}
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <section
          className="code-display code-display-block min-w-0 overflow-hidden rounded-[10px] border border-line bg-panel text-xs"
          id="code"
          aria-label="Icon code"
        >
          <div className="code-display-toolbar flex items-center justify-between gap-2 border-b border-line bg-raised px-2 py-[5px]">
            <Tabs.Root
              value={format}
              onValueChange={(value) => setFormat(value as Format)}
              className="min-w-0"
            >
              <Tabs.List
                className="relative flex min-w-0 items-center gap-[2px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                aria-label="Code format"
              >
                {formats.map((value) => (
                  <Tabs.Tab
                    key={value}
                    value={value}
                    className="relative z-[1] min-h-[26px] shrink-0 rounded-[6px] px-2 text-xs text-muted transition-colors hover:text-ink aria-[selected=true]:font-medium aria-[selected=true]:text-ink"
                  >
                    {value}
                  </Tabs.Tab>
                ))}
                <Tabs.Indicator className="pointer-events-none absolute top-[var(--active-tab-top)] left-[var(--active-tab-left)] h-[var(--active-tab-height)] w-[var(--active-tab-width)] rounded-[6px] bg-soft motion-safe:transition-[left,top,width,height] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]" />
              </Tabs.List>
            </Tabs.Root>
            <div className="[&_.button]:min-h-[26px] [&_.button]:border-transparent [&_.button]:bg-transparent [&_.button:hover]:bg-soft">
              <CopyCode text={code} label={`Copy ${format} code`} />
            </div>
          </div>
          <pre
            className="m-0 max-h-[230px] min-w-0 overflow-auto border-0 bg-panel p-3.5 font-mono text-[11.5px] leading-[1.65] [scrollbar-width:thin]"
            tabIndex={0}
            aria-label={`${format} code`}
          >
            <code>{code}</code>
          </pre>
        </section>

        <InspectorLinks />
      </div>
    </>
  );
}

function ProAuditionInspector({ icon, audible }: { icon: Icon; audible: boolean }) {
  const [state, setState] = useState(icon.states[0]);
  const handle = useRef<GerakHandle>(null);

  function play(value: string) {
    setState(value);
    handle.current?.play({ state: value, gesture: true });
  }

  return (
    <div
      className="inspector-workbench grid grid-cols-[120px_minmax(0,1fr)] items-center gap-4 max-[580px]:grid-cols-1"
      id="preview"
    >
      <button
        type="button"
        className="inspector-play group relative flex min-h-[120px] flex-col items-center justify-center rounded-[12px] border border-line bg-panel bg-[radial-gradient(circle,var(--line)_1px,transparent_1px)] bg-[length:14px_14px] [--gerak-surface:var(--panel)] hover:border-edge [&>svg]:scale-125"
        aria-label={`Play ${icon.name} preview`}
        onClick={() => play(icon.preview)}
      >
        <IconView
          ref={handle}
          icon={icon}
          size={44}
          state={state}
          variant="duotone"
          primaryColor={gerakBlueColors.light[0]}
          accentColor={gerakBlueColors.light[1]}
          sound={audible}
          soundBaseUrl=""
          trigger="manual"
        />
        <span className="pointer-events-none absolute bottom-2 text-[10px] font-medium text-muted/70 transition-colors group-hover:text-muted">
          Click to play
        </span>
      </button>
      <div className="grid gap-1.5">
        <span className="text-[11px] font-medium text-muted">State</span>
        <div
          className="grid gap-[2px] rounded-[8px] bg-soft p-[3px]"
          style={{ gridTemplateColumns: `repeat(${icon.states.length}, minmax(0, 1fr))` }}
          role="group"
          aria-label="Icon state"
        >
          {icon.states.map((value) => (
            <button
              type="button"
              key={value}
              className="flex min-h-[28px] items-center justify-center rounded-[6px] border border-transparent px-2 text-xs font-medium capitalize text-muted hover:text-ink aria-[pressed=true]:border-line aria-[pressed=true]:bg-raised aria-[pressed=true]:text-ink"
              aria-pressed={state === value}
              onClick={() => play(value)}
            >
              {value}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProInspectorContent({
  entry,
  audible = false,
}: {
  entry: ProIconEntry;
  audible?: boolean;
}) {
  const audition = useProAudition(entry.id);
  return (
    <>
      <InspectorHeading
        name={entry.name}
        description={audition?.description ?? `Locked Pro preview of ${entry.name}.`}
        category={entry.category}
        pro
      />
      <div className="inspector-content inspector-pro-content grid min-h-0 auto-rows-max gap-4 overflow-y-auto overscroll-contain p-4 [scrollbar-width:thin]">
        {audition ? (
          <ProAuditionInspector icon={audition} audible={audible} />
        ) : (
          <div className="inspector-preview flex justify-center" id="preview">
            <div className="inspector-play flex min-h-[120px] w-full items-center justify-center rounded-[12px] border border-line bg-panel bg-[radial-gradient(circle,var(--line)_1px,transparent_1px)] bg-[length:14px_14px] [--gerak-surface:var(--panel)]">
              <ProPreviewImage id={entry.id} size={64} />
            </div>
          </div>
        )}
        <section
          className="inspector-pro-access grid gap-3.5 rounded-[10px] border border-line bg-panel p-3.5"
          aria-label="Pro availability"
        >
          <div className="inspector-pro-copy">
            <strong className="text-[13px] font-semibold">@gerak-ui/pro</strong>
            <p className="mt-[3px] text-xs text-muted">
              All styles, colors, code, private npm access, and lifetime updates.
            </p>
          </div>
          <div className="inspector-pro-actions flex flex-wrap items-center justify-between gap-2">
            <p className="grid gap-[2px] text-xs">
              <strong className="inline-flex items-baseline gap-1.5">
                <span>{proOffer.launchPrice}</span>
                <span className="font-mono text-[11px] font-normal text-muted/70 line-through">
                  {proOffer.regularPrice}
                </span>
              </strong>
              <span className="text-[11px] text-muted">One-time · {proOffer.badge}</span>
            </p>
            {proOffer.checkoutUrl ? (
              <a
                href={proOffer.checkoutUrl}
                target="_blank"
                rel="noreferrer"
                className="button strong inspector-unlock min-h-9 text-xs"
              >
                Get Pro <span aria-hidden="true">→</span>
              </a>
            ) : (
              <button
                type="button"
                className="button inspector-unlock min-h-9 cursor-not-allowed bg-soft text-xs text-muted"
                disabled
              >
                Checkout coming soon
              </button>
            )}
          </div>
        </section>
        <InspectorLinks />
      </div>
    </>
  );
}

export function IconInspector({
  name,
  proEntry,
  onClose,
  ...props
}: Omit<InspectorProps, 'name'> & {
  name?: IconName;
  proEntry?: ProIconEntry;
  onClose: () => void;
}) {
  const selection = proEntry ?? name;
  const retained = useRef(selection);
  if (selection) retained.current = selection;
  const rendered = selection ?? retained.current;
  return (
    <Dialog.Root open={Boolean(selection)} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="inspector-backdrop fixed inset-0 z-30 bg-[#05050880]" />
        <Dialog.Popup
          id="library-inspector"
          className="icon-inspector inspector-dialog fixed top-1/2 left-1/2 z-[31] flex max-h-[min(760px,calc(100dvh-32px))] w-[min(560px,calc(100%-32px))] min-w-0 -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[14px] border border-line bg-raised shadow-[0_24px_80px_#00000028] outline-none data-[tier=pro]:w-[min(460px,calc(100%-32px))] max-[580px]:max-h-[calc(100dvh-24px)] max-[580px]:w-[calc(100%-24px)] max-[580px]:data-[tier=pro]:w-[min(460px,calc(100%-24px))]"
          data-tier={rendered && typeof rendered !== 'string' ? 'pro' : 'free'}
        >
          <div className="inspector-shell flex min-h-0 flex-col overflow-hidden">
            {typeof rendered === 'string' ? (
              <IconInspectorContent key={rendered} name={rendered} {...props} />
            ) : (
              rendered && (
                <ProInspectorContent
                  key={`pro-${rendered.id}`}
                  entry={rendered}
                  audible={props.audible}
                />
              )
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
