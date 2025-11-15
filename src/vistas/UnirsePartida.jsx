import React, { useState } from "react";
import { apiPost } from "../servicios/api";
import { useNavigate } from "react-router-dom";

export default function UnirsePartida() {
  const [id, setId] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const enviar = async (e) => {
    e.preventDefault();
    setMensaje("");

    const res = await apiPost(`/partidas/unirse/${id}`);

    if (res.error) {
      setMensaje(res.error);
    } else {
      setMensaje("Te uniste a la partida (demo).");
      navigate(`/lobby/${id}`);
    }
  };

  return (
    <div className="page">
      <section className="page-section page-section--center">
        <h1 className="page-title">Unirse a una partida</h1>
        <p className="page-subtitle">
          Ingresa el ID de una partida existente para unirte al lobby.
        </p>

        <form
          className="form"
          onSubmit={enviar}
          style={{ maxWidth: "400px", margin: "1.5rem auto 0" }}
        >
          <label style={{ display: "block", textAlign: "left", marginBottom: "1rem" }}>
            ID de la partida:
            <input
              type="text"
              placeholder="Ej: 1, 2, 3..."
              value={id}
              onChange={(e) => setId(e.target.value)}
              style={{ width: "100%", marginTop: "0.25rem" }}
            />
          </label>

          <div
            className="home-hero-actions"
            style={{ justifyContent: "center", marginTop: "1.5rem" }}
          >
            <button className="home-cta-primary" type="submit">
              Unirse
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
