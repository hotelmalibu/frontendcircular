import React from "react";
import { render, screen } from "@testing-library/react";
import ResearchReports from "./ResearchReports";

test("opens the fixed report URLs in new tabs without an opener", () => {
  render(<ResearchReports />);
  for (const year of ["2024", "2025"]) {
    const link = screen.getByRole("link", { name: new RegExp(`Ver informe ${year}`) });
    expect(link).toHaveAttribute("href", `/informes/${year}/index.html`);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
});
