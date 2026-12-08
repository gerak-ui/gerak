import type { ReactNode } from 'react';

const paths: Record<string, ReactNode> = {
  search: (
    <>
      <circle cx="10.7" cy="10.7" r="5.7" />
      <path d="m15 15 4 4" />
    </>
  ),
  chevron: <path d="m7 10 5 5 5-5" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14" />,
  file: (
    <path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 0v5h5M9 13h6m-6 4h6" />
  ),
  check: <path d="m5 12 4 4L19 6" />,
  moon: <path d="M20 15a8.5 8.5 0 0 1-11-11 8.5 8.5 0 1 0 11 11Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19m0-14-1.4 1.4M6.4 17.6 5 19" />
    </>
  ),
  github: (
    <path d="M9 19c-4.3 1.3-4.3-2.3-6-2.7m12 5v-3.3a2.8 2.8 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3s-1-.3-3.4 1.3a12.2 12.2 0 0 0-6 0C6.5 3 5.5 3.3 5.5 3.3a4.4 4.4 0 0 0-.1 3.3A4.7 4.7 0 0 0 4.1 10c0 4.7 2.8 5.7 5.5 6a2.8 2.8 0 0 0-.8 2.1v3.2" />
  ),
  x: <path d="M4 4h4l12 16h-4L4 4Zm16 0-6.7 7.5M10.7 13 4 20" />,
};

export function ChromeIcon({ name, size = 16 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
