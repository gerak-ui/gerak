<script>
  import Icon from './Icon.svelte';
  import icon from 'gerak-ui/icons/eye-closed';
  let view;
  export function play(value) {
    view?.play(value);
  }
  export function stop() {
    view?.stop();
  }
</script>

<Icon {...$$props} {icon} bind:this={view} />
