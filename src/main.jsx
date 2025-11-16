import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./contexto/AuthContext";
import "./recursos/estilos/base.css";
import "./recursos/estilos/layout.css";
import "./recursos/estilos/barraNavegacion.css";
import "./recursos/estilos/formularios.css";
import "./recursos/estilos/juego.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

