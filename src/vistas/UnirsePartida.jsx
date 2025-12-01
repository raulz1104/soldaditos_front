import React, { useState } from "react";
import { apiPost } from "../servicios/api";
import { useNavigate } from "react-router-dom";

export default function UnirsePartida() {
  const [codigo, setCodigo] = useState("");
  const navigate = useNavigate();

  const unirse = async (e) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("usuario");
    if (!storedUser) {
      alert("Debes iniciar sesión antes de unirte a una partida.");
      return;
    }

    let user;
    try {
      user = JSON.parse(storedUser);
    } catch (err) {
      console.error("Error leyendo usuario desde localStorage", err);
      alert("Ocurrió un problema con la sesión. Inicia sesión nuevamente.");
      return;
    }

    const res = await apiPost(`/partidas/${codigo}/unirse`, {
      id_usuario: user.id,
    });

    if (res.error || res.mensaje === "id_usuario es obligatorio") {
      alert(res.error || res.mensaje || "No se pudo unir a la partida.");
      return;
    }

    navigate(`/lobby/${codigo}`);
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "20px",
        background: "var(--color-bg-soft)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-soft)",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Unirse a Partida</h1>

      <form onSubmit={unirse} style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Ingresa el ID de la partida"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "var(--radius-md)",
            border: "1px solid #666",
            marginBottom: "15px",
          }}
        />

        <button
          style={{
            width: "100%",
            padding: "12px",
            background: "var(--color-primary)",
            border: "none",
            color: "#fff",
            fontSize: "1rem",
            borderRadius: "var(--radius-md)",
            cursor: "pointer",
          }}
        >
          Unirse
        </button>
      </form>
    </div>
  );
}
