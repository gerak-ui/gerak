import { iconNames } from 'gerak-ui';
import { proIcons } from '@/data/proCatalog';
import { proOffer } from '@/data/proOffer';

export function PricingSection() {
  const planClass =
    'pricing-plan flex flex-col justify-between gap-4 rounded-[14px] border border-line bg-panel p-5 motion-safe:transition-[border-color] motion-safe:duration-[180ms] motion-safe:ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-edge';
  const listClass =
    'grid list-disc gap-1.5 pl-[15px] text-xs leading-[1.6] text-muted marker:text-accent';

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
      <div className="pricing-plans grid grid-cols-2 items-stretch gap-3 max-[540px]:grid-cols-1">
        <article className={planClass}>
          <div className="grid gap-3">
            <header className="flex items-center justify-between gap-2">
              <h3 className="font-mono text-[13px] font-semibold text-ink">Core</h3>
              <span className="rounded-full bg-soft px-2 py-0.5 font-mono text-[10px] font-medium text-muted">
                MIT
              </span>
            </header>
            <p className="plan-price flex items-baseline gap-1.5 text-[30px] leading-none font-[620] tracking-[-0.055em] text-ink">
              <span>$0</span>
              <span className="font-mono text-[11px] font-normal tracking-normal text-muted">
                forever
              </span>
            </p>
            <ul className={listClass}>
              <li>{iconNames.length} animated icons in outline, solid, and duotone</li>
              <li>Matched sound for every action</li>
              <li>React, Vue, Svelte, HTML, and shadcn</li>
              <li>Zero runtime dependencies</li>
            </ul>
          </div>
          <a className="button w-full justify-center" href="/library/">
            Browse library
          </a>
        </article>

        <article
          className={`${planClass} pricing-pro border-edge/80 bg-raised shadow-[0_6px_24px_color-mix(in_srgb,var(--ink)_5%,transparent)]`}
        >
          <div className="grid gap-3">
            <header className="flex items-center justify-between gap-2">
              <h3 className="font-mono text-[13px] font-semibold text-ink">@gerak-ui/pro</h3>
              <span className="rounded-full bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                {proOffer.badge}
              </span>
            </header>
            <p className="plan-price flex items-baseline gap-2 text-[30px] leading-none font-[620] tracking-[-0.055em] text-ink">
              <span>{proOffer.launchPrice}</span>
              <span className="font-mono text-[15px] font-normal tracking-normal text-muted/70 line-through">
                {proOffer.regularPrice}
              </span>
              <span className="font-mono text-[11px] font-normal tracking-normal text-muted">
                one time
              </span>
            </p>
            <ul className={listClass}>
              <li>
                {proIcons.length > 0
                  ? `${proIcons.length} Pro icons today + every future release`
                  : 'Expanded Pro icon library + every future release'}
              </li>
              <li>Private npm registry + downloadable SVG &amp; MP3 pack</li>
              <li>Unlimited personal &amp; client commercial projects</li>
              <li>Lifetime updates · 1 developer license</li>
            </ul>
          </div>
          {proOffer.checkoutUrl ? (
            <a
              className="button strong w-full justify-center"
              href={proOffer.checkoutUrl}
              target="_blank"
              rel="noreferrer"
            >
              Get @gerak-ui/pro <span aria-hidden="true">→</span>
            </a>
          ) : (
            <button className="button w-full justify-center" type="button" disabled>
              Coming soon
            </button>
          )}
        </article>
      </div>
    </section>
  );
}
