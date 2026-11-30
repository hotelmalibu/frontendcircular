import { useEffect, useState } from 'react';
import AOS from 'aos';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Counter from './components/Counter.jsx';
import DownloadButton from './components/DownloadButton.jsx';
import LogosCarousel from './components/LogosCarousel.jsx';

const pdfInforme = 'assets/pdf/ANDI_EconomiaCircular_Informe2024.pdf';

// Acordeón "Modelos de negocio circular"
const modelos = [
  {
    id: 'One',
    color: 1,
    icon: 'icon-abastecimiento.png',
    title: 'ABASTECIMIENTO CIRCULAR',
    map: 'mapa-01.png',
    text: 'Se prioriza el uso sostenible de recursos en compras, manufactura y logística, minimizando el impacto ambiental mediante materiales reciclados o renovables y la optimización de procesos.',
  },
  {
    id: '2',
    color: 2,
    icon: 'icon-plataformas.png',
    title: 'PLATAFORMAS COMPARTIDAS',
    map: 'mapa-02.png',
    text: 'Busca maximizar la utilización de productos e infraestructuras a través del intercambio entre múltiples usuarios. Se basa en plataformas digitales o modelos colaborativos para optimizar los recursos disponibles.',
  },
  {
    id: '3',
    color: 3,
    icon: 'icon-servicio.png',
    title: 'PRODUCTO COMO SERVICIO',
    map: 'mapa-03.png',
    text: 'En este modelo, en lugar de vender productos, las empresas ofrecen acceso o funcionalidad a través de servicios. Esto incentiva la durabilidad, el mantenimiento y la reutilización en lugar del consumo desechable.',
  },
  {
    id: '4',
    color: 4,
    icon: 'icon-vida.png',
    title: 'EXTENSIÓN DE VIDA ÚTIL',
    map: 'mapa-04.png',
    text: 'Este enfoque se centra en aumentar la duración de los productos mediante reparación, reacondicionamiento, reutilización y remanufactura, reduciendo la necesidad de fabricar nuevos artículos.',
  },
  {
    id: '5',
    color: 5,
    icon: 'icon-recuperacion.png',
    title: 'RECUPERACIÓN Y TRANSFORMACIÓN',
    map: 'mapa-05.png',
    text: 'Se concentra en recuperar valor de los residuos a través de la logística inversa. Esto implica la recolección y procesamiento de empaques y envases post-consumo para reintroducirlos en el ciclo de vida de los productos, ya sea mediante el reciclaje, compostaje, o la conversión en energía.',
  },
];

const logos = [
  'logo-corona.png',
  'logo-levapan.png',
  'logo-ajover.png',
  'logo-prevel.png',
  'logo-quala.png',
  'logo-innomotics.png',
  'logo-reciclene.png',
  'logo-naturaco.png',
  'logo-casaluker.png',
  'logo-biocirculo.png',
  'logo-unilever.png',
  'logo-nutresa.png',
  'logo-truher.png',
  'logo-panal.png',
  'logo-grupophoenix.png',
  'logo-crepeswafles.png',
];

