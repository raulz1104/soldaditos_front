import React from "react";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function LobbyPartida() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [partida, setPartida] = useState(null);

  async function cargar() {
    const res = await fetch(`https://soldaditos.onrender.com/partidas/${id}`);
    const data = await res.json();
    setPartida(data);
  }

  useEffect(() => {
    cargar();
    const interval = setInterval(cargar, 1500);
    return () => clearInterval(interval);
  }, [id]);

  if (!partida) return <p>Cargando...</p>;

  const jugadoresConectados = partida.Jugadors?.length ?? 0;

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "2rem auto",
        padding: "1.5rem",
        background: "var(--color-bg-soft)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-soft)"
      }}
    >
      <h1>Lobby de la partida</h1>

      <h2 style={{ marginTop: "1rem" }}>
        Partida #{partida.id}: {partida.nombre}
      </h2>

      <p><strong>Estado:</strong> {partida.estado}</p>
      <p><strong>Tamaño del tablero:</strong> {partida.tamaño_tablero}</p>

      <h3 style={{ marginTop: "1.5rem" }}>Jugadores en la partida:</h3>

      <p>
        Jugadores conectados: <strong>{jugadoresConectados} / 2</strong>
      </p>

      <ul>
        {partida.Jugadors?.map((j) => (
          <li key={j.id}>
            <strong>{j.nombre_equipo}</strong> (ID jugador: {j.id})
          </li>
        ))}
      </ul>

      {jugadoresConectados === 2 && (
        <button
          style={{
            marginTop: "1rem",
            padding: "10px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
          onClick={() => navigate(`/partida/${partida.id}/tablero`)}
        >
          Ir al tablero
        </button>
      )}
    </div>
  );
}
