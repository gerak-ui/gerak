import { useState } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { getIcon, iconNames, type IconStyle } from 'gerak-ui';
import { GerakProvider } from 'gerak-ui/react';
import { CodeBlock, CopyCode, CopyPage, TabList, TryIcon, Variants } from '@/components/ui';
import { guides, type Guide } from '@/data/guideCatalog';
import { registry } from '@/data/library';
import { docsCodeLanguage } from '@/utils/docsMarkdown';

const snippets = {
  React: `import { useRef } from "react";
import { Bell, GerakProvider, type GerakHandle } from "gerak-ui/react";
import { registerAllSounds } from "gerak-ui/sounds";

registerAllSounds();

export function Notifications() {
  const bell = useRef<GerakHandle>(null);
  return (
    <GerakProvider sound volume={0.45}>
      <button aria-label="Ring the bell" onClick={() => bell.current?.play()}>
        <Bell ref={bell} trigger="manual" />
      </button>
    </GerakProvider>
  );
}`,
  Vue: `<script setup>
import { ref } from "vue";
import { Bell, GerakProvider } from "gerak-ui/vue";
import { registerAllSounds } from "gerak-ui/sounds";
registerAllSounds();
const bell = ref(null);
</script>

<template>
  <GerakProvider sound :volume="0.45">
    <button aria-label="Ring the bell" @click="bell?.play()">
      <Bell ref="bell" trigger="manual" />
    </button>
  </GerakProvider>
</template>`,
  Svelte: `<script>
  import { Bell, GerakProvider } from "gerak-ui/svelte";
  import { registerAllSounds } from "gerak-ui/sounds";
  registerAllSounds();
  let bell;
</script>

<GerakProvider sound volume={0.45}>
  <button aria-label="Ring the bell" on:click={() => bell?.play()}>
    <Bell bind:this={bell} trigger="manual" />
  </button>
</GerakProvider>`,
  Vanilla: `<button id="ring" aria-label="Ring the bell">
  <gerak-icon name="bell" trigger="manual"></gerak-icon>
</button>
<script type="module">
  import { defineGerakElement, gerak } from "gerak-ui/element";
  import { registerAllSounds } from "gerak-ui/sounds";
  defineGerakElement();
  registerAllSounds();
  gerak.set({ sound: true, volume: 0.45 });
  const button = document.querySelector("#ring");
  button.addEventListener("click", () => button.firstElementChild.play());
</script>`,
};
type Framework = keyof typeof snippets;

