import { useEffect, useRef } from 'react';
// El orden importa: jQuery debe ser global antes de cargar el plugin.
import $ from '../vendor/jquery-global.js';
import '../vendor/owlcarousel/owl.carousel.js';

/**
 * Envoltorio React del plugin Owl Carousel.
 * Los hijos deben ser estáticos (no cambian después del primer render).
 */
export default function OwlCarousel({ className = '', options = {}, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const $el = $(ref.current);
    $el.owlCarousel(options);
    return () => {
      $el.trigger('destroy.owl.carousel');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} className={`owl-carousel ${className}`.trim()}>
      {children}
    </div>
  );
}

