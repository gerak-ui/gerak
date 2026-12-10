export const proOffer = {
  checkoutUrl: (import.meta.env.VITE_POLAR_CHECKOUT_URL as string | undefined)?.trim() || '',
  launchPrice: '$19',
  regularPrice: '$29',
  /** Matches Polar LAUNCH10 discount ends_at timestamp. */
  launchEndsAt: '2026-12-17T23:59:59Z',
  badge: 'Launch price',
  supportEmail: 'support@gerak.dev',
} as const;
