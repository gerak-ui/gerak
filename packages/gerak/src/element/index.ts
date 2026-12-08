import { gerak, type Trigger } from '../config';
import { getIcon, iconNames, iconStyles, type IconName, type IconStyle } from '../icons';
import { mountIcon, type PlayOptions } from '../runtime';

export { gerak };
export function defineGerakElement() {
  if (typeof customElements === 'undefined' || customElements.get('gerak-icon')) return;
  class GerakElement extends HTMLElement {
    static observedAttributes = [
      'name',
      'variant',
      'size',
      'sound',
      'volume',
      'state',
      'trigger',
      'label',
      'sound-base-url',
    ];
    private mounted?: ReturnType<typeof mountIcon>;
    private name?: IconName;
    connectedCallback() {
      this.renderIcon();
    }
    disconnectedCallback() {
      this.mounted?.destroy();
      this.mounted = undefined;
    }
    attributeChangedCallback() {
      if (this.isConnected) this.renderIcon();
    }
    play(value?: string | PlayOptions) {
      this.mounted?.play(value);
    }
    stop() {
      this.mounted?.stop();
    }
    private renderIcon() {
      const get = (key: string) => this.getAttribute(key) ?? undefined;
      const numeric = (key: string) =>
        get(key) !== undefined && Number.isFinite(Number(get(key))) ? Number(get(key)) : undefined;
      const name = get('name') as IconName;
      if (name !== this.name || !iconNames.includes(name)) {
        this.mounted?.destroy();
        this.mounted = undefined;
        this.name = name;
      }
      if (!iconNames.includes(name)) return;
      const variant = get('variant') as IconStyle,
        trigger = get('trigger') as Trigger;
      const options = {
        variant: iconStyles.includes(variant) ? variant : undefined,
        trigger: ['click', 'manual', 'hover', 'state'].includes(trigger) ? trigger : undefined,
        size: numeric('size'),
        volume: numeric('volume'),
        state: get('state'),
        label: get('label'),
        soundBaseUrl: get('sound-base-url'),
        sound: this.hasAttribute('sound') ? get('sound') !== 'false' : undefined,
      };
      if (this.mounted) this.mounted.update(options);
      else this.mounted = mountIcon(this, getIcon(name), options);
    }
  }
  customElements.define('gerak-icon', GerakElement);
}

defineGerakElement();
