import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";

import "./assets/styles/base.css";
import "./assets/styles/layout.css";
import "./assets/styles/barraNavegacion.css";
import "./assets/styles/formularios.css";
import "./assets/styles/juego.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
