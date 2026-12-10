<script>
  import Icon from './Icon.svelte';
  import { close as icon } from 'gerak-ui/icons/plus';
  let view;
  export function play(value) {
    view?.play(value);
  }
  export function stop() {
    view?.stop();
  }
</script>

<Icon {...$$props} {icon} bind:this={view} />
