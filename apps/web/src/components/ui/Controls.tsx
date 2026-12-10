import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { getIcon, iconStyles, type IconName, type IconStyle } from 'gerak-ui';
import { GerakIcon, type GerakHandle } from 'gerak-ui/react';
import { nextPose } from '@/data/library';
import { TabList } from './TabList';

export function TryIcon({
  name,
  size = 24,
  variant,
  label,
  className,
  sound,
  handleRef,
  onPlay,
}: {
  name: IconName;
  size?: number;
  variant?: IconStyle;
  label?: string;
  className?: string;
  sound?: boolean;
  handleRef?: Ref<GerakHandle>;
  onPlay?: () => void;
}) {
  const internalRef = useRef<GerakHandle>(null);
  const setRef = (node: GerakHandle | null) => {
    internalRef.current = node;
    if (typeof handleRef === 'function') handleRef(node);
    else if (handleRef && 'current' in handleRef) {
      (handleRef as { current: GerakHandle | null }).current = node;
    }
  };
  const spring = useRef<Animation | undefined>(undefined);
  const [state, setState] = useState<string>();
  const icon = getIcon(name);
  const reversible =
    name === 'bookmark' || name === 'toggle' || name === 'heart' || name === 'volume';
  return (
    <button
      type="button"
      className={className}
      aria-label={label ?? `Play ${icon.name}`}
      aria-pressed={
        reversible ? state === 'on' || state === 'saved' || state === 'liked' : undefined
      }
      onPointerDown={() => spring.current?.cancel()}
      onClick={(event) => {
        if (
          event.currentTarget.classList.contains('tile-trigger') &&
          matchMedia('(prefers-reduced-motion: no-preference)').matches
        ) {
          spring.current?.cancel();
          spring.current = event.currentTarget.animate(
            [
              { transform: 'translateY(1px)' },
              { transform: 'translateY(-0.6px)', offset: 0.45 },
              { transform: 'translateY(0.2px)', offset: 0.75 },
              { transform: 'translateY(0)' },
            ],
            { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
          );
        }
        const next = nextPose(name, state);
        setState(next);
        internalRef.current?.play({ state: next, gesture: true });
        onPlay?.();
      }}
    >
      <GerakIcon
        ref={setRef}
        name={name}
        size={size}
        state={state}
        trigger="manual"
        variant={variant}
        sound={sound}
      />
    </button>
  );
}

export function Variants({
  variant,
  setVariant,
  children,
}: {
  variant: IconStyle;
  setVariant: (value: IconStyle) => void;
  children: (tabs: ReactNode, panel: (content: ReactNode) => ReactNode) => ReactNode;
}) {
  return (
    <Tabs.Root value={variant} onValueChange={(value) => setVariant(value as IconStyle)}>
      {children(
        <TabList
          className="variants [&_button]:capitalize"
          label="Icon style"
          values={iconStyles}
        />,
        (content) => (
          <Tabs.Panel value={variant}>{content}</Tabs.Panel>
        ),
      )}
    </Tabs.Root>
  );
}

export function useCopyMotion() {
  const copy = useRef<GerakHandle>(null);
  const check = useRef<GerakHandle>(null);
  async function write(text: string) {
    copy.current?.play({ gesture: true });
    await navigator.clipboard.writeText(text);
    check.current?.play({ sound: false });
  }
  return { copy, check, write };
}

export function CopyCode({
  text,
  label = 'Copy',
  iconOnly = false,
}: {
  text: string;
  label?: string;
  iconOnly?: boolean;
}) {
  const [result, setResult] = useState<{ text: string; message: string }>();
  const { copy, check, write } = useCopyMotion();
  const message = result?.text === text ? result.message : '';
  const copied = message === 'Copied';
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setResult(undefined), 2000);
    return () => window.clearTimeout(timer);
  }, [copied, result]);
  return (
    <span className="copy-action relative inline-flex flex-none">
      <button
        className={`button compact copy-button ${iconOnly ? 'square' : ''}`.trim()}
        data-copied={copied || undefined}
        type="button"
        aria-label={label}
        title={label}
        onClick={async () => {
          try {
            await write(text);
            setResult({ text, message: 'Copied' });
          } catch {
            setResult({ text, message: 'Copy failed. Select and copy the text.' });
          }
        }}
      >
        <span
          className="copy-symbol pointer-events-none relative grid size-4 place-items-center"
          aria-hidden="true"
        >
          <span
            className={`col-start-1 row-start-1 flex items-center justify-center motion-safe:transition-[opacity,transform] motion-safe:duration-200 motion-safe:ease-[var(--ease-out)] ${
              copied ? 'scale-50 opacity-0' : 'scale-100 opacity-100'
            }`}
          >
            <GerakIcon ref={copy} name="copy" size={16} trigger="manual" />
          </span>
          <span
            className={`col-start-1 row-start-1 flex items-center justify-center text-accent motion-safe:transition-[opacity,transform] motion-safe:duration-200 motion-safe:ease-[var(--ease-out)] ${
              copied ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
            }`}
          >
            <GerakIcon ref={check} name="check" size={16} trigger="manual" />
          </span>
        </span>
        {!iconOnly && (
          <span
            className="copy-label pointer-events-none flex min-w-[43px] items-center justify-start text-left"
            aria-hidden="true"
          >
            {copied ? 'Copied' : 'Copy'}
          </span>
        )}
      </button>
      <span
        role="status"
        className={
          message && message !== 'Copied'
            ? 'copy-error absolute top-full right-0 z-[4] w-[165px] rounded-[8px] border border-edge bg-raised p-2 text-xs'
            : 'sr-only'
        }
      >
        {message}
      </span>
    </span>
  );
}
