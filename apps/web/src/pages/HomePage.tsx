import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Tabs } from '@base-ui/react/tabs';
import { getIcon, type IconName, type IconStyle } from 'gerak';
import { GerakIcon, GerakProvider, type GerakHandle } from 'gerak/react';
import { IconDrawer } from '@/components/IconDrawer';
import { PricingSection } from '@/components/PricingSection';
import { CodeBlock, CodeMark, Highlighter, IconTile, TabList } from '@/components/ui';
import { registry } from '@/data/library';
import { signatures } from '@/data/signature';
import type { ColorSettings } from '@/utils/iconColors';

import alloLicense from '@/assets/fonts/Allo-OFL.txt?url';
import caveatLicense from '@/assets/fonts/Caveat-OFL.txt?url';

const commands = {
  bun: 'bun add gerak',
  npm: 'npm install gerak',
  pnpm: 'pnpm add gerak',
  shadcn: registry('bell'),
};
const sampler = [
  'bell',
  'bookmark',
  'gift',
  'upload',
  'check',
  'toggle',
] as const satisfies readonly IconName[];

function ContextDemo() {
  const [saved, setSaved] = useState(false);
  const icon = useRef<GerakHandle>(null);
  return (
    <section className="context-demo" aria-label="Try an icon in a button">
      <div>
        <span className="context-demo-label">A little interaction</span>
        <p>Motion feels better in context.</p>
      </div>
      <button
        type="button"
        className="context-demo-button"
        aria-pressed={saved}
        onClick={() => {
          const next = !saved;
          setSaved(next);
          icon.current?.play({ state: next ? 'saved' : 'unsaved', gesture: true });
        }}
      >
        <GerakIcon
          ref={icon}
          name="bookmark"
          size={20}
          state={saved ? 'saved' : 'unsaved'}
          trigger="manual"
        />
        {saved ? 'Saved' : 'Save for later'}
      </button>
    </section>
  );
}
type Manager = keyof typeof commands;

function Install() {
  return (
    <section className="install" aria-label="Install gerak">
      <Tabs.Root className="install-tabs" defaultValue="bun">
        <TabList label="Package manager" values={Object.keys(commands)}>
          <Tabs.Indicator className="install-indicator" aria-hidden="true" />
        </TabList>
        {(Object.keys(commands) as Manager[]).map((name) => (
          <Tabs.Panel className="install-command" value={name} key={name}>
            <CodeBlock code={commands[name]} copyLabel="Copy install command" prompt="$ " inline />
          </Tabs.Panel>
        ))}
      </Tabs.Root>
    </section>
  );
}

function IconTiles({
  names,
  size,
  variant,
  setVariant,
  settings,
  onPlay,
}: {
  names: readonly IconName[];
  size: number;
  variant: IconStyle;
  setVariant: (value: IconStyle) => void;
  settings: ColorSettings;
  onPlay: () => void;
}) {
  return (
    <Dialog.Root<IconName>>
      {({ payload }) => (
        <>
          <GerakProvider variant={variant}>
            {names.length ? (
              <div className="icon-grid">
                {names.map((name) => (
                  <IconTile
                    key={name}
                    name={name}
                    size={size}
                    colors={signatures[name][settings.theme]}
                    previewOnEnter
                    onPlay={onPlay}
                    showLabel={false}
                    inspect={
                      <Dialog.Trigger
                        className="button compact tile-inspect"
                        payload={name}
                        aria-label={`Inspect ${getIcon(name).name}`}
                        onClick={(event) => event.stopPropagation()}
                      >
                        <CodeMark size={14} />
                      </Dialog.Trigger>
                    }
                  />
                ))}
              </div>
            ) : (
              <p className="empty" role="status">
                No icons found. Try “paper plane”, “switch”, or “confirm”.
              </p>
            )}
          </GerakProvider>
          {payload && (
            <IconDrawer
              key={payload}
              name={payload}
              size={size}
              variant={variant}
              setVariant={setVariant}
              settings={settings}
            />
          )}
        </>
      )}
    </Dialog.Root>
  );
}

export function HomePage({ settings }: { settings: ColorSettings }) {
  const [variant, setVariant] = useState<IconStyle>('duotone');
  const [hintComplete, setHintComplete] = useState(false);
  const [entrance, setEntrance] = useState(
    () => matchMedia('(prefers-reduced-motion: no-preference)').matches,
  );
  useEffect(() => {
    if (!entrance) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const cancel = () => {
      if (preference.matches) setEntrance(false);
    };
    cancel();
    preference.addEventListener('change', cancel);
    return () => preference.removeEventListener('change', cancel);
  }, [entrance]);
  return (
    <main className="page home-column" id="main" data-home-entrance={entrance || undefined}>
      <link rel="license" href={alloLicense} />
      <link rel="license" href={caveatLicense} />
      <section aria-label="Icon sampler">
        <h1 className="home-title">Icons in motion.</h1>
        <div className="home-sampler">
          <p
            className="play-annotation"
            data-complete={hintComplete || undefined}
            aria-hidden="true"
          >
            <svg
              className="play-arrow"
              viewBox="0 0 46 32"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                className="play-arrow-wide"
                pathLength="1"
                d="M43 25C29 27 27 9 4 12m9-7-10 7 11 4"
              />
              <path
                className="play-arrow-mobile"
                pathLength="1"
                d="M43 14C31 19 20 12 4 19m8-7-9 7 11 4"
              />
            </svg>
            <span className="play-lettering">
              {'give one a click'.split('').map((letter, index) => (
                <span
                  className="play-letter"
                  key={index}
                  style={{ '--letter': index } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>
          </p>
          <IconTiles
            names={sampler}
            size={24}
            variant={variant}
            setVariant={setVariant}
            settings={settings}
            onPlay={() => setHintComplete(true)}
          />
        </div>
        <p className="intro">
          Gerak makes animated SVG icons with three styles, colors you can set in CSS, and optional{' '}
          <Highlighter action="highlight" delayMs={610}>
            soft, tactile sound.
          </Highlighter>{' '}
          Use them in React, Vue, Svelte, or plain HTML with no runtime dependencies. Install from
          the{' '}
          <a href="/docs/#shadcn">
            <Highlighter action="underline" delayMs={1040}>
              shadcn registry
            </Highlighter>
          </a>{' '}
          or give your coding agent{' '}
          <a href="/llms.txt">
            <Highlighter action="underline" delayMs={1220}>
              llms.txt
            </Highlighter>
          </a>
          .
        </p>
        <Install />
      </section>
      <ContextDemo />
      <PricingSection />
    </main>
  );
}
