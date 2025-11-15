import React from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Inicio from "../vistas/Inicio";
import Instrucciones from "../vistas/Instrucciones";
import Nosotros from "../vistas/Nosotros";
import InicioSesion from "../vistas/Iniciarsesion";
import Registro from "../vistas/Registro";
import Partida from "../vistas/Partida";
/*import PanelAdmin from "../vistas/PanelAdmin";*/
import RutaProtegida from "../componentes/RutaProtegida";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Inicio /> },
      { path: "/instrucciones", element: <Instrucciones /> },
      { path: "/nosotros", element: <Nosotros /> },
      { path: "/login", element: <InicioSesion /> },
      { path: "/registro", element: <Registro /> },

      {
        path: "/partida",
        element: (
          <RutaProtegida>
            <Partida />
          </RutaProtegida>
        ),
      },
/*
      {
        path: "/admin",
        element: (
          <RutaProtegida rolRequerido="admin">
            <PanelAdmin />
          </RutaProtegida>
        ),
      },
*/
    ],
  },
]);
