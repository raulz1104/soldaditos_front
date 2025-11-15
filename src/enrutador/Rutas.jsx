import { Routes, Route } from "react-router-dom";
import React from "react";
import Inicio from "../vistas/Inicio";
import IniciarSesion from "../vistas/IniciarSesion";
import Registro from "../vistas/Registro";
import Partida from "../vistas/Partida";
import CrearPartida from "../vistas/CrearPartida";
import UnirsePartida from "../vistas/UnirsePartida";
import LobbyPartida from "../vistas/LobbyPartida";

export default function Rutas() {
  return (
    <Routes>
      <Route path="/crearpartida" element={<CrearPartida />} />
      <Route path="/unirse" element={<UnirsePartida />} />
      <Route path="/partida/:id" element={<LobbyPartida />} />
      <Route path="/" element={<Inicio />} />
      <Route path="/iniciosesion" element={<IniciarSesion />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/partida" element={<Partida />} />
    </Routes>
  );
}
