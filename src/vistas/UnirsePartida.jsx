import React, { useState } from "react";
import { apiPost } from "../servicios/api";
import { useNavigate } from "react-router-dom";

export default function UnirsePartida() {
  const [id, setId] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const enviar = async (e) => {
    e.preventDefault();

    const res = await apiPost(`/partidas/unirse/${id}`);

    if (res.error) {
      setMensaje(res.error);
    } else {
      navigate(`/partida/${id}`);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Unirse a una partida</h1>

      <form onSubmit={enviar}>
        <input
          placeholder="ID de la partida"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <br />

        <button>Unirse</button>
      </form>

      <p>{mensaje}</p>
    </div>
  );
}
