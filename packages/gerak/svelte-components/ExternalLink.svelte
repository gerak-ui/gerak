<script>
  import Icon from './Icon.svelte';
  import icon from 'gerak-ui/icons/external-link';
  let view;
  export function play(value) {
    view?.play(value);
  }
  export function stop() {
    view?.stop();
  }
</script>

<Icon {...$$props} {icon} bind:this={view} />
