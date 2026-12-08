import { useCallback, useEffect, useRef, useState } from 'react';

export type ScrollEdges = { up: boolean; down: boolean };

/**
 * Tracks whether a scroll container has clipped content above or below it.
 * The observer also watches direct children so a late font load or a filter
 * count change does not leave the fade edges stale.
 */
export function useScrollEdges<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [edges, setEdges] = useState<ScrollEdges>({ up: false, down: false });
  const measure = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    const up = node.scrollTop > 1;
    const down = node.scrollTop + node.clientHeight < node.scrollHeight - 1;
    setEdges((current) => (current.up === up && current.down === down ? current : { up, down }));
  }, []);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    for (const child of node.children) observer.observe(child);
    return () => observer.disconnect();
  }, [measure]);
  return { ref, edges, onScroll: measure };
}
