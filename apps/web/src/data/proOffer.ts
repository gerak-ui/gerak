export const proOffer = {
  checkoutUrl: (import.meta.env.VITE_POLAR_CHECKOUT_URL as string | undefined)?.trim() || '',
  launchPrice: '$19',
  regularPrice: '$29',
  badge: 'Launch price',
  supportEmail: 'support@gerak.dev',
} as const;
