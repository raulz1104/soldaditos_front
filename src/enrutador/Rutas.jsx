import { Routes, Route } from "react-router-dom";
import React from "react";

import Inicio from "../vistas/Inicio";
import IniciarSesion from "../vistas/IniciarSesion";
import Registro from "../vistas/Registro";
import Partida from "../vistas/Juego";
import CrearPartida from "../vistas/CrearPartida";
import UnirsePartida from "../vistas/UnirsePartida";
import LobbyPartida from "../vistas/LobbyPartida";
import Instrucciones from "../vistas/Instrucciones";
import Nosotros from "../vistas/Nosotros";
import PruebaTablero from "../vistas/PruebaTablero";
import TableroPartida from "../vistas/TableroPartida";

import RutaProtegida from "../componentes/RutaProtegida";

export default function Rutas() {
  return (
    <Routes>

      <Route path="/" element={<Inicio />} />
      <Route path="/prueba-tablero" element={<PruebaTablero />} />

      <Route path="/iniciosesion" element={<IniciarSesion />} />
      <Route path="/registro" element={<Registro />} />

      {/* protegido pa no saltar nadaaa */}
      <Route
        path="/crearpartida"
        element={
          <RutaProtegida>
            <CrearPartida />
          </RutaProtegida>
        }
      />

      <Route
        path="/unirse"
        element={
          <RutaProtegida>
            <UnirsePartida />
          </RutaProtegida>
        }
      />

      <Route
        path="/lobby/:id"
        element={
          <RutaProtegida>
            <LobbyPartida />
          </RutaProtegida>
        }
      />

      {/* tableroooooooo */}
      <Route
        path="/partida/:id/tablero"
        element={
          <RutaProtegida>
            <TableroPartida />
          </RutaProtegida>
        }
      />

      <Route
        path="/juego/:id"
        element={
          <RutaProtegida>
            <Partida />
          </RutaProtegida>
        }
      />

      <Route path="/instrucciones" element={<Instrucciones />} />
      <Route path="/nosotros" element={<Nosotros />} />
      
    </Routes>
  );
}
