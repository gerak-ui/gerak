import { getIcon, type IconName } from '../icons';
import { mountIcon, type IconOptions } from '../runtime';
export {
  mountIcon,
  iconAttributes,
  playIcon,
  prepareIcon,
  stopIcon,
  cancelAudio,
  type IconOptions,
  type PlayOptions,
} from '../runtime';
export { defaults, resolveOptions, type GerakOptions } from '../config';
export { getIcon, type Icon, type IconName } from '../icons';

type Params = IconOptions & { name: IconName };
export function gerakIcon(node: Element, params: Params) {
  let mounted = mountIcon(node, getIcon(params.name), params);
  let name = params.name;
  return {
    update(next: Params) {
      if (next.name !== name) {
        mounted.destroy();
        name = next.name;
        mounted = mountIcon(node, getIcon(name), next);
      } else mounted.update(next);
    },
    destroy() {
      mounted.destroy();
    },
  };
}
