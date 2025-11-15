import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./contexto/AuthContext";
import "./assets/styles/base.css";
import "./assets/styles/layout.css";
import "./assets/styles/barraNavegacion.css";
import "./assets/styles/formularios.css";
import "./assets/styles/juego.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

