import { useEffect } from 'react';
import AOS from 'aos';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Counter from './components/Counter.jsx';
import DownloadButton from './components/DownloadButton.jsx';
import OwlCarousel from './components/OwlCarousel.jsx';
import LogosCarousel from './components/LogosCarousel.jsx';

const PDF = 'assets/pdf/';
const pdfInforme = `${PDF}ANDI_EconomíaCircular_Informe2026.pdf`;
const pdfAbastecimiento = `${PDF}ANDI_EconomíaCircular_Proyectos_Abastecimiento.pdf`;
const pdfProducto = `${PDF}ANDI_EconomíaCircular_Proyectos_Producto.pdf`;
const pdfRecuperacion = `${PDF}ANDI_EconomíaCircular_Proyectos_Recuperacion.pdf`;

// Opciones del carrusel de modelos (".sellos-slider")
const sellosOptions = {
  items: 1,
  nav: true,
  dots: true,
  autoHeight: true,
  navText: ['', ''],
  autoplay: false,
  loop: false,
};

// Slides del carrusel "Modelos de negocio circular"
const modelos = [
  {
    img: 'mapa-1.png',
    text: 'Visión Circular – ANDI ha mantenido como eje conceptual que la transición hacia la economía circular exige innovaciones no solo tecnológicas, sino también en los modelos de negocio. En esa misma línea, el fondo finlandés de innovación SITRA, en colaboración con Deloitte, ha identificado cinco modelos de negocio circular principales aplicables a cadenas de valor manufactureras. Estos cinco enfoques estratégicos abarcan desde el suministro de materiales hasta el fin de la vida útil, y sirven para reformular el uso de los recursos, optimizar la utilización de los productos, extender su ciclo de vida y recuperar el valor de los residuos.',
  },
  {
    img: 'mapa-2.png',
    title: 'ABASTECIMIENTO CIRCULAR',
    titleClass: 'tx-verde',
    text: 'Se prioriza el uso sostenible de recursos en compras, manufactura y logística, minimizando el impacto ambiental mediante materiales reciclados o renovables y la optimización de procesos.',
    button: { className: 'btn-principal btn-verde mt-3 mb-3', href: pdfAbastecimiento },
  },
  {
    img: 'mapa-3.png',
    title: 'PLATAFORMAS COMPARTIDAS',
    titleClass: 'tx-azul',
    text: 'Busca maximizar la utilización de productos e infraestructuras a través del intercambio entre múltiples usuarios. Se basa en plataformas digitales o modelos colaborativos para optimizar los recursos disponibles.',
    hr: 'btn-azul',
  },
  {
    img: 'mapa-4.png',
    title: 'PRODUCTO COMO SERVICIO',
    titleClass: 'tx-rosado',
    text: 'En este modelo, en lugar de vender productos, las empresas ofrecen acceso o funcionalidad a través de servicios. Esto incentiva la durabilidad, el mantenimiento y la reutilización en lugar del consumo desechable.',
    button: { className: 'btn-principal btn-rosado mt-3 mb-3', href: pdfProducto },
  },
  {
    img: 'mapa-5.png',
    title: 'EXTENSIÓN DE VIDA ÚTIL',
    titleClass: 'tx-azul2',
    text: 'Este enfoque se centra en aumentar la duración de los productos mediante reparación, reacondicionamiento, reutilización y remanufactura, reduciendo la necesidad de fabricar nuevos artículos.',
    hr: 'btn-azul2',
  },
  {
    img: 'mapa-6.png',
    title: 'RECUPERACIÓN Y TRANSFORMACIÓN',
    titleClass: 'tx-amarillo',
    text: 'Este enfoque se centra en aumentar la duración de los productos mediante reparación, reacondicionamiento, reutilización y remanufactura, reduciendo la necesidad de fabricar nuevos artículos.',
    button: { className: 'btn-principal btn-amarillo mt-3 mb-3', href: pdfRecuperacion },
  },
];

