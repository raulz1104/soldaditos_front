import React, { useEffect, useState } from "react";
import { apiGet } from "../servicios/api";
import { useParams, useNavigate } from "react-router-dom";

export default function LobbyPartida() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [partida, setPartida] = useState(null);
  const [mensaje, setMensaje] = useState("");

  const cargar = async () => {
    const res = await apiGet(`/partidas/${id}`);
    if (res.error) {
      setMensaje(res.error);
    } else {
      setPartida(res);
    }
  };

  useEffect(() => {
    cargar();
    const intervalo = setInterval(cargar, 2000);
    return () => clearInterval(intervalo);
  }, []);

  if (!partida) return <p>Cargando partida...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Lobby de la partida</h1>

      <p><b>ID:</b> {partida.id}</p>
      <p><b>Nombre:</b> {partida.nombre}</p>
      <p><b>Estado:</b> {partida.estado}</p>

      <h3>Jugadores:</h3>
      <ul>
        {partida.jugadores.map((j) => (
          <li key={j.id}>{j.nombre_usuario || j.email}</li>
        ))}
      </ul>

      {partida.estado === "en_curso" && (
        <button onClick={() => navigate(`/juego/${id}`)}>
          Entrar al juego
        </button>
      )}

      <p>{mensaje}</p>
    </div>
  );
}
