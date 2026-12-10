import { useEffect, useRef, useState } from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { Dialog } from '@base-ui/react/dialog';
import { getIcon, iconStyles, type Icon, type IconName, type IconStyle } from 'gerak';
import { GerakIcon, IconView, type GerakHandle } from 'gerak/react';
import { example, formats, iconCategories, nextPose, type Format } from '@/data/library';
import { useProAudition } from '@/data/proAuditions';
import type { ProIconEntry } from '@/data/proCatalog';
import { gerakBlue, gerakBlueColors, type Colors } from '@/data/signature';
import { scrollToIconSection } from '@/utils/routes';
import { ChromeIcon } from './ChromeIcon';
import { CodeBlock } from './CodeBlock';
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
      <header className="inspector-heading flex items-center justify-between gap-3 border-b border-line py-[10px] pr-3 pl-4 max-[580px]:py-[6px]">
        <div className="inspector-title flex min-w-0 items-center gap-2">
          <Dialog.Title
            className="min-w-0 truncate text-[18px] leading-[1.3] font-semibold tracking-[-0.035em]"
            id="inspector-title"
          >
            {name}
          </Dialog.Title>
          {pro && (
            <span className="pro-pill rounded-[5px] border border-line bg-soft px-[5px] py-[3px] font-mono text-[9px] leading-[1.1] font-semibold tracking-[0.02em] text-muted">
              PRO
            </span>
          )}
          <span className="inspector-category truncate text-[11px] text-muted max-[580px]:hidden">
            {category}
          </span>
        </div>
        <Dialog.Close
          className="button compact square size-8 shrink-0 border-transparent bg-transparent hover:bg-soft hover:text-ink max-[580px]:size-11"
          aria-label="Close icon details"
        >
          <ChromeIcon name="close" size={16} />
        </Dialog.Close>
      </header>
      <Dialog.Description id="inspector-description" className="sr-only">
        {description}
      </Dialog.Description>
    </>
  );
}

