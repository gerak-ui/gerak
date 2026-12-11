import { useRef } from 'react';
import { iconNames, type IconName } from 'gerak-ui';
import { GerakIcon, type GerakHandle } from 'gerak-ui/react';
import { proIcons } from '@/data/proCatalog';
import { proOffer } from '@/data/proOffer';

type FeatureItem = {
  icon: IconName;
  text: string;
  accent?: boolean;
};

function FeatureRow({ icon, text, accent = false }: FeatureItem) {
  const handle = useRef<GerakHandle>(null);

  return (
    <li>
      <button
        type="button"
        onMouseEnter={() => handle.current?.play({ gesture: false })}
        onClick={() => handle.current?.play({ gesture: true })}
        className="group flex w-full cursor-pointer items-center gap-2.5 rounded-lg py-1 text-left text-[12.5px] leading-[1.5] text-muted transition-colors duration-[150ms] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span
          className={`flex h-6 w-6 flex-none items-center justify-center rounded-md transition-colors duration-[150ms] ${
            accent
              ? 'bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] [--gerak-accent:color-mix(in_srgb,var(--accent)_24%,var(--surface))] [--gerak-primary:var(--accent)] group-hover:bg-[color-mix(in_srgb,var(--accent)_18%,transparent)]'
              : 'bg-soft [--gerak-accent:color-mix(in_srgb,var(--ink)_14%,var(--surface))] [--gerak-primary:var(--ink)] group-hover:bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] group-hover:[--gerak-primary:var(--accent)]'
          }`}
          aria-hidden="true"
        >
          <GerakIcon ref={handle} name={icon} variant="duotone" size={14} trigger="manual" />
        </span>
        <span>{text}</span>
      </button>
    </li>
  );
}

export function PricingSection() {
  const coreArrow = useRef<GerakHandle>(null);
  const proArrow = useRef<GerakHandle>(null);
  const planClass =
    'pricing-plan flex flex-col justify-between gap-5 rounded-[16px] border border-line bg-panel p-5 sm:p-6 motion-safe:transition-[border-color,box-shadow] motion-safe:duration-[180ms] motion-safe:ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-edge';

  const coreFeatures: FeatureItem[] = [
    { icon: 'star', text: `${iconNames.length} animated icons in outline, solid, and duotone` },
    { icon: 'volume', text: 'Matched sound for every action' },
    { icon: 'brackets', text: 'React, Vue, Svelte, HTML, and shadcn' },
    { icon: 'zap', text: 'Zero runtime dependencies' },
  ];

  const proFeatures: FeatureItem[] = [
    {
      icon: 'diamond',
      text:
        proIcons.length > 0
          ? `${proIcons.length} Pro icons today + every future release`
          : 'Expanded Pro icon library + every future release',
      accent: true,
    },
    {
      icon: 'download',
      text: 'Private npm registry + downloadable SVG & MP3 pack',
      accent: true,
    },
    { icon: 'briefcase', text: 'Unlimited personal & client commercial projects', accent: true },
    { icon: 'infinity', text: 'Lifetime updates · 1 developer license', accent: true },
  ];

  return (
    <section
      className="home-section pro mt-[clamp(36px,5.5vh,56px)]"
      id="pricing"
      aria-labelledby="pricing-title"
    >
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2
          className="specimen-title font-mono text-[11px] leading-[1.5] font-[540] text-muted"
          id="pricing-title"
        >
          Pricing
        </h2>
        <span className="text-xs text-muted">One-time purchase · No subscription</span>
      </div>
      <div className="pricing-plans grid grid-cols-2 items-stretch gap-3.5 max-[540px]:grid-cols-1">
        <article className={planClass}>
          <div className="grid gap-4">
            <div className="grid gap-2.5">
              <header className="flex items-center justify-between gap-2">
                <h3 className="font-mono text-[13px] font-semibold text-ink">Core</h3>
                <span className="rounded-full bg-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-muted">
                  MIT
                </span>
              </header>
              <p className="plan-price flex items-baseline gap-1.5 text-[32px] leading-none font-[620] tracking-[-0.055em] text-ink">
                <span>$0</span>
                <span className="font-mono text-[11px] font-normal tracking-normal text-muted">
                  forever
                </span>
              </p>
            </div>
            <ul className="grid list-none gap-1.5 border-t border-line/70 pt-3.5">
              {coreFeatures.map((item) => (
                <FeatureRow key={item.icon} {...item} />
              ))}
            </ul>
          </div>
          <a
            className="button h-10 w-full justify-center gap-1.5"
            href="/library/"
            onMouseEnter={() => coreArrow.current?.play({ gesture: false })}
            onClick={() => coreArrow.current?.play({ gesture: true })}
          >
            Browse library
            <span
              className="inline-flex flex-none [--gerak-accent:currentColor] [--gerak-primary:currentColor]"
              aria-hidden="true"
            >
              <GerakIcon
                ref={coreArrow}
                name="arrow-right"
                variant="outline"
                size={14}
                trigger="manual"
              />
            </span>
          </a>
        </article>

        <article
          className={`${planClass} pricing-pro border-[color-mix(in_srgb,var(--accent)_30%,var(--line))] bg-raised shadow-[0_8px_28px_color-mix(in_srgb,var(--accent)_7%,transparent)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[color-mix(in_srgb,var(--accent)_50%,var(--line))]`}
        >
          <div className="grid gap-4">
            <div className="grid gap-2.5">
              <header className="flex items-center justify-between gap-2">
                <h3 className="font-mono text-[13px] font-semibold text-ink">@gerak-ui/pro</h3>
                <span className="rounded-full bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                  {proOffer.badge}
                </span>
              </header>
              <p className="plan-price flex items-baseline gap-2 text-[32px] leading-none font-[620] tracking-[-0.055em] text-ink">
                <span>{proOffer.launchPrice}</span>
                <span className="font-mono text-[15px] font-normal tracking-normal text-muted/70 line-through">
                  {proOffer.regularPrice}
                </span>
                <span className="font-mono text-[11px] font-normal tracking-normal text-muted">
                  one time
                </span>
              </p>
            </div>
            <ul className="grid list-none gap-1.5 border-t border-line/70 pt-3.5">
              {proFeatures.map((item) => (
                <FeatureRow key={item.icon} {...item} />
              ))}
            </ul>
          </div>
          {proOffer.checkoutUrl ? (
            <a
              className="button strong h-10 w-full justify-center gap-1.5"
              href={proOffer.checkoutUrl}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => proArrow.current?.play({ gesture: false })}
              onClick={() => proArrow.current?.play({ gesture: true })}
            >
              Get Gerak Pro{' '}
              <span
                className="inline-flex flex-none [--gerak-accent:currentColor] [--gerak-primary:currentColor]"
                aria-hidden="true"
              >
                <GerakIcon
                  ref={proArrow}
                  name="arrow-right"
                  variant="outline"
                  size={14}
                  trigger="manual"
                />
              </span>
            </a>
          ) : (
            <button className="button h-10 w-full justify-center" type="button" disabled>
              Coming soon
            </button>
          )}
        </article>
      </div>
    </section>
  );
}
