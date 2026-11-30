import { useEffect, useState } from 'react';
import ScrollSpy from 'bootstrap/js/dist/scrollspy';

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#modelos', label: 'Modelos' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#informe', label: 'Ver Informe' },
];

export default function Navbar({ brand }) {
  const [open, setOpen] = useState(false);
  const [shrink, setShrink] = useState(false);

  // Navbar compacta al hacer scroll
  useEffect(() => {
    const onScroll = () => setShrink(window.scrollY !== 0);
    onScroll();
    document.addEventListener('scroll', onScroll);
    return () => document.removeEventListener('scroll', onScroll);
  }, []);

  // Scrollspy de Bootstrap sobre la navegación principal
  useEffect(() => {
    const spy = new ScrollSpy(document.body, { target: '#mainNav', offset: 85 });
    return () => spy.dispose();
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark fixed-top${shrink ? ' navbar-shrink' : ''}`}
      id="mainNav"
    >
      <div className="container">
        <a className="navbar-brand" href="#page-top">
          {brand}
        </a>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarResponsive"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((o) => !o)}
        >
          Menu <i className="fas fa-bars ms-1"></i>
        </button>
        <div className={`collapse navbar-collapse${open ? ' show' : ''}`} id="navbarResponsive">
          <ul className="navbar-nav text-uppercase ms-auto py-4 py-lg-0">
            {links.map((l) => (
              <li className="nav-item" key={l.href}>
                <a className="nav-link" href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

