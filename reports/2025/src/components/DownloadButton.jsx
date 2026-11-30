/**
 * Botón de descarga de PDF. Envía el evento `descarga_informe` a Google Analytics (GA4).
 */
export default function DownloadButton({
  href,
  file = 'Informe_Gestion_2024',
  className = 'btn-principal',
  icon = 'circle-right',
  children,
}) {
  const handleClick = (event) => {
    if (window.parent !== window) {
      event.preventDefault();
      window.parent.postMessage({ type: 'research-report-download', path: href }, window.location.origin);
      return;
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'descarga_informe', {
        event_category: 'engagement',
        event_label: file,
      });
    }
  };

  return (
    <a className={`btn ${className} Descargar`} download href={href} onClick={handleClick}>
      <span className="btn-icon">
        <i className={`fas fa-solid fa-${icon} fa-beat`}></i>
      </span>
      <span className="btn-text">{children}</span>
    </a>
  );
}

