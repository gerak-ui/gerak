import { legalLinks } from '@/data/legalLinks';

import mitLicense from '../../../../LICENSE?url';

const contactUrl = 'https://github.com/dendianugerah';
const content = {
  Privacy: (
    <>
      <h2>Browsing Gerak</h2>
      <p>
        Gerak does not use analytics trackers or advertising cookies. Your theme and sound
        preferences are saved in your browser’s local storage, not sent to Gerak. You can clear
        those preferences in your browser settings.
      </p>
      <h2>Purchases</h2>
      <p>
        Polar is the Merchant of Record for @gerak/pro. Polar collects and processes the information
        needed for checkout, billing, and tax under its{' '}
        <a href="https://polar.sh/legal/privacy-policy">privacy policy</a>. Gerak does not collect
        or store your payment card details.
      </p>
      <h2>Contact</h2>
      <p>
        For questions about privacy, contact <a href={contactUrl}>Dendi Anugerah on GitHub</a>.
      </p>
    </>
  ),
  Terms: (
    <>
      <h2>Purchases and delivery</h2>
      <p>
        @gerak/pro is a one-time digital purchase, not a subscription. Polar is the Merchant of
        Record. Once payment is confirmed, the digital pack is available immediately. The purchase
        includes lifetime updates to @gerak/pro at no extra charge.
      </p>
      <h2>Refunds</h2>
      <p>
        To request a refund, contact Polar through your purchase receipt and include your order
        details. Polar processes refunds as Merchant of Record. Nothing in these terms limits your
        refund or cancellation rights under applicable law.
      </p>
      <h2>Using Gerak</h2>
      <p>
        Use Gerak in your own and client projects under the applicable{' '}
        <a href="/license/">license</a>. Do not redistribute or resell raw @gerak/pro assets. Gerak
        is provided as is, without warranties to the extent allowed by law.
      </p>
      <p>
        For questions about these terms, contact <a href={contactUrl}>Dendi Anugerah on GitHub</a>.
      </p>
    </>
  ),
  License: (
    <>
      <h2>Gerak Core · MIT</h2>
      <p>
        The free Gerak Core icons and runtime are open source under the{' '}
        <a href={mitLicense} download="Gerak-LICENSE.txt">
          MIT License
        </a>
        . You may use, modify, and distribute them, including commercially, as long as you retain
        the required copyright and license notice.
      </p>
      <h2>@gerak/pro · Commercial</h2>
      <p>
        A Pro purchase lets you use the assets in unlimited personal, client, and commercial
        projects. You can adapt and include them in finished work. You may not redistribute or
        resell the source assets or make them available as a standalone icon pack, template asset
        library, or similar collection.
      </p>
      <p>
        For licensing questions, contact <a href={contactUrl}>Dendi Anugerah on GitHub</a>.
      </p>
    </>
  ),
};

export function LegalPage({ page }: { page: (typeof legalLinks)[number] }) {
  return (
    <main
      className="page legal-page mx-auto w-[min(580px,calc(100%-56px))] pt-[clamp(32px,8vh,72px)] pb-12 text-[15px] leading-[1.65] text-muted [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-[3px] [&_h1]:text-[clamp(32px,4.6vw,49px)] [&_h1]:leading-[1.08] [&_h1]:font-[635] [&_h1]:tracking-[-0.05em] [&_h1]:text-ink [&_h2]:mt-6 [&_h2]:text-[17px] [&_h2]:font-[635] [&_h2]:text-ink [&_p]:mt-2"
      id="main"
      aria-labelledby="legal-title"
    >
      <h1 id="legal-title">{page.title}</h1>
      {content[page.title]}
    </main>
  );
}
