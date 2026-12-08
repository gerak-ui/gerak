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
      <header className="inspector-heading">
        <div className="inspector-title">
          <Dialog.Title id="inspector-title">{name}</Dialog.Title>
          {pro && <span className="pro-pill">PRO</span>}
          <span className="inspector-category">{category}</span>
        </div>
        <Dialog.Close className="button compact square" aria-label="Close icon details">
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
    <div className="inspector-preview" id="preview">
      <button
        type="button"
        className="inspector-play"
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
      <div className="inspector-pose">
        <span className="inspector-label">State</span>
        <div className="inspector-states" role="group" aria-label="Icon state">
          {icon.states.map((value) => (
            <button
              type="button"
              key={value}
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
    <footer className="inspector-links" id="props">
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
      <div className="inspector-content">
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
        <Collapsible.Root className="inspector-customize">
          <Collapsible.Trigger
            className="inspector-customize-trigger"
            onClick={() => customize.current?.play({ gesture: true })}
          >
            <GerakIcon ref={customize} name="gear" size={16} sound={audible} trigger="manual" />
            Customize
            <span>
              {variant[0].toUpperCase() + variant.slice(1)} · {size} px
            </span>
            <ChromeIcon name="chevron" size={14} />
          </Collapsible.Trigger>
          <Collapsible.Panel className="inspector-customize-panel" keepMounted>
            <div className="inspector-customize-content">
              <div className="inspector-style" role="group" aria-label="Icon style">
                {iconStyles.map((value) => (
                  <button
                    type="button"
                    key={value}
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
              <div className="inspector-settings">
                <label>
                  Size
                  <span className="inspector-select">
                    <select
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
                    <ChromeIcon name="chevron" size={12} />
                  </span>
                </label>
                <label>
                  Primary
                  <input
                    type="color"
                    value={primary}
                    onChange={(e) => setPrimary(e.target.value)}
                  />
                </label>
                <label>
                  Accent
                  <input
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
      <div className="inspector-content inspector-pro-content">
        {audition ? (
          <ProAuditionInspector icon={audition} audible={audible} />
        ) : (
          <div className="inspector-preview" id="preview">
            <div className="inspector-play">
              <ProPreviewImage id={entry.id} size={72} />
            </div>
          </div>
        )}
        <section className="inspector-pro-access" aria-label="Pro availability">
          <div className="inspector-pro-copy">
            <strong>Gerak Pro</strong>
            <p>All styles, colors, and code.</p>
          </div>
          <div className="inspector-pro-actions">
            <p>
              <strong>From $19</strong>
              <span>One-time payment</span>
            </p>
            <button type="button" className="button inspector-unlock" disabled>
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
        <Dialog.Backdrop className="inspector-backdrop" />
        <Dialog.Popup
          id="library-inspector"
          className="icon-inspector inspector-dialog"
          data-tier={rendered && typeof rendered !== 'string' ? 'pro' : 'free'}
        >
          <div className="inspector-shell">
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
