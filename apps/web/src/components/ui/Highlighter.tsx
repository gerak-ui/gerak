import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export function Highlighter({
  children,
  action = 'underline',
  color,
  delayMs = 0,
}: {
  children: ReactNode;
  action?: 'highlight' | 'underline';
  color?: string;
  delayMs?: number;
}) {
  const Tag = action === 'highlight' ? 'mark' : 'span';
  const element = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!element.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: '0px 0px -24px 0px' },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={element}
      className={`highlighter-${action}`}
      data-revealed={visible || undefined}
      style={{ '--highlighter-ink': color, '--highlighter-delay': `${delayMs}ms` } as CSSProperties}
    >
      {children}
      {action === 'highlight' ? (
        <svg aria-hidden="true" focusable="false" viewBox="0 0 100 24" preserveAspectRatio="none">
          <path
            fill="var(--highlighter-ink, var(--marker-fill))"
            d="M2 4Q18 1 42 2T96 1L98 3L97 7L100 9L98 13L99 17L96 21Q75 20 54 22T3 23L0 20L2 15L0 12Z"
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 100 6"
          preserveAspectRatio="none"
          fill="none"
          stroke="var(--highlighter-ink, var(--accent))"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M1.5 3.3C24 1.1 65 .9 98.5 2.2"
            pathLength="1"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M5 4.7C35 3.4 69 3.1 95 3.5"
            pathLength="1"
            strokeWidth=".85"
            opacity=".55"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}
    </Tag>
  );
}
