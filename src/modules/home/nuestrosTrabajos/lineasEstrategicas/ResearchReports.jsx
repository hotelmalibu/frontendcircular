import React, { useEffect, useRef, useState } from "react";

const REPORTS = {
  "2024": `${process.env.PUBLIC_URL || ""}/informes/2024/index.html`,
  "2025": `${process.env.PUBLIC_URL || ""}/informes/2025/index.html`,
};

const PDFS = {
  "2024": ["ANDI_EconomiaCircular_Informe2024.pdf"],
  "2025": ["ANDI_EconomíaCircular_Informe2026.pdf", "ANDI_EconomíaCircular_Proyectos_Abastecimiento.pdf", "ANDI_EconomíaCircular_Proyectos_Producto.pdf", "ANDI_EconomíaCircular_Proyectos_Recuperacion.pdf"],
};

export default function ResearchReports() {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState("2025");
  const trigger = useRef(null);
  const frame = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const download = (event) => {
      if (!frame.current || event.source !== frame.current.contentWindow || event.origin !== "null") return;
      if (event.data?.type !== "research-report-download") return;
      const file = PDFS[year].find((name) => event.data.path === `assets/pdf/${name}`);
      if (!file) return;
      const link = document.createElement("a");
      link.href = `${process.env.PUBLIC_URL || ""}/informes/${year}/assets/pdf/${encodeURIComponent(file)}`;
      link.download = file;
      document.body.appendChild(link);
      link.click();
      link.remove();
    };
    window.addEventListener("message", download);
    return () => window.removeEventListener("message", download);
  }, [open, year]);

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  return (
    <div className="mt-6 not-italic" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        event.stopPropagation();
        close();
      }
    }}>
      <button ref={trigger} type="button" aria-expanded={open}
        aria-controls="research-reports"
        className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#1E305D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        onClick={() => setOpen(!open)}>
        {open ? "Ocultar informes" : "Ver informes de investigación"}
      </button>
      {open && (
        <section id="research-reports" aria-label="Informes de investigación y desarrollo"
          className="mt-4 overflow-hidden rounded-xl bg-white text-[#1E305D]">
          <div className="flex flex-wrap items-center gap-3 p-4 text-sm">
            <label htmlFor="research-report-year">Año del informe</label>
            <select id="research-report-year" value={year}
              className="rounded border border-gray-400 bg-white p-2"
              onChange={(event) => {
                if (Object.hasOwn(REPORTS, event.target.value)) setYear(event.target.value);
              }}>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>
            <button type="button" onClick={close} className="ml-auto rounded border px-3 py-2">Cerrar</button>
          </div>
          <p className="px-4 pb-3 text-sm font-normal">
            Si el informe no aparece, vuelve a seleccionar el año o recarga la página.
          </p>
          <iframe ref={frame} key={year} src={REPORTS[year]}
            title={`Informe de investigación ${year}`}
            sandbox="allow-scripts allow-downloads"
            referrerPolicy="no-referrer"
            className="h-[75vh] min-h-[400px] w-full border-0 bg-white" />
        </section>
      )}
    </div>
  );
}
