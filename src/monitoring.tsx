import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "./index.css";
import PerformanceMonitoring from "./PerformanceMonitoring";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PerformanceMonitoring />
    <Analytics />
  </StrictMode>,
);
