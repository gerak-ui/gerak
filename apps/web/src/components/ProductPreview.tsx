import { useRef, useState } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { iconStyles, type IconStyle } from 'gerak';
import { GerakIcon, type GerakHandle } from 'gerak/react';

export function ProductPreview() {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [variant, setVariant] = useState<IconStyle>('duotone');
  const heart = useRef<GerakHandle>(null);
  const bookmark = useRef<GerakHandle>(null);
  const card = useRef<HTMLDivElement>(null);
  const reaction = useRef<Animation | null>(null);

  function respond() {
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    reaction.current?.cancel();
    reaction.current =
      card.current?.animate(
        [
          { transform: 'translateY(0) scale(1)' },
          { transform: 'translateY(1px) scale(0.995)', offset: 0.25 },
          { transform: 'translateY(-1px) scale(1.002)', offset: 0.65 },
          { transform: 'translateY(0) scale(1)' },
        ],
        { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      ) ?? null;
  }

  const actionButtonClass =
    'inline-flex min-h-[36px] items-center gap-[6px] rounded-full px-[10px] text-xs font-semibold text-muted [--gerak-accent:currentColor] [--gerak-primary:currentColor] aria-[pressed=true]:bg-[color-mix(in_srgb,var(--accent)_11%,transparent)] aria-[pressed=true]:text-accent [@media(hover:hover)_and_(pointer:fine)]:hover:bg-soft [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink [@media(hover:hover)_and_(pointer:fine)]:aria-[pressed=true]:hover:bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] [@media(hover:hover)_and_(pointer:fine)]:aria-[pressed=true]:hover:text-accent motion-safe:transition-[transform,background-color,color] motion-safe:duration-150 motion-safe:ease-[var(--ease-detent)] motion-safe:active:scale-95 motion-safe:active:duration-[80ms]';

  return (
    <section className="product-preview mt-10" aria-labelledby="product-preview-title">
      <div className="product-preview-intro">
        <h2
          className="font-display text-[20px] font-semibold tracking-[-0.025em]"
          id="product-preview-title"
        >
          Made for real interfaces.
        </h2>
      </div>
      <div className="product-preview-stage mt-5 grid justify-items-center gap-4 rounded-[16px] border border-line bg-soft px-[18px] pt-[clamp(24px,6vw,44px)] pb-[clamp(18px,4vw,28px)]">
        <div
          ref={card}
          className="product-preview-card w-[min(100%,370px)] rounded-[13px] border border-line bg-raised p-5 shadow-[0_8px_24px_#0000000a,0_2px_5px_#00000008] [--gerak-surface:var(--raised)]"
          aria-label="Interactive example"
        >
          <div className="product-preview-person flex items-center gap-[10px]">
            <span
              className="product-preview-avatar grid size-9 flex-none place-items-center rounded-full bg-[#e8d7bc] text-[14px] font-[650] text-[#684f3d]"
              aria-hidden="true"
            >
              D
            </span>
            <div className="grid gap-[1px] text-xs">
              <strong>Dendi Anugerah</strong>
              <span className="text-[11px] text-muted">Just now</span>
            </div>
            <span className="product-preview-tag ml-auto text-[11px] text-muted">Update</span>
          </div>
          <p className="product-preview-message my-5 text-[14px] leading-[1.6]">
            Just finished a new project. What do you think?
          </p>
          <div className="product-preview-actions flex items-center gap-2 border-t border-line pt-[14px]">
            <div className="product-preview-action-group relative inline-flex gap-[6px]">
              <svg
                className="product-preview-scribble pointer-events-none absolute -inset-x-3 -inset-y-[7px] h-[calc(100%+14px)] w-[calc(100%+24px)] overflow-visible fill-none stroke-accent [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.5]"
                viewBox="0 0 240 64"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  pathLength="1"
                  d="M122 5C62 2 10 8 6 28 2 50 42 59 116 60c64 1 114-5 118-25 4-20-16-30-62-31-20 0-36 0-50 1"
                />
              </svg>
              <button
                type="button"
                className={actionButtonClass}
                aria-pressed={liked}
                onClick={() => {
                  const next = !liked;
                  setLiked(next);
                  respond();
                  heart.current?.play({ state: next ? 'liked' : 'unliked', gesture: true });
                }}
              >
                <GerakIcon
                  ref={heart}
                  name="heart"
                  size={19}
                  variant={variant}
                  state={liked ? 'liked' : 'unliked'}
                  trigger="manual"
                />
                <span
                  key={liked ? 'liked' : 'like'}
                  className="product-preview-action-label inline-block min-w-[34px] text-left"
                >
                  {liked ? 'Liked' : 'Like'}
                </span>
                <span
                  key={liked ? 'count-13' : 'count-12'}
                  className="product-preview-action-label font-mono text-[11px] font-medium tabular-nums opacity-70"
                >
                  {liked ? 13 : 12}
                </span>
              </button>
              <button
                type="button"
                className={actionButtonClass}
                aria-pressed={saved}
                onClick={() => {
                  const next = !saved;
                  setSaved(next);
                  respond();
                  bookmark.current?.play({ state: next ? 'saved' : 'unsaved', gesture: true });
                }}
              >
                <GerakIcon
                  ref={bookmark}
                  name="bookmark"
                  size={19}
                  variant={variant}
                  state={saved ? 'saved' : 'unsaved'}
                  trigger="manual"
                />
                <span
                  key={saved ? 'saved' : 'save'}
                  className="product-preview-action-label inline-block min-w-[34px] text-left"
                >
                  {saved ? 'Saved' : 'Save'}
                </span>
              </button>
            </div>
          </div>
          <span
            className="product-preview-prompt pointer-events-none -mt-[2px] -mb-[7px] ml-[38px] flex items-end gap-[3px] font-hand text-[17px] leading-none font-medium text-muted"
            aria-hidden="true"
          >
            <svg
              className="h-4 w-7 flex-none text-accent"
              viewBox="0 0 28 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 1c4 8 11 12 24 13"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            try these
          </span>
        </div>
        <Tabs.Root value={variant} onValueChange={(value) => setVariant(value as IconStyle)}>
          <Tabs.List
            className="product-preview-styles relative isolate inline-flex gap-[2px] rounded-full border border-line bg-raised p-[3px]"
            aria-label="Preview icon style"
          >
            {iconStyles.map((style) => (
              <Tabs.Tab
                key={style}
                value={style}
                className="min-h-[26px] rounded-full px-[10px] text-[11px] font-[560] capitalize text-muted data-[active]:text-ink [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink motion-safe:transition-[transform,color] motion-safe:duration-150 motion-safe:ease-[var(--ease-detent)] motion-safe:active:scale-95 motion-safe:active:duration-[80ms]"
              >
                {style}
              </Tabs.Tab>
            ))}
            <Tabs.Indicator
              className="pointer-events-none absolute top-0 left-0 -z-10 h-[var(--active-tab-height)] w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)] translate-y-[var(--active-tab-top)] rounded-full bg-soft shadow-[0_1px_2px_color-mix(in_srgb,var(--ink)_8%,transparent)] motion-safe:transition-[transform,width] motion-safe:duration-[220ms] motion-safe:ease-[var(--ease-detent)]"
              aria-hidden="true"
            />
          </Tabs.List>
        </Tabs.Root>
      </div>
    </section>
  );
}