function InspectorPreview({
  icon,
  state,
  setState,
  next,
  size,
  variant,
  colors,
  audible,
}: {
  icon: Icon;
  state: string;
  setState: (value: string) => void;
  next: string;
  size: number;
  variant: IconStyle;
  colors: Colors;
  audible: boolean;
}) {
  const handle = useRef<GerakHandle>(null);
  function play(value: string) {
    setState(value);
    handle.current?.play({ state: value, gesture: true });
  }
  return (
    <div className="inspector-preview flex items-center gap-4 max-[580px]:gap-3" id="preview">
      <button
        type="button"
        className="inspector-play grid size-20 flex-none place-items-center rounded-[8px] border border-line bg-panel [--gerak-surface:var(--panel)] hover:border-edge [&>svg]:scale-150"
        aria-label={`Play ${icon.name} preview`}
        onClick={() => play(next)}
      >
        <IconView
          ref={handle}
          icon={icon}
          size={size}
          state={state}
          variant={variant}
          primaryColor={colors[0]}
          accentColor={colors[1]}
          sound={audible}
          trigger="manual"
        />
      </button>
      <div className="inspector-pose grid min-w-0 gap-2">
        <span className="inspector-label text-[11px] text-muted">State</span>
        <div className="inspector-states flex flex-wrap gap-1" role="group" aria-label="Icon state">
          {icon.states.map((value) => (
            <button
              type="button"
              key={value}
              className="min-h-8 rounded-[7px] border border-transparent px-[9px] text-xs capitalize text-muted hover:bg-soft hover:text-ink aria-[pressed=true]:border-line aria-[pressed=true]:bg-soft aria-[pressed=true]:text-ink max-[580px]:min-h-11"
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

function InspectorLinks() {
  return (
    <footer
      className="inspector-links flex justify-between gap-3 text-[11px] text-muted [&_a:hover]:text-ink [&_a:hover]:underline"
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
  const customize = useRef<GerakHandle>(null);
  const styleHandles = useRef<Partial<Record<IconStyle, GerakHandle | null>>>({});
  const [state, setState] = useState(icon.states[0]);
  const [variant, setVariant] = useState(initialVariant);
  const [size, setSize] = useState(initialSize);
  const [primary, setPrimary] = useState(colors[0]);
  const [accent, setAccent] = useState(colors[1]);
  const [format, setFormat] = useState<Format>('React');
  const code = example(format, {
    name,
    state,
    variant,
    size,
    primaryColor: primary,
    accentColor: accent,
  });
  useEffect(() => {
    if (!section) return;
    const frame = requestAnimationFrame(() => scrollToIconSection(section, false));
    return () => cancelAnimationFrame(frame);
  }, [section]);
  return (
    <>
      <InspectorHeading
        name={icon.name}
        description={icon.description}
        category={iconCategories[name]}
      />
      <div className="inspector-content grid min-h-0 auto-rows-max gap-3 overflow-y-auto overscroll-contain p-4 [scrollbar-width:thin] max-[580px]:px-4 max-[580px]:pt-3 max-[580px]:pb-4">
        <InspectorPreview
          icon={icon}
          state={state}
          setState={setState}
          next={nextPose(name, state)}
          size={size}
          variant={variant}
          colors={[primary, accent]}
          audible={audible}
        />
        <Collapsible.Root className="inspector-customize border-t border-line pt-1">
          <Collapsible.Trigger
            className="inspector-customize-trigger flex min-h-9 w-full items-center gap-2 text-left text-xs max-[580px]:min-h-11 [&[aria-expanded='true']>svg:last-child]:rotate-180"
            onClick={() => customize.current?.play({ gesture: true })}
          >
            <GerakIcon ref={customize} name="gear" size={16} sound={audible} trigger="manual" />
            Customize
            <span className="ml-auto text-muted">
              {variant[0].toUpperCase() + variant.slice(1)} · {size} px
            </span>
            <ChromeIcon name="chevron" size={14} />
          </Collapsible.Trigger>
          <Collapsible.Panel
            className="inspector-customize-panel h-[var(--collapsible-panel-height)] overflow-hidden"
            keepMounted
          >
            <div className="inspector-customize-content grid gap-3 pt-2 pb-1">
              <div
                className="inspector-style grid grid-cols-3 gap-[2px] rounded-[8px] bg-soft p-[3px]"
                role="group"
                aria-label="Icon style"
              >
                {iconStyles.map((value) => (
                  <button
                    type="button"
                    key={value}
                    className="flex min-h-8 items-center justify-center gap-[6px] rounded-[6px] border border-transparent text-xs capitalize text-muted aria-[pressed=true]:border-line aria-[pressed=true]:bg-raised aria-[pressed=true]:text-ink max-[580px]:min-h-11"
                    aria-pressed={variant === value}
                    onClick={() => {
                      setVariant(value);
                      styleHandles.current[value]?.play({ gesture: true });
                    }}
                  >
                    <GerakIcon
                      ref={(node) => {
                        styleHandles.current[value] = node;
                      }}
                      name={name}
                      size={16}
                      variant={value}
                      trigger="manual"
                      sound={audible}
                    />
                    {value}
                  </button>
                ))}
              </div>
              <div className="inspector-settings flex items-center gap-3 max-[580px]:justify-between max-[580px]:gap-[10px]">
                <label className="mr-auto flex items-center gap-[6px] text-[11px] text-muted max-[580px]:flex-col max-[580px]:items-start max-[580px]:gap-1">
                  Size
                  <span className="inspector-select relative inline-flex min-w-[84px]">
                    <select
                      className="min-h-8 w-full max-w-full appearance-none rounded-[6px] border border-line bg-raised pr-7 pl-[10px] text-xs text-ink max-[580px]:min-h-11"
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
                    <span className="pointer-events-none absolute top-1/2 right-[9px] -translate-y-1/2">
                      <ChromeIcon name="chevron" size={12} />
                    </span>
                  </span>
                </label>
                <label className="flex items-center gap-[6px] text-[11px] text-muted max-[580px]:flex-col max-[580px]:items-start max-[580px]:gap-1">
                  Primary
                  <input
                    className="size-8 rounded-[6px] border border-line bg-raised p-[3px] max-[580px]:size-11"
                    type="color"
                    value={primary}
                    onChange={(e) => setPrimary(e.target.value)}
                  />
                </label>
                <label className="flex items-center gap-[6px] text-[11px] text-muted max-[580px]:flex-col max-[580px]:items-start max-[580px]:gap-1">
                  Accent
                  <input
                    className="size-8 rounded-[6px] border border-line bg-raised p-[3px] max-[580px]:size-11"
                    type="color"
                    value={accent ?? gerakBlue}
                    onChange={(e) => setAccent(e.target.value)}
                  />
                </label>
              </div>
            </div>
          </Collapsible.Panel>
        </Collapsible.Root>
        <CodeBlock
          id="code"
          code={code}
          copyLabel={`Copy ${format} code`}
          codeLabel={`${format} code`}
          toolbar={
            <select
              className="min-h-8 max-w-full rounded-[6px] border border-transparent bg-transparent px-[6px] text-xs text-ink max-[580px]:min-h-11"
              aria-label="Code format"
              value={format}
              onChange={(e) => setFormat(e.target.value as Format)}
            >
              {formats.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          }
        />
        <InspectorLinks />
      </div>
    </>
  );
}

function ProAuditionInspector({ icon, audible }: { icon: Icon; audible: boolean }) {
  const [state, setState] = useState(icon.states[0]);
  return (
    <InspectorPreview
      icon={icon}
      state={state}
      setState={setState}
      next={icon.preview}
      size={48}
      variant="duotone"
      colors={gerakBlueColors.light}
      audible={audible}
    />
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
      <div className="inspector-content inspector-pro-content grid min-h-0 auto-rows-max gap-3 overflow-y-auto overscroll-contain p-4 [scrollbar-width:thin] max-[580px]:px-4 max-[580px]:pt-3 max-[580px]:pb-4">
        {audition ? (
          <ProAuditionInspector icon={audition} audible={audible} />
        ) : (
          <div className="inspector-preview flex items-center gap-4 max-[580px]:gap-3" id="preview">
            <div className="inspector-play grid size-20 flex-none place-items-center rounded-[8px] border border-line bg-panel [--gerak-surface:var(--panel)]">
              <ProPreviewImage id={entry.id} size={72} />
            </div>
          </div>
        )}
        <section
          className="inspector-pro-access grid gap-[14px] rounded-[8px] border border-line bg-panel p-[14px]"
          aria-label="Pro availability"
        >
          <div className="inspector-pro-copy">
            <strong className="text-[13px] font-semibold">Gerak Pro</strong>
            <p className="mt-[3px] text-xs text-muted">All styles, colors, and code.</p>
          </div>
          <div className="inspector-pro-actions flex flex-wrap items-center justify-between gap-2">
            <p className="grid gap-[2px] text-xs">
              <strong>From $19</strong>
              <span className="text-[11px] text-muted">One-time payment</span>
            </p>
            <button
              type="button"
              className="button inspector-unlock min-h-9 cursor-not-allowed bg-soft text-xs text-muted"
              disabled
            >
              Checkout coming soon
            </button>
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
          className="icon-inspector inspector-dialog fixed top-1/2 left-1/2 z-[31] flex max-h-[min(760px,calc(100dvh-32px))] w-[min(520px,calc(100%-32px))] min-w-0 -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[10px] border border-line bg-raised shadow-[0_20px_70px_#0003] outline-none data-[tier=pro]:w-[min(460px,calc(100%-32px))] max-[580px]:max-h-[calc(100dvh-24px)] max-[580px]:w-[calc(100%-24px)] max-[580px]:data-[tier=pro]:w-[min(460px,calc(100%-24px))]"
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
