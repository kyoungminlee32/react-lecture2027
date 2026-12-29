import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";

import "./assets/scss/reset.scss";
import "./assets/scss/variables.scss";
import "./assets/scss/variablesDark.scss";
import "./assets/scss/base.scss";
import "./assets/scss/layout.scss";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <BrowserRouter>
    <App />
  </BrowserRouter>,
  // </StrictMode>,
);
