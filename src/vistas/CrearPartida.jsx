import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiPost } from "../servicios/api";

export default function CrearPartida() {
  const [nombre, setNombre] = useState("");
  const [tamano, setTamano] = useState(10);
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const enviar = async (e) => {
    e.preventDefault();
    setMensaje("");

    const res = await apiPost("/partidas", {
      nombre,
      tamaño_tablero: tamano,
    });

    if (res?.error) {
      setMensaje(res.error);
      return;
    }

    if (res?.partida?.id) {
      navigate(`/lobby/${res.partida.id}`);
    } else if (res?.id) {
      navigate(`/lobby/${res.id}`);
    } else {
      setMensaje("No se pudo crear la partida.");
    }
  };

  return (
    <div className="page">
      <section className="page-section page-section--center">
        <h1 className="page-title">Crear Partida</h1>

        <form className="form" onSubmit={enviar}>
          <label>
            Nombre de la partida:
            <input
              type="text"
              placeholder="Ej: Batalla épica"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </label>

          <label>
            Tamaño del tablero:
            <input
              type="number"
              min="5"
              max="30"
              value={tamano}
              onChange={(e) => setTamano(e.target.value)}
            />
          </label>

          <button className="home-cta-primary">Crear</button>
        </form>

        {mensaje && <p style={{ marginTop: "1rem", color: "salmon" }}>{mensaje}</p>}
      </section>
    </div>
  );
}
