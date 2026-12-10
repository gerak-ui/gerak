<script>
  import { getContext, onDestroy } from 'svelte';
  import { readable } from 'svelte/store';
  import {
    cancelAudio,
    iconAttributes,
    playIcon,
    prepareIcon,
    resolveOptions,
    stopIcon,
  } from 'gerak-ui/svelte/action';

  export let icon;
  export let sound = undefined;
  export let volume = undefined;
  export let variant = undefined;
  export let trigger = undefined;
  export let soundBaseUrl = undefined;
  export let size = undefined;
  export let state = undefined;
  export let label = undefined;
  export let primaryColor = undefined;
  export let accentColor = undefined;
  export let style = '';

  const settings = getContext('gerak:settings') ?? readable({});
  let node,
    previous = state;
  $: options = {
    ...resolveOptions($settings, { sound, volume, variant, trigger, soundBaseUrl }),
    size,
    state,
    label,
    primaryColor,
    accentColor,
  };
  $: ({ style: tokens, ...attributes } = iconAttributes(icon, options));
  $: css = Object.entries(tokens)
    .map(([key, value]) => key + ':' + value)
    .join(';');
  $: art = icon.art(options.variant);
  $: if (node) refreshAudio(node, options.sound, options.volume, options.soundBaseUrl);
  $: if (previous !== state) {
    previous = state;
    if (options.trigger !== 'manual') play({ state: state ?? icon.states[0] });
  }

  function refreshAudio(element, sound, volume, soundBaseUrl) {
    cancelAudio(element);
    prepareIcon(icon, { sound, volume, soundBaseUrl });
  }
  export function play(value) {
    if (node) playIcon(node, icon, options, value);
  }
  export function stop() {
    if (node) stopIcon(node);
  }
  onDestroy(stop);
</script>

<svg
  {...attributes}
  {...$$restProps}
  style={css + ';' + style}
  bind:this={node}
  on:click={() => {
    if (options.trigger === 'click') play({ gesture: true });
  }}
  on:pointerenter={(event) => {
    if (options.trigger === 'hover' && event.pointerType !== 'touch') play({ sound: false });
  }}
>
  {@html art}
</svg>