// Cifras por modelo de negocio
const cifras = [
  { end: 6, label: 'Proyectos de abastecimiento circular', color: 'btn-verde', href: pdfAbastecimiento },
  { end: 2, label: 'Proyectos de producto como servicio', color: 'btn-rosado', href: pdfProducto },
  { end: 7, label: 'Proyectos de recuperación y transformación', color: 'btn-amarillo', href: pdfRecuperacion },
];

const logosVerde = [
  'logo-javeriana.png',
  'logo-unacional.png',
  'logo-plasticaribe.png',
  'logo-conceptos.png',
  'logo-autonoma.png',
  'logo-buller.png',
];
const logosRosado = ['logo-reusalo.png', 'logo-xiclo.png'];
const logosAmarillo = [
  'logo-pmtec.png',
  'logo-arco.png',
  'logo-unorte.png',
  'logo-biocirculo.png',
  'logo-casostenible.png',
  'logo-icipc.png',
];

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Duración predeterminada en milisegundos
      once: true, // Hace la animación una sola vez
    });
  }, []);

  return (
    <>
      <Navbar brand={<>Informe 2025 <br />y perspectivas 2026</>} />

      {/* Intro */}
      <section className="page-section fondo-01" id="inicio">
        <div className="container-fluid mt-4">
          <img className="img-fluid d-block mx-auto" src="assets/img/banner-principal.jpg" alt="banner" />
        </div>
      </section>

      {/* Introducción */}
      <section className="page-section" id="introduccion">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-2"></div>
            <div className="col-md-8">
              <p className="text-center mb-5">
                Desde su consolidación como la principal plataforma de Responsabilidad Extendida del Productor en Colombia, Visión Circular ANDI ha evolucionado de ser un esquema de cumplimiento normativo a convertirse en un ecosistema de innovación robusto para más de 380 empresas de 76 sectores económicos, destinando recursos por cerca de 4mil millones de pesos, entre 2023 y 2025 a 28 proyectos en total.
              </p>

              <img className="img-fit" data-aos="zoom-in-up" src="assets/img/intro-informe.jpg" alt="imagen" />

              <p className="text-center mt-5 mb-5">
                En el marco de este reporte para el periodo de cumplimiento 2025, el programa presenta un portafolio de 15 proyectos de I+D+i, por un monto superior a los 1300 millones de pesos, que demuestran una madurez técnica creciente y estructurada bajo los cinco modelos de negocio circular de la metodología SITRA y los criterios de innovación establecidos por el Ministerio de Ciencia, Tecnología e Innovación.
              </p>

              <DownloadButton className="btn-principal btn-azul mb-3" href={pdfInforme}>
                DESCARGAR INFORME
              </DownloadButton>
            </div>
            <div className="col-md-2"></div>
          </div>
        </div>
      </section>

      {/* Modelos de negocio circular */}
      <section className="page-section mt-4" id="modelos">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center">
              <h2 className="mb-4">Modelos de negocio circular</h2>
            </div>

            <div className="col-md-2"></div>
            <div className="col-md-8">
              <OwlCarousel className="sellos-slider" options={sellosOptions}>
                {modelos.map((m) => (
                  <div className="post-slide" key={m.img}>
                    <div className="row text-center">
                      <div className="col-md-12">
                        <img className="img-ecosystem" src={`assets/img/${m.img}`} alt="" />
                        {m.title && <h3 className={m.titleClass}>{m.title}</h3>}
                        <p className={m.title ? 'text-center mt-4' : 'text-center'}>{m.text}</p>
                        {m.button && (
                          <DownloadButton className={m.button.className} href={m.button.href}>
                            DESCARGAR PROYECTOS
                          </DownloadButton>
                        )}
                        {m.hr && <hr className={m.hr} />}
                      </div>
                    </div>
                  </div>
                ))}
              </OwlCarousel>
            </div>
            <div className="col-md-2"></div>
          </div>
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
                Durante la ejecución de los proyectos beneficiados en el periodo 2025, la PMO de Visión Circular actuó como instancia de acompañamiento transversal para asegurar orden, trazabilidad y oportunidad en la gestión del portafolio. Este acompañamiento se desarrolló mediante seguimiento técnico, administrativo y financiero, que incluyó la verificación periódica de avances frente a cronogramas, la revisión de soportes y evidencias de entregables, el control de ejecución presupuestal en relación con el plan aprobado y el apoyo en procesos de cierre (informes finales, actas y documentación de cumplimiento).
              </p>
            </div>
            <div className="col-md-2"></div>
          </div>

          <div className="row text-center">
            <div className="col-md-3"></div>
            <div className="col-md-6">
              <div className="caja-1 color-blanco">
                <Counter end={15} />
                <p>Proyectos ejecutados</p>
              </div>
            </div>
            <div className="col-md-3"></div>
          </div>

          <div className="row text-center mt-2">
            <div className="col-md-12 text-center">
              <img className="img-fit" data-aos="fade-up" src="assets/img/logros-proyectos.png" alt="Logros Proyectos" />
            </div>
          </div>

          <div className="row text-center">
            {cifras.map((c) => (
              <div className="col-md-4" key={c.label}>
                <div className="caja-2 color-blanco">
                  <Counter end={c.end} />
                  <p>{c.label}</p>
                </div>
                <DownloadButton className={`btn-principal ${c.color} mb-3`} href={c.href}>
                  DESCARGAR PROYECTOS
                </DownloadButton>
              </div>
            ))}
          </div>

          <div className="row text-center mt-5">
            <div className="col-md-3"></div>
            <div className="col-md-6">
              <img className="img-fit" data-aos="fade-up" src="assets/img/icono-proyectos.png" alt="Icono Proyectos" />
              <div className="caja-1 color-blanco">
                <Counter end={1357740316} prefix="$" />
                <p>COP ejecutados</p>
              </div>
            </div>
            <div className="col-md-3"></div>
          </div>
        </div>
      </section>

      {/* Ver informe */}
      <section className="page-section" id="informe">
        <div className="container">
          <div className="row mb-5">
            <div className="col-md-6 centrar-row">
              <img className="img-fit mb-5" data-aos="fade-right" src="assets/img/img-informe2.png" alt="imagen" />
            </div>
            <div className="col-md-6 centrar-row">
              <h2>
                INFORME 2025 Y <br />PERSPECTIVAS 2026
              </h2>
              <p>
                Conozca en detalle el marco metodológico, los proyectos ejecutados, los resultados obtenidos y las reflexiones estratégicas que orientan el desarrollo de la innovación en economía circular.
              </p>
              <DownloadButton className="btn-principal-2 mt-4" icon="circle-down" href={pdfInforme}>
                DESCARGAR INFORME
              </DownloadButton>
            </div>
          </div>

          <div className="row text-center mt-5">
            <div className="col-md-12">
              <img className="img-fit" src="assets/img/icono-verde.png" alt="icono" />
              <LogosCarousel className="logos-slider borde-verde" items={6} logos={logosVerde} />
            </div>
          </div>

          <div className="row text-center mt-5">
            <div className="col-md-4"></div>
            <div className="col-md-4">
              <img className="img-fit" src="assets/img/icono-rosado.png" alt="icono" />
              <LogosCarousel className="logos-dos borde-rosado" items={2} logos={logosRosado} />
            </div>
            <div className="col-md-4"></div>
          </div>

          <div className="row text-center mt-5">
            <div className="col-md-12">
              <img className="img-fit" src="assets/img/icono-amarillo.png" alt="icono" />
              <LogosCarousel className="logos-slider borde-amarillo" items={6} logos={logosAmarillo} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </>
  );
}

