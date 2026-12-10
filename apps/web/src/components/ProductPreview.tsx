import { useRef, useState } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { iconStyles, type IconStyle } from 'gerak-ui';
import { GerakIcon, type GerakHandle } from 'gerak-ui/react';

type Scenario = 'post' | 'settings';

export function ProductPreview() {
  const [scenario, setScenario] = useState<Scenario>('post');
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [alertsOn, setAlertsOn] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [locked, setLocked] = useState(true);
  const [variant, setVariant] = useState<IconStyle>('duotone');

  const heart = useRef<GerakHandle>(null);
  const bookmark = useRef<GerakHandle>(null);
  const bell = useRef<GerakHandle>(null);
  const toggle = useRef<GerakHandle>(null);
  const refresh = useRef<GerakHandle>(null);
  const lock = useRef<GerakHandle>(null);

  const actionButtonClass =
    'inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-muted [--gerak-accent:currentColor] [--gerak-primary:currentColor] aria-[pressed=true]:bg-[color-mix(in_srgb,var(--accent)_11%,transparent)] aria-[pressed=true]:text-accent [@media(hover:hover)_and_(pointer:fine)]:hover:bg-soft [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink [@media(hover:hover)_and_(pointer:fine)]:aria-[pressed=true]:hover:bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] [@media(hover:hover)_and_(pointer:fine)]:aria-[pressed=true]:hover:text-accent motion-safe:transition-[transform,background-color,color] motion-safe:duration-150 motion-safe:ease-[var(--ease-detent)] motion-safe:active:scale-95 motion-safe:active:duration-[80ms]';

  const settingRowClass =
    'flex w-full items-center justify-between gap-3 rounded-[9px] px-2.5 py-2 text-left hover:bg-soft/80 motion-safe:transition-colors motion-safe:duration-150 motion-safe:active:scale-[0.99]';

  return (
    <section className="product-preview mt-10" aria-labelledby="product-preview-title">
      <div className="product-preview-intro flex items-center justify-between gap-4">
        <h2
          className="font-display text-[20px] font-semibold tracking-[-0.025em]"
          id="product-preview-title"
        >
          Made for real interfaces.
        </h2>
        <Tabs.Root
          value={scenario}
          onValueChange={(value) => setScenario(value as Scenario)}
          className="max-[580px]:hidden"
        >
          <Tabs.List
            className="relative isolate inline-flex gap-[2px] rounded-full border border-line bg-soft p-[2px]"
            aria-label="Preview scenario"
          >
            {(
              [
                ['post', 'Post'],
                ['settings', 'Settings'],
              ] as const
            ).map(([id, label]) => (
              <Tabs.Tab
                key={id}
                value={id}
                className="min-h-[24px] rounded-full px-2.5 text-[11px] font-medium text-muted hover:text-ink data-[active]:text-ink motion-safe:transition-colors motion-safe:duration-150"
              >
                {label}
              </Tabs.Tab>
            ))}
            <Tabs.Indicator
              className="pointer-events-none absolute top-0 left-0 -z-10 h-[var(--active-tab-height)] w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)] translate-y-[var(--active-tab-top)] rounded-full bg-raised shadow-[0_1px_2px_color-mix(in_srgb,var(--ink)_8%,transparent)] motion-safe:transition-[transform,width] motion-safe:duration-[220ms] motion-safe:ease-[var(--ease-detent)]"
              aria-hidden="true"
            />
          </Tabs.List>
        </Tabs.Root>
      </div>
      <div className="product-preview-stage mt-4 grid justify-items-center gap-4 rounded-[16px] border border-line bg-soft px-[18px] pt-[clamp(24px,6vw,44px)] pb-[clamp(18px,4vw,28px)]">
        <div
          className="product-preview-card w-[min(100%,370px)] rounded-[13px] border border-line bg-raised p-5 shadow-[0_8px_24px_#0000000a,0_2px_5px_#00000008] [--gerak-surface:var(--raised)]"
          aria-label="Interactive example"
        >
          {scenario === 'post' ? (
            <>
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
                <div className="product-preview-action-group relative inline-flex items-center gap-1.5">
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
                      heart.current?.play({ state: next ? 'liked' : 'unliked', gesture: true });
                    }}
                  >
                    <GerakIcon
                      ref={heart}
                      name="heart"
                      size={18}
                      variant={variant}
                      state={liked ? 'liked' : 'unliked'}
                      trigger="manual"
                    />
                    <span
                      key={liked ? 'liked' : 'like'}
                      className="product-preview-action-label inline-block"
                    >
                      {liked ? 'Liked' : 'Like'}
                    </span>
                  </button>
                  <button
                    type="button"
                    className={actionButtonClass}
                    aria-pressed={saved}
                    onClick={() => {
                      const next = !saved;
                      setSaved(next);
                      bookmark.current?.play({ state: next ? 'saved' : 'unsaved', gesture: true });
                    }}
                  >
                    <GerakIcon
                      ref={bookmark}
                      name="bookmark"
                      size={18}
                      variant={variant}
                      state={saved ? 'saved' : 'unsaved'}
                      trigger="manual"
                    />
                    <span
                      key={saved ? 'saved' : 'save'}
                      className="product-preview-action-label inline-block"
                    >
                      {saved ? 'Saved' : 'Save'}
                    </span>
                  </button>
                </div>
              </div>
              <span
                className="product-preview-prompt pointer-events-none mt-[1px] ml-[38px] flex items-end gap-[3px] font-hand text-[17px] leading-none font-medium text-muted"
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
            </>
          ) : (
            <div className="grid gap-1">
              <button
                type="button"
                className={settingRowClass}
                onClick={() => {
                  const next = !alertsOn;
                  setAlertsOn(next);
                  toggle.current?.play({ state: next ? 'on' : 'off', gesture: true });
                  if (next) bell.current?.play({ state: 'ring', sound: false });
                }}
              >
                <span className="flex items-center gap-2.5">
                  <span className="grid size-8 place-items-center rounded-[8px] bg-soft [--gerak-accent:var(--accent)] [--gerak-primary:var(--accent)]">
                    <GerakIcon
                      ref={bell}
                      name="bell"
                      size={17}
                      variant={variant}
                      trigger="manual"
                    />
                  </span>
                  <span className="grid gap-[1px]">
                    <strong className="text-xs font-semibold text-ink">Notifications</strong>
                    <span className="text-[11px] text-muted">
                      {alertsOn ? 'Instant alerts on' : 'Muted for now'}
                    </span>
                  </span>
                </span>
                <span className="text-ink [--gerak-accent:currentColor] [--gerak-primary:currentColor]">
                  <GerakIcon
                    ref={toggle}
                    name="toggle"
                    size={22}
                    variant={variant}
                    state={alertsOn ? 'on' : 'off'}
                    trigger="manual"
                  />
                </span>
              </button>

              <button
                type="button"
                className={settingRowClass}
                onClick={() => {
                  setSyncing(true);
                  refresh.current?.play({ state: 'turn', gesture: true });
                  window.setTimeout(() => setSyncing(false), 700);
                }}
              >
                <span className="flex items-center gap-2.5">
                  <span className="grid size-8 place-items-center rounded-[8px] bg-soft [--gerak-accent:var(--accent)] [--gerak-primary:var(--accent)]">
                    <GerakIcon
                      ref={refresh}
                      name="refresh"
                      size={17}
                      variant={variant}
                      trigger="manual"
                    />
                  </span>
                  <span className="grid gap-[1px]">
                    <strong className="text-xs font-semibold text-ink">Sync workspace</strong>
                    <span className="text-[11px] text-muted">
                      {syncing ? 'Synced just now' : 'Up to date'}
                    </span>
                  </span>
                </span>
                <span className="rounded-full bg-soft px-2 py-0.5 font-mono text-[10px] text-muted">
                  Sync
                </span>
              </button>

              <button
                type="button"
                className={settingRowClass}
                onClick={() => {
                  setLocked((value) => !value);
                  lock.current?.play({ state: 'latch', gesture: true });
                }}
              >
                <span className="flex items-center gap-2.5">
                  <span className="grid size-8 place-items-center rounded-[8px] bg-soft [--gerak-accent:var(--accent)] [--gerak-primary:var(--accent)]">
                    <GerakIcon
                      ref={lock}
                      name="lock"
                      size={17}
                      variant={variant}
                      trigger="manual"
                    />
                  </span>
                  <span className="grid gap-[1px]">
                    <strong className="text-xs font-semibold text-ink">Private workspace</strong>
                    <span className="text-[11px] text-muted">
                      {locked ? 'Invite-only access' : 'Open to team'}
                    </span>
                  </span>
                </span>
                <span className="rounded-full bg-soft px-2 py-0.5 font-mono text-[10px] text-muted">
                  {locked ? 'Locked' : 'Open'}
                </span>
              </button>
            </div>
          )}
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
