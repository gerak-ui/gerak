<script>
  import { getContext, setContext } from 'svelte';
  import { readable, writable } from 'svelte/store';
  import { resolveOptions } from 'gerak-ui/svelte/action';

  export let sound = undefined;
  export let volume = undefined;
  export let variant = undefined;
  export let trigger = undefined;
  export let soundBaseUrl = undefined;

  const parent = getContext('gerak:settings') ?? readable({});
  const options = writable({});
  setContext('gerak:settings', options);
  $: options.set(resolveOptions($parent, { sound, volume, variant, trigger, soundBaseUrl }));
</script>

<slot />
