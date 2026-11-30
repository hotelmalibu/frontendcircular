import { useEffect, useRef, useState } from 'react';

const formatNumber = (n) =>
  Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/**
 * Contador animado: arranca de 0 hasta `end` cuando el 50% del
 * elemento es visible (una sola vez).
 */
export default function Counter({ end, prefix = '', suffix = '', duration = 2200 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || started) return;
          started = true;
          let t0 = null;
          const step = (ts) => {
            if (t0 === null) t0 = ts;
            const progress = Math.min((ts - t0) / duration, 1);
            setValue(progress * end);
            if (progress < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, duration]);

  return (
    <div className="contador" ref={ref}>
      {prefix ? `${prefix} ` : ''}
      {formatNumber(value)}
      {suffix ? ` ${suffix}` : ''}
    </div>
  );
}

