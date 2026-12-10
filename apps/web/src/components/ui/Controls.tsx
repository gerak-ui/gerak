import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { getIcon, iconStyles, type IconName, type IconStyle } from 'gerak';
import { GerakIcon, type GerakHandle } from 'gerak/react';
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
  handleRef?: RefObject<GerakHandle | null>;
  onPlay?: () => void;
}) {
  const internalRef = useRef<GerakHandle>(null);
  const ref = handleRef ?? internalRef;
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
        ref.current?.play({ state: next, gesture: true });
        onPlay?.();
      }}
    >
      <GerakIcon
        ref={ref}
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
  const { copy, write } = useCopyMotion();
  const message = result?.text === text ? result.message : '';
  useEffect(() => {
    if (message !== 'Copied') return;
    const timer = window.setTimeout(() => setResult(undefined), 2000);
    return () => window.clearTimeout(timer);
  }, [message, result]);
  return (
    <span className="copy-action relative inline-flex flex-none">
      <button
        className={`button compact copy-button ${iconOnly ? 'square' : ''}`.trim()}
        data-copied={message === 'Copied' || undefined}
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
          className="copy-symbol pointer-events-none flex items-center justify-center"
          aria-hidden="true"
        >
          <GerakIcon ref={copy} name="copy" size={16} trigger="manual" />
        </span>
        {!iconOnly && (
          <span
            className="copy-label pointer-events-none flex min-w-[43px] items-center justify-start text-left"
            aria-hidden="true"
          >
            {message === 'Copied' ? 'Copied' : 'Copy'}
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
