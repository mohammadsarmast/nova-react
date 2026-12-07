import { useEffect, useRef } from 'react';

/** Subscribe once, while reading the latest committed refs and handler. */
export function useClickOutside(refs, handler, enabled = true) {
  const latest = useRef({ refs, handler });

  useEffect(() => {
    latest.current = { refs, handler };
  }, [refs, handler]);

  useEffect(() => {
    if (!enabled) return undefined;
    const listener = (event) => {
      const path = event.composedPath?.() ?? [];
      const isInside = latest.current.refs.some(({ current }) => (
        current && (path.includes(current) || (
          event.target instanceof Node && current.contains(event.target)
        ))
      ));
      if (!isInside) latest.current.handler(event);
    };
    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);
    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [enabled]);
}
