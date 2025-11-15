import { Routes, Route } from "react-router-dom";
import React from "react";
import Inicio from "../vistas/Inicio";
import IniciarSesion from "../vistas/IniciarSesion";
import Registro from "../vistas/Registro";
import Partida from "../vistas/Partida";

export default function Rutas() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/login" element={<IniciarSesion />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/partida" element={<Partida />} />
    </Routes>
  );
}
