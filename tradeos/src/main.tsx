import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { applyAccent, sanitizeBrand } from "./lib/brand";
import { readStored } from "./lib/storage";
import type { Brand } from "./types";
import "./index.css";

// Apply the saved accent before first paint so there is no colour flash.
applyAccent(sanitizeBrand(readStored<Partial<Brand>>("brand")).accent);

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
