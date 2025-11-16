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

export default function Rutas() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />

      <Route path="/iniciosesion" element={<IniciarSesion />} />
      <Route path="/registro" element={<Registro />} />

      <Route path="/crearpartida" element={<CrearPartida />} />
      <Route path="/unirse" element={<UnirsePartida />} />
      <Route path="/lobby/:id" element={<LobbyPartida />} />

      <Route path="/juego/:id" element={<Partida />} />

      <Route path="/instrucciones" element={<Instrucciones />} />
      <Route path="/nosotros" element={<Nosotros />} />
    </Routes>
  );
}
