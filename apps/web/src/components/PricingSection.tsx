import { iconNames } from 'gerak';
import { proIcons } from '@/data/proCatalog';

export function PricingSection() {
  return (
    <section className="home-section pro" id="pricing" aria-labelledby="pricing-title">
      <h2 className="specimen-title" id="pricing-title">
        Pricing
      </h2>
      <div className="pricing-plans">
        <article className="pricing-plan">
          <header>
            <h3>Core</h3>
          </header>
          <p className="plan-price">$0</p>
          <ul>
            <li>{iconNames.length} animated icons in outline, solid, and duotone</li>
            <li>Matched sound for every action</li>
            <li>React, Vue, Svelte, HTML, and shadcn</li>
            <li>MIT licensed · no runtime dependencies</li>
          </ul>
          <a className="button" href="/library/">
            Browse library
          </a>
        </article>
        <article className="pricing-plan pricing-pro">
          <header>
            <h3>@gerak/pro</h3>
            <span>Price preview</span>
          </header>
          <p className="plan-price">
            $19 <span>one time</span>
          </p>
          <ul>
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
