import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  type CSSProperties,
  type ReactNode,
  type SVGProps,
} from 'react';
import { resolveOptions, type GerakOptions } from './config';
import type { Icon } from './icon';
import {
  cancelAudio,
  iconAttributes,
  playIcon,
  prepareIcon,
  stopIcon,
  type GerakHandle,
  type IconOptions,
  type PlayOptions,
} from './runtime';

export type GerakIconProps = Omit<SVGProps<SVGSVGElement>, keyof IconOptions | 'ref' | 'name'> &
  IconOptions & { title?: string };
const Settings = /* @__PURE__ */ createContext<GerakOptions>({});

export function GerakProvider({
  children,
  sound,
  volume,
  variant,
  trigger,
  soundBaseUrl,
}: GerakOptions & { children?: ReactNode }) {
  const parent = useContext(Settings);
  const options = useMemo(
    () => resolveOptions(parent, { sound, volume, variant, trigger, soundBaseUrl }),
    [parent, sound, volume, variant, trigger, soundBaseUrl],
  );
  return <Settings.Provider value={options}>{children}</Settings.Provider>;
}

export const IconView = /* @__PURE__ */ forwardRef<GerakHandle, GerakIconProps & { icon: Icon }>(
  function IconView(
    {
      icon,
      state,
      size,
      label,
      title,
      sound,
      volume,
      variant,
      trigger,
      soundBaseUrl,
      primaryColor,
      accentColor,
      style,
      onClick,
      onPointerEnter,
      ...props
    },
    ref,
  ) {
    const svg = useRef<SVGSVGElement>(null);
    const previous = useRef({ icon, state });
    const settings = resolveOptions(useContext(Settings), {
      sound,
      volume,
      variant,
      trigger,
      soundBaseUrl,
    });
    const options = { ...settings, state, size, label: label ?? title, primaryColor, accentColor };
    const markup = useMemo(
      () => ({ __html: icon.art(settings.variant) }),
      [icon, settings.variant],
    );
    const { style: tokens, ...attributes } = iconAttributes(icon, options);
    const play = (value?: string | PlayOptions) => {
      if (svg.current) playIcon(svg.current, icon, options, value);
    };
    useImperativeHandle(ref, () => ({
      play,
      stop: () => {
        if (svg.current) stopIcon(svg.current);
      },
    }));
    useEffect(() => {
      const node = svg.current;
      return () => {
        if (node) stopIcon(node);
      };
    }, [icon, settings.variant]);
    useEffect(() => {
      const node = svg.current;
      prepareIcon(icon, settings);
      return () => {
        if (node) cancelAudio(node);
      };
    }, [icon, settings.sound, settings.volume, settings.soundBaseUrl]);
    useEffect(() => {
      const changed = previous.current.icon === icon && previous.current.state !== state;
      previous.current = { icon, state };
      if (changed && settings.trigger !== 'manual') play({ state: state ?? icon.states[0] });
    }, [state, icon, settings.trigger]);
    return (
      <svg
        {...attributes}
        {...props}
        ref={svg}
        style={{ ...tokens, ...style } as CSSProperties}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented && settings.trigger === 'click') play({ gesture: true });
        }}
        onPointerEnter={(event) => {
          onPointerEnter?.(event);
          if (
            !event.defaultPrevented &&
            event.pointerType !== 'touch' &&
            settings.trigger === 'hover'
          )
            play({ sound: false });
        }}
        dangerouslySetInnerHTML={markup}
      />
    );
  },
);

export function reactIcon(icon: Icon) {
  return forwardRef<GerakHandle, GerakIconProps>(function GerakIcon(props, ref) {
    return <IconView {...props} icon={icon} ref={ref} />;
  });
}
