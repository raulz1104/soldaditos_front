import React, { useState } from "react";
import { apiPost } from "../servicios/api";
import { useNavigate } from "react-router-dom";

export default function CrearPartida() {
  const [nombre, setNombre] = useState("");
  const [tamañoTablero, setTamañoTablero] = useState(8);
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const enviar = async (e) => {
    e.preventDefault();
    setMensaje("");


    const res = await apiPost("/partidas", {
      nombre,
      tamaño_tablero: Number(tamañoTablero),
    });

    if (res.error) {
      setMensaje(res.error);
    } else {
      setMensaje("Partida creada correctamente (demo).");
      if (res.id) {
        navigate(`/lobby/${res.id}`);
      }
    }
  };

  return (
    <div className="page">
      <section className="page-section page-section--center">
        <h1 className="page-title">Crear nueva partida</h1>
        <p className="page-subtitle">
          Elige un nombre y el tamaño del tablero para tu partida de Soldaditos.
        </p>

        <form
          className="form"
          onSubmit={enviar}
          style={{ maxWidth: "400px", margin: "1.5rem auto 0" }}
        >
          <label style={{ display: "block", textAlign: "left", marginBottom: "1rem" }}>
            Nombre de la partida:
            <input
              type="text"
              placeholder="Ej: Duelo en el desierto"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              style={{ width: "100%", marginTop: "0.25rem" }}
            />
          </label>

          <label style={{ display: "block", textAlign: "left", marginBottom: "1rem" }}>
            Tamaño del tablero:
            <select
              value={tamañoTablero}
              onChange={(e) => setTamañoTablero(e.target.value)}
              style={{ width: "100%", marginTop: "0.25rem" }}
            >
              <option value={5}>5 x 5</option>
              <option value={6}>6 x 6</option>
              <option value={7}>7 x 7</option>
              <option value={8}>8 x 8</option>
            </select>
          </label>

          <div
            className="home-hero-actions"
            style={{ justifyContent: "center", marginTop: "1.5rem" }}
          >
            <button className="home-cta-primary" type="submit">
              Crear partida
            </button>
          </div>
        </form>

        {mensaje && (
          <p style={{ marginTop: "1rem", fontSize: "0.9rem" }}>{mensaje}</p>
        )}
      </section>
    </div>
  );
}