export function GuideContent({ guide, audible }: { guide: Guide; audible: boolean }) {
  const [volume, setVolume] = useState(0.45);
  const [sound, setSound] = useState(true);
  const [variant, setVariant] = useState<IconStyle>('duotone');
  return (
    <>
      <div className="eyebrow font-mono text-[11px] leading-[1.4] font-medium tracking-[0.055em] text-muted">
        GUIDES
      </div>
      <div className="docs-page-heading flex flex-wrap items-center justify-between gap-x-[10px] gap-y-1">
        <h1 className="m-0 text-[clamp(33px,5vw,52px)] leading-[1.08] font-[635] tracking-[-0.06em]">
          {guides[guide].title}
        </h1>
        <CopyPage path={`/docs/#${guide}`} prompt="Help me use this Gerak guide." />
      </div>
      <p className="docs-intro mb-[23px]">{guides[guide].summary}</p>
      {guide === 'api' && (
        <>
          <section aria-labelledby="icon-props-heading">
            <h2 id="icon-props-heading">Props</h2>
            <dl className="icon-props [&>div]:grid [&>div]:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] [&>div]:gap-2 [&>div]:border-b [&>div]:border-line [&>div]:py-2 [&>div]:text-[13px] [&_dd]:text-muted [&_dt]:font-mono [&_dt]:[overflow-wrap:anywhere]">
              <div>
                <dt>state</dt>
                <dd>
                  Icon-specific. Pick a state in the <a href="/library/">Library inspector</a>.
                </dd>
              </div>
              <div>
                <dt>variant</dt>
                <dd>duotone (default), outline, or solid.</dd>
              </div>
              <div>
                <dt>size</dt>
                <dd>24 px by default.</dd>
              </div>
              <div>
                <dt>trigger</dt>
                <dd>click (default), hover, manual, or state. Hover is silent.</dd>
              </div>
              <div>
                <dt>sound / volume</dt>
                <dd>Sound is off by default; volume defaults to 0.45.</dd>
              </div>
              <div>
                <dt>primaryColor / accentColor</dt>
                <dd>Override the inherited CSS color tokens.</dd>
              </div>
              <div>
                <dt>label</dt>
                <dd>Decorative by default. Add a label to expose the icon as an image.</dd>
              </div>
            </dl>
          </section>
          <section aria-labelledby="icon-playback-heading">
            <h2 id="icon-playback-heading">Playback</h2>
            <p>
              Use a containing button for keyboard access. Set <code>trigger="manual"</code> and
              call <code>play()</code> from its click handler. Pass a state to play that pose; call{' '}
              <code>stop()</code> to stop playback.
            </p>
            <p>
              Per-icon settings override the nearest provider. Reduced motion skips animation
              without hiding the selected state. See <a href="#install">Quick Start</a> for
              framework examples and <a href="#sound">Sound &amp; Motion</a> for audio setup.
            </p>
          </section>
        </>
      )}
      {guide === 'install' && (
        <section aria-label="Install and try Gerak">
          <div className="install mt-5">
            <CodeBlock
              code="bun add gerak-ui"
              copyLabel="Copy install command"
              markdownLanguage="sh"
              inline
            />
          </div>
          <div className="doc-example my-[10px] flex flex-wrap items-center gap-[10px] rounded-[8px] border border-line bg-panel p-[9px] text-[13px] [--gerak-surface:var(--raised)]">
            <TryIcon name="bell" size={34} className="button" label="Try the quick-start bell" />
            <span data-markdown>Try the bell, then copy the example for your framework.</span>
          </div>
          <Tabs.Root
            defaultValue="React"
            className="code-box docs-code min-w-0 rounded-[10px] border border-line"
          >
            <TabList label="Framework" values={Object.keys(snippets)} className="m-[6px]" />
            {(Object.keys(snippets) as Framework[]).map((framework) => (
              <Tabs.Panel
                key={framework}
                value={framework}
                className="snippet relative rounded-b-[9px] border-t border-line bg-panel"
                keepMounted
              >
                <pre
                  className="min-w-0 overflow-auto rounded-b-[9px] border-0 bg-panel p-[13px] pr-[42px] font-mono text-xs leading-[1.65]"
                  tabIndex={0}
                  aria-label={`${framework} quick start`}
                  data-markdown-heading={framework}
                  data-language={docsCodeLanguage[framework]}
                >
                  <code>{snippets[framework]}</code>
                </pre>
                <div className="absolute top-[6px] right-[6px]">
                  <CopyCode text={snippets[framework]} label="Copy example" iconOnly />
                </div>
              </Tabs.Panel>
            ))}
          </Tabs.Root>
          <p>
            Use a bundler or import map for bare imports. Names like <code>Bell</code> and{' '}
            <code>BellIcon</code> are aliases. A component’s settings override its nearest provider;
            Vanilla uses <code>gerak.set()</code>.
          </p>
          <h2 id="pro-install">Installing @gerak-ui/pro</h2>
          <p>
            If you have a <code>@gerak-ui/pro</code> license key from Polar, add the private
            registry to your project’s <code>.npmrc</code>:
          </p>
          <CodeBlock
            code={`@gerak-ui:registry=https://registry.gerak.dev/\n//registry.gerak.dev/:_authToken=YOUR_POLAR_LICENSE_KEY`}
            copyLabel="Copy .npmrc configuration"
            markdownLanguage="ini"
          />
          <p>Then install the Pro pack alongside Core:</p>
          <CodeBlock
            code="npm install gerak-ui @gerak-ui/pro"
            copyLabel="Copy Pro install command"
            markdownLanguage="sh"
            inline
          />
        </section>
      )}
      {guide === 'sound' && (
        <section aria-label="Sound and motion demo">
          <p>
            The SDK is silent by default. Opt in with <code>sound</code> and call{' '}
            <code>registerAllSounds()</code> to register the bundled recordings. Use{' '}
            <code>volume</code> from 0 to 1; synthesized cues cover unavailable recordings.
          </p>
          <GerakProvider sound={sound && audible} volume={volume}>
            <div className="doc-example my-[10px] flex flex-wrap items-center gap-[10px] rounded-[8px] border border-line bg-panel p-[9px] text-[13px] [--gerak-surface:var(--raised)]">
              <TryIcon name="check" size={34} className="button" label="Play sound demo" />
              <button
                type="button"
                className="button compact"
                aria-pressed={sound && audible}
                disabled={!audible}
                onClick={() => setSound(!sound)}
              >
                {!audible ? 'Site sound off' : sound ? 'Demo sound on' : 'Demo sound off'}
              </button>
              <label className="flex items-center gap-[6px]">
                Volume{' '}
                <input
                  className="max-w-[104px]"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(event) => setVolume(Number(event.target.value))}
                />{' '}
                <output>{volume.toFixed(2)}</output>
              </label>
            </div>
          </GerakProvider>
          <p>
            Icons play on click by default, not hover. Use <code>trigger="manual"</code> and call{' '}
            <code>play()</code> from a button so keyboard activation works.{' '}
            <code>prefers-reduced-motion</code> skips animation; an explicit state still renders.
          </p>
        </section>
      )}
      {guide === 'styles' && (
        <section aria-label="Style demo">
          <p>
            Primary defaults to Gerak blue (<code>#00B2FF</code>). Set <code>--gerak-primary</code>{' '}
            and <code>--gerak-accent</code> with CSS, Tailwind utilities, or the adapter color
            props. Leave the accent unset for a tint of the primary color.
          </p>
          <Variants variant={variant} setVariant={setVariant}>
            {(tabs, panel) => (
              <div className="doc-example my-[10px] flex flex-wrap items-center gap-[10px] rounded-[8px] border border-line bg-panel p-[9px] text-[13px] [--gerak-surface:var(--raised)]">
                {tabs}
                {panel(
                  <TryIcon
                    name="bookmark"
                    size={36}
                    variant={variant}
                    className="button"
                    label="Play style demo"
                  />,
                )}
              </div>
            )}
          </Variants>
          <pre
            className="min-w-0 overflow-auto rounded-[8px] border border-line bg-panel p-[13px] font-mono text-xs leading-[1.65]"
            tabIndex={0}
            data-language="tsx"
          >
            <code>{`<Bookmark variant="${variant}"\n  className="[--gerak-primary:#00B2FF] [--gerak-accent:#baeaff]" />`}</code>
          </pre>
        </section>
      )}
      {guide === 'shadcn' && (
        <section aria-label="Registry commands">
          <p>Use shadcn to add each icon to your project as an editable React component.</p>
          <div className="registry-list grid grid-cols-3 gap-[6px] max-[580px]:grid-cols-1">
            {iconNames.map((name) => (
              <div
                className="flex flex-wrap items-center gap-[5px] rounded-[8px] border border-line p-[6px] text-[13px]"
                key={name}
              >
                <TryIcon name={name} size={20} className="button compact" />
                <span>{getIcon(name).name}</span>
                <div className="ml-auto">
                  <CopyCode
                    text={registry(name)}
                    label={`Copy ${getIcon(name).name} command`}
                    iconOnly
                  />
                </div>
                <pre hidden data-language="sh" data-markdown-heading={getIcon(name).name}>
                  <code>{registry(name)}</code>
                </pre>
              </div>
            ))}
          </div>
        </section>
      )}
      {guide === 'custom' && (
        <section aria-label="Build a custom icon">
          <div className="doc-example my-[10px] flex flex-wrap items-center gap-[10px] rounded-[8px] border border-line bg-panel p-[9px] text-[13px] [--gerak-surface:var(--raised)]">
            <TryIcon name="upload" className="button" label="Play upload example" />
            <span data-markdown>Split the tray and arrow into separate moving layers.</span>
          </div>
          <ol className="list-decimal pl-[21px]">
            <li>
              Draw an original 24×24 SVG with a clear silhouette and named{' '}
              <code>data-rig-layer</code> groups.
            </li>
            <li>
              Anchor each moving group in SVG coordinates. Author short click-triggered tracks and
              keep a recognizable reduced-motion pose.
            </li>
            <li>
              Bring any short MP3 you have permission to share, map it as an <code>effectUrl</code>{' '}
              on the first cue, and keep a synthetic fallback.
            </li>
          </ol>
          <p>
            <a href="https://github.com/gerak-ui/gerak/blob/main/CONTRIBUTING.md">
              Read the contribution guide ↗
            </a>
          </p>
        </section>
      )}
    </>
  );
}
