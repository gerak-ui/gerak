import { useEffect, useState, type CSSProperties } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Tabs } from '@base-ui/react/tabs';
import { getIcon, iconNames, type IconName, type IconStyle } from 'gerak';
import { GerakProvider } from 'gerak/react';
import { IconDrawer } from '@/components/IconDrawer';
import { PricingSection } from '@/components/PricingSection';
import { ProductPreview } from '@/components/ProductPreview';
import { CodeBlock, CodeMark, Highlighter, IconTile, TabList, TryIcon } from '@/components/ui';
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

const usageSnippets = {
  React: `import { Bell } from "gerak/react";

export default function App() {
  return <Bell size={24} sound />;
}`,
  Vue: `<script setup>
import { Bell } from "gerak/vue";
</script>

<template>
  <Bell :size="24" sound />
</template>`,
  Svelte: `<script>
  import { Bell } from "gerak/svelte";
</script>

<Bell size={24} sound />`,
  HTML: `<gerak-icon name="bell" size="24" sound></gerak-icon>
<script type="module">
  import { defineGerakElement } from "gerak/element";
  defineGerakElement();
</script>`,
} as const;

type Manager = keyof typeof commands;
type UsageFramework = keyof typeof usageSnippets;

function Install() {
  return (
    <section className="install mt-5" aria-label="Install gerak">
      <Tabs.Root className="install-tabs" defaultValue="bun">
        <TabList
          label="Package manager"
          values={Object.keys(commands)}
          className="relative isolate mb-[5px] bg-transparent p-0 [&_button]:min-h-[26px]"
        >
          <Tabs.Indicator
            className="install-indicator pointer-events-none absolute top-0 left-0 -z-10 h-[var(--active-tab-height)] w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)] translate-y-[var(--active-tab-top)] rounded-[5px] border border-line bg-raised motion-safe:transition-transform motion-safe:duration-[220ms] motion-safe:ease-[var(--ease-detent)]"
            aria-hidden="true"
          />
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
  onPlay?: () => void;
}) {
  return (
    <Dialog.Root<IconName>>
      {({ payload }) => (
        <>
          <GerakProvider variant={variant}>
            {names.length ? (
              <div className="icon-grid grid grid-cols-6 gap-2 max-[580px]:grid-cols-3">
                {names.map((name) => (
                  <IconTile
                    key={name}
                    name={name}
                    size={size}
                    colors={signatures[name][settings.theme]}
                    previewOnEnter
                    showLabel={false}
                    onPlay={onPlay}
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
              <p
                className="empty rounded-[9px] border border-dashed border-edge p-[18px] text-center text-[13px] text-muted"
                role="status"
              >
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
  const [usageFramework, setUsageFramework] = useState<UsageFramework>('React');
  const [hasPlayed, setHasPlayed] = useState(false);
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
    <main
      className="page home-column mx-auto w-[min(680px,calc(100%-40px))] pt-[clamp(34px,5vh,48px)] pb-8 max-[580px]:pt-9"
      id="main"
      data-home-entrance={entrance || undefined}
    >
      <link rel="license" href={alloLicense} />
      <link rel="license" href={caveatLicense} />
      <section aria-label="Icon sampler">
        <h1 className="home-title m-0 font-display text-[clamp(32px,4.6vw,49px)] leading-[1.08] font-semibold tracking-[-0.06em]">
          Icons in motion.
        </h1>
        <div className="home-sampler relative mt-[18px]">
          <p
            className="play-annotation mb-[6px] ml-4 flex items-center gap-[3px] font-hand text-[22px] leading-none font-medium text-muted data-[played]:opacity-[0.42] motion-safe:transition-opacity motion-safe:duration-[280ms] motion-safe:ease-[var(--ease-out)] max-[580px]:pointer-events-none max-[580px]:absolute max-[580px]:right-3 max-[580px]:bottom-[calc(100%-5px)] max-[580px]:z-[1] max-[580px]:m-0 max-[580px]:text-[18px] min-[1160px]:absolute min-[1160px]:top-[calc(50%-12px)] min-[1160px]:left-[calc(100%+12px)] min-[1160px]:m-0 min-[1160px]:w-[min(230px,calc((100vw-680px)/2-24px))] min-[1160px]:-translate-y-1/2"
            data-played={hasPlayed || undefined}
            aria-hidden="true"
          >
            <svg
              className="play-arrow h-8 w-[46px] flex-none -rotate-[55deg] text-accent max-[580px]:h-[22px] max-[580px]:w-8 max-[580px]:rotate-0 min-[1160px]:w-10 min-[1160px]:rotate-0"
              viewBox="0 0 46 32"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                className="play-arrow-wide max-[580px]:hidden"
                pathLength="1"
                d="M43 25C29 27 27 9 4 12m9-7-10 7 11 4"
              />
              <path
                className="play-arrow-mobile hidden max-[580px]:inline max-[580px]:[stroke-width:1.35px] max-[580px]:[vector-effect:non-scaling-stroke]"
                pathLength="1"
                d="M43 14C31 19 20 12 4 19m8-7-9 7 11 4"
              />
            </svg>
            <span className="play-lettering whitespace-nowrap min-[1160px]:text-balance">
              {'give one a click'.split('').map((letter, index) => (
                <span
                  className="play-letter inline-block whitespace-pre"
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
            onPlay={() => setHasPlayed(true)}
          />
        </div>
        <p className="intro mt-[22px] text-[14px] leading-[1.55] text-muted [&_a]:text-ink [&_a]:underline [&_a]:decoration-edge [&_a]:underline-offset-[3px] [&_a:hover]:decoration-current">
          Gerak is a library of animated SVG icons for React, Vue, Svelte, and the web. Each icon
          comes in three styles, with customizable colors and{' '}
          <Highlighter action="highlight" delayMs={610}>
            optional sound
          </Highlighter>
          .
        </p>
        <div className="home-actions mt-5 flex flex-wrap items-center gap-2">
          <a className="button strong" href="/library/">
            Browse {iconNames.length} free icons{' '}
            <span className="docs-link-arrow" aria-hidden="true">
              →
            </span>
          </a>
          <a className="button" href="/docs/">
            Read docs
          </a>
        </div>
      </section>
      <ProductPreview />
      <section className="home-get-started mt-12" aria-labelledby="get-started-title">
        <h2
          className="font-display text-[20px] font-semibold tracking-[-0.025em]"
          id="get-started-title"
        >
          Add Gerak to your project.
        </h2>
        <p className="mt-[6px] text-[14px] leading-[1.6] text-muted [&_a]:rounded-[2px] [&_a]:text-ink">
          Install with your package manager, use the{' '}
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
        <div className="mt-3">
          <CodeBlock
            code={usageSnippets[usageFramework]}
            copyLabel={`Copy ${usageFramework} example`}
            codeLabel={`${usageFramework} usage example`}
            toolbar={
              <div className="flex items-center gap-2">
                <div
                  className="flex items-center gap-[2px]"
                  role="tablist"
                  aria-label="Usage framework"
                >
                  {(Object.keys(usageSnippets) as UsageFramework[]).map((framework) => (
                    <button
                      key={framework}
                      type="button"
                      role="tab"
                      aria-selected={usageFramework === framework}
                      className={`min-h-[26px] rounded-[6px] px-2 text-xs transition-colors duration-150 motion-safe:active:scale-95 ${
                        usageFramework === framework
                          ? 'bg-soft font-medium text-ink'
                          : 'text-muted hover:text-ink'
                      }`}
                      onClick={() => setUsageFramework(framework)}
                    >
                      {framework}
                    </button>
                  ))}
                </div>
                <TryIcon
                  name="bell"
                  size={16}
                  className="grid size-[26px] place-items-center rounded-[6px] border border-line bg-panel hover:border-edge hover:bg-soft motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-95"
                  label="Try Bell snippet live"
                />
              </div>
            }
          />
        </div>
      </section>
      <PricingSection />
    </main>
  );
}
