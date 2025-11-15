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

    const res = await apiPost("/partidas", { 
      nombre,
      tamaño_tablero: Number(tamañoTablero)
    });

    if (res.error) {
      setMensaje(res.error);
    } else {
      navigate(`/partida/${res.id}`);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Crear nueva partida</h1>

      <form onSubmit={enviar}>
        
        <label>Nombre de la partida:</label><br />
        <input
          placeholder="Nombre de la partida"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <br /><br />

        <label>Tamaño del tablero:</label><br />
        <select
          value={tamañoTablero}
          onChange={(e) => setTamañoTablero(e.target.value)}
        >
          <option value={5}>5 x 5</option>
          <option value={6}>6 x 6</option>
          <option value={7}>7 x 7</option>
        </select>

        <br /><br />
        <button type="submit">Crear</button>
      </form>

      <p>{mensaje}</p>
    </div>
  );
}
