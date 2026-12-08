import { useEffect, useState } from 'react';

/**
 * The top edge of the content viewport, sitting directly under the sticky
 * header. It shares the progressive blur treatment with the sidebars so
 * content dissolves into the chrome instead of clipping against it. Hidden
 * until the page actually scrolls so the first row stays crisp at rest.
 */
export function ContentBlur() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 1);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <div className="content-blur" data-scrolled={scrolled || undefined} aria-hidden="true" />;
}
