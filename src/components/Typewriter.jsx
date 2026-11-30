import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Types `text` out character by character. Purely decorative: the full text is
 * exposed to screen readers via aria-label, and users who prefer reduced motion
 * see it immediately.
 */
export default function Typewriter({ text, speed = 28, delay = 0, className = '' }) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    let interval;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, speed, delay, reduceMotion]);

  const shown = reduceMotion ? text : text.slice(0, count);

  return (
    <span className={className} aria-label={text} role="text">
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
