import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import ResearchReports from "./ResearchReports";

test("loads only fixed report URLs on demand and keeps the iframe isolated", () => {
  render(<ResearchReports />);
  expect(screen.queryByTitle(/Informe de/)).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Ver informes de investigación" }));
  let frame = screen.getByTitle("Informe de investigación 2025");
  expect(frame.getAttribute("src")).toBe("/informes/2025/index.html");
  expect(frame.getAttribute("sandbox")).toBe("allow-scripts allow-downloads");
  fireEvent.change(screen.getByLabelText("Año del informe"), { target: { value: "2024" } });
  frame = screen.getByTitle("Informe de investigación 2024");
  expect(frame.getAttribute("src")).toBe("/informes/2024/index.html");
  fireEvent.click(screen.getByRole("button", { name: "Cerrar" }));
  expect(screen.queryByTitle(/Informe de/)).toBeNull();
  expect(screen.getByRole("button", { name: /Ver informes/ })).toHaveFocus();
});