export default function App() {
  const [openItem, setOpenItem] = useState(null); // id del acordeón abierto
  const [mapa, setMapa] = useState('mapa-00.png'); // imagen del lado izquierdo

  useEffect(() => {
    AOS.init({
      duration: 1000, // Duración predeterminada en milisegundos
      once: true, // Hace la animación una sola vez
    });
  }, []);

  const toggleItem = (m) => {
    setOpenItem((current) => (current === m.id ? null : m.id));
    setMapa(m.map); // igual que el original: cambia la imagen al hacer clic
  };

  return (
    <>
      <Navbar brand={<img src="assets/logo.png" alt="logo" />} />

      {/* Intro */}
      <section className="page-section fondo-01" id="inicio">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <img className="img-fit mb-4" src="assets/img/logo-vision-circular.png" alt="logo" />
              <h1 className="mb-4 text-uppercase">INNOVACIÓN PARA EL CIERRE DE CICLO DE ENVASES Y EMPAQUES</h1>
              <h2>
                Informe 2024 <br />y perspectivas 2025
              </h2>
            </div>
            <div className="col-md-6 text-center" data-aos="fade-left">
              <img className="img-fit" src="assets/img/img-banner.png" alt="logo" />
            </div>
          </div>
        </div>
      </section>

      {/* Introducción */}
      <section className="page-section" id="introduccion">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-2"></div>
            <div className="col-md-8">
              <div className="caja-1">
                <img className="img-fit mb-4" data-aos="zoom-in-up" src="assets/img/img-informe.png" alt="imagen" />
                <p className="tx-big text-center">
                  Es un honor presentar el <b>Informe de Gestión 2024 de la Oficina de Gestión de Proyectos de Innovación de Visión Circular - ANDI</b>, los avances y resultados del segundo año de operación, consolidando la innovación como un instrumento estratégico para el fortalecimiento del sector de envases y empaques y la transición hacia modelos de economía circular.
                </p>

                <DownloadButton className="btn-principal mb-3" href={pdfInforme}>
                  DESCARGAR INFORME
                </DownloadButton>
              </div>
            </div>
            <div className="col-md-2"></div>
          </div>

          <div className="row text-center mt-4">
            <div className="col-md-12">
              <img className="img-fit mb-4" src="assets/img/vasos.png" alt="imagen" />
            </div>
          </div>
        </div>
      </section>

      {/* Modelos de negocio circular */}
      <section className="page-section mt-4" id="modelos">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center">
              <h2 className="mb-4">MODELOS DE NEGOCIO CIRCULAR</h2>
            </div>

            <div className="col-md-6 mt-3">
              <img id="img-negocio" className="img-fit mb-4" src={`assets/img/${mapa}`} alt="negocio circular" />
            </div>

            <div className="col-md-6 mt-3">
              <p>
                El informe se fundamenta en el marco conceptual del Fondo de Innovación SITRA, que define cinco modelos de negocio circular para integrar la economía circular a lo largo de la cadena de valor:
              </p>

              <div className="accordion">
                {modelos.map((m) => {
                  const isOpen = openItem === m.id;
                  return (
                    <div className="accordion-item" key={m.id}>
                      <h2 className="accordion-header" id={`heading${m.id}`}>
                        <button
                          className={`accordion-button acord-color-${m.color}${isOpen ? '' : ' collapsed'}`}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`collapse${m.id}`}
                          onClick={() => toggleItem(m)}
                        >
                          <img className="img-fit" src={`assets/img/${m.icon}`} alt="" /> {m.title}
                        </button>
                      </h2>
                      <div
                        id={`collapse${m.id}`}
                        className={`accordion-collapse collapse${isOpen ? ' show' : ''}`}
                        aria-labelledby={`heading${m.id}`}
                      >
                        <div className="accordion-body">
                          <div className="row">
                            <div className="col-md-12">
                              <div className="text-content">
                                <p>{m.text}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="container-fluid mt-4">
          <img className="img-fluid d-block mx-auto" src="assets/img/separador.png" alt="separador" />
        </div>
      </section>

      {/* Proyectos */}
      <section className="page-section fondo-azul" id="proyectos">
        <div className="container">
          <div className="row text-center mt-4">
            <div className="col-md-12 text-center color-blanco">
              <h2 className="mb-4">PROYECTOS</h2>
            </div>
          </div>

          <div className="row text-center">
            <div className="col-md-2"></div>
            <div className="col-md-8 text-center color-blanco">
              <p className="tx-big text-center">
                Durante 2024, Visión Circular – ANDI realizó el seguimiento técnico y financiero de proyectos de investigación aplicada, desarrollo experimental e innovación, con resultados relevantes para el sector:
              </p>
            </div>
            <div className="col-md-2"></div>
          </div>

          <div className="row text-center mt-4">
            <div className="col-md-12 text-center color-blanco">
              <img className="img-fit" data-aos="zoom-in-up" src="assets/img/img-proyectos.png" alt="Mapa Proyectos" />
            </div>
          </div>

          <div className="row text-center">
            <div className="col-md-3"></div>
            <div className="col-md-6">
              <div className="caja-2 color-blanco">
                <Counter end={1318613324} prefix="$" />
                <p>COP de inversión total</p>
              </div>
            </div>
            <div className="col-md-3"></div>
          </div>

          <div className="row text-center">
            <div className="col-md-12 text-center color-blanco" style={{ marginTop: '80px' }}>
              <img className="img-fit" data-aos="zoom-in-up" src="assets/img/img-distribucion.png" alt="Mapa Distribucion" />
            </div>
          </div>

          <div className="row text-center" style={{ marginTop: '60px' }}>
            <div className="col-md-2"></div>
            <div className="col-md-8 text-center color-blanco">
              <p className="tx-big text-center">
                Los proyectos desarrollados en 2024 contribuyen al fortalecimiento de la reciclabilidad, la reutilización, el desarrollo de materiales sostenibles, la implementación de nuevos modelos de negocio y la consolidación de capacidades técnicas, en coherencia con los objetivos estratégicos de Visión Circular – ANDI.
              </p>
            </div>
            <div className="col-md-2"></div>
          </div>
        </div>
      </section>

      {/* Ver informe */}
      <section className="page-section" id="informe">
        <div className="container">
          <div className="row text-center mt-4">
            <div className="col-md-12">
              <img className="img-fit mb-4" src="assets/img/cafe.png" alt="imagen" />
            </div>
          </div>

          <div className="row text-center">
            <div className="col-md-4">
              <img className="img-flotante" data-aos="fade-right" src="assets/img/img-informe2.png" alt="imagen" />
            </div>
            <div className="col-md-8">
              <div className="caja-3 text-center">
                <h2>
                  INFORME 2024 Y <br />PERSPECTIVAS 2025
                </h2>
                <p className="text-center">
                  Conozca en detalle el marco metodológico, los proyectos ejecutados, los resultados obtenidos y las reflexiones estratégicas que orientan el desarrollo de la innovación en economía circular.
                </p>
                <DownloadButton className="btn-principal mt-4" href={pdfInforme}>
                  DESCARGAR INFORME
                </DownloadButton>
              </div>
            </div>
          </div>

          <div className="row" style={{ marginTop: '80px' }}>
            <div className="col-md-2"></div>
            <div className="col-md-8 text-center">
              <h2>
                ACTUALIZACIÓN DEL GRUPO DE TRABAJO <br /> PLANEACIÓN DE INNOVACIÓN 2024
              </h2>
              <p className="text-center">
                en 2024, las organizaciones que conformaron el grupo tuvieron la responsabilidad de acompañar y dar seguimiento a los resultados de los proyectos priorizados en 2023.
              </p>
            </div>
            <div className="col-md-2"></div>
          </div>

          <div className="row text-center mt-4">
            <div className="col-md-12">
              <LogosCarousel className="logos-slider" items={5} logos={logos} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </>
  );
}

