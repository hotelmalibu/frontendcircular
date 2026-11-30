import OwlCarousel from './OwlCarousel.jsx';

// Configuración original de ".logos-slider" / ".logos-dos"
const buildOptions = (maxItems) => ({
  items: maxItems,
  nav: false,
  dots: true,
  autoHeight: true,
  navText: ['', ''],
  autoplay: true,
  autoplayTimeout: 5000,
  loop: false,
  responsive: {
    0: { items: 1 },
    768: { items: 1 },
    992: { items: Math.min(3, maxItems) },
    1310: { items: maxItems, margin: 0 },
  },
});

/**
 * Carrusel de logos. `logos` es un arreglo de nombres de archivo en assets/img/
 * `items` = cantidad máxima de logos visibles en pantallas grandes.
 */
export default function LogosCarousel({ logos, items = 6, className = 'logos-slider' }) {
  return (
    <OwlCarousel className={className} options={buildOptions(items)}>
      {logos.map((logo) => (
        <div className="post-img" key={logo}>
          <img className="img-fit" src={`assets/img/${logo}`} alt="logo" />
        </div>
      ))}
    </OwlCarousel>
  );
}

