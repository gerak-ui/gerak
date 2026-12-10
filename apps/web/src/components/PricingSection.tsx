import { iconNames } from 'gerak';
import { proIcons } from '@/data/proCatalog';

export function PricingSection() {
  const planClass =
    'pricing-plan grid grid-rows-[auto_auto_minmax(92px,auto)_auto] items-start justify-items-start gap-[9px] rounded-[12px] border border-line bg-panel p-[15px] max-[540px]:grid-rows-[auto] motion-safe:transition-[border-color] motion-safe:duration-[180ms] motion-safe:ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-edge';
  const listClass =
    'grid list-disc gap-1 pl-[14px] text-xs leading-[1.55] text-muted marker:text-accent';

  return (
    <section
      className="home-section pro mt-[clamp(36px,5.5vh,56px)]"
      id="pricing"
      aria-labelledby="pricing-title"
    >
      <h2
        className="specimen-title mb-[9px] font-mono text-[11px] leading-[1.5] font-[540] text-muted"
        id="pricing-title"
      >
        Pricing
      </h2>
      <div className="pricing-plans grid grid-cols-2 items-start gap-2 max-[540px]:grid-cols-1">
        <article className={planClass}>
          <header className="flex flex-wrap items-baseline gap-x-2 gap-y-[5px]">
            <h3 className="font-mono text-[13px] font-semibold">Core</h3>
          </header>
          <p className="plan-price text-[28px] leading-[1.1] font-[620] tracking-[-0.055em]">$0</p>
          <ul className={listClass}>
            <li>{iconNames.length} animated icons in outline, solid, and duotone</li>
            <li>Matched sound for every action</li>
            <li>React, Vue, Svelte, HTML, and shadcn</li>
            <li>MIT licensed · no runtime dependencies</li>
          </ul>
          <a className="button" href="/library/">
            Browse library
          </a>
        </article>
        <article className={`${planClass} pricing-pro`}>
          <header className="flex flex-wrap items-baseline gap-x-2 gap-y-[5px]">
            <h3 className="font-mono text-[13px] font-semibold">@gerak/pro</h3>
            <span className="font-mono text-[11px] text-muted">Price preview</span>
          </header>
          <p className="plan-price text-[28px] leading-[1.1] font-[620] tracking-[-0.055em]">
            $19{' '}
            <span className="font-mono text-[11px] font-normal tracking-normal text-muted">
              one time
            </span>
          </p>
          <ul className={listClass}>
            <li>
              {proIcons.length > 0
                ? `${proIcons.length} Pro icons to preview today`
                : 'Expanded Pro icon library'}
            </li>
            <li>Matched motion and sound</li>
            <li>Lifetime updates</li>
          </ul>
          <button className="button" type="button" disabled>
            Coming soon
          </button>
        </article>
      </div>
    </section>
  );
}
