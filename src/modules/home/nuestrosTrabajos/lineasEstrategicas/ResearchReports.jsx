import React from "react";

export default function ResearchReports() {
  return (
    <div className="mt-6 not-italic">
      <p className="mb-3 text-sm font-normal text-white/90">
        Consulta cada informe en una nueva pestaña.
      </p>
      <div className="flex flex-wrap gap-3">
        {["2024", "2025"].map((year) => (
          <a key={year}
            href={`${process.env.PUBLIC_URL || ""}/informes/${year}/index.html`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#1E305D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            aria-label={`Ver informe ${year} (abre en nueva pestaña)`}>
            Ver informe {year}
          </a>
        ))}
      </div>
    </div>
  );
}
