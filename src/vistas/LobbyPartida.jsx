// src/paginas/LobbyPartida.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiGet, apiPost } from "../servicios/api";

/**
 * Lee el usuario guardado en localStorage ("usuario")
 * y devuelve su id (puede ser .id o .id_usuario según el backend).
 */
function getUsuarioActualId() {
  try {
    const raw = localStorage.getItem("usuario");
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    // Probamos id y id_usuario, por si el backend usa uno u otro
    return parsed.id ?? parsed.id_usuario ?? null;
  } catch (e) {
    console.error("No se pudo leer usuario desde localStorage", e);
    return null;
  }
}

export default function LobbyPartida() {
  const { id } = useParams();          // id de la partida
  const navigate = useNavigate();
  const [partida, setPartida] = useState(null);
  const [error, setError] = useState("");

  async function cargarYAutoUnirse() {
    try {
      setError("");

      // 1) Traemos el estado actual de la partida
      const data = await apiGet(`/partidas/${id}`);

      const jugadoresConectados = data.Jugadors?.length ?? 0;
      const storageKey = `partida_${id}_joined`;

      // 2) Obtenemos el id de este usuario desde localStorage
      const idUsuario = getUsuarioActualId();

      // ¿Esta pestaña ya marcó que se unió?
      const yaMarcoJoinedFrontend =
        localStorage.getItem(storageKey) === "true";

      // ¿El usuario ya aparece en la lista de Jugadors del backend?
      const yaEstaEnLista =
        idUsuario && Array.isArray(data.Jugadors)
          ? data.Jugadors.some((j) => j.id_usuario === idUsuario)
          : false;

      // DEBUG si quieres ver qué está pasando
      // console.log("DEBUG LOBBY");
      // console.log("idUsuario:", idUsuario);
      // console.log("jugadoresConectados:", jugadoresConectados);
      // console.log("yaEstaEnLista:", yaEstaEnLista);
      // console.log("yaMarcoJoinedFrontend:", yaMarcoJoinedFrontend);

      // 3) Si hay cupo (< 2), tengo usuario logueado y aún no estoy en la partida → me uno
      if (
        idUsuario &&
        jugadoresConectados < 2 &&
        !yaEstaEnLista &&
        !yaMarcoJoinedFrontend
      ) {
        try {
          await apiPost(`/partidas/${id}/unirse`, {
            id_usuario: idUsuario,
          });

          // Marcamos que esta pestaña ya pidió unirse
          localStorage.setItem(storageKey, "true");

          // Volvemos a pedir la partida para tener la lista actualizada
          const dataRefrescada = await apiGet(`/partidas/${id}`);
          setPartida(dataRefrescada);
          return;
        } catch (err) {
          console.error("Error auto uniéndose a la partida:", err);
          setError("No se pudo unir automáticamente a la partida.");
        }
      }

      // Si no había que auto-unirse, solo guardamos la partida tal cual
      setPartida(data);
    } catch (err) {
      console.error("Error cargando partida", err);
      setError("No se pudo cargar la partida.");
    }
  }

  useEffect(() => {
    cargarYAutoUnirse();

    // Refrescamos el lobby cada 1.5 segundos
    const interval = setInterval(cargarYAutoUnirse, 1500);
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
        boxShadow: "var(--shadow-soft)",
      }}
    >
      <h1>Lobby de la partida</h1>

      <h2 style={{ marginTop: "1rem" }}>
        Partida #{partida.id}: {partida.nombre}
      </h2>

      <p>
        <strong>Estado:</strong> {partida.estado}
      </p>
      <p>
        <strong>Tamaño del tablero:</strong> {partida.tamaño_tablero}
      </p>

      <h3 style={{ marginTop: "1.5rem" }}>Jugadores en la partida:</h3>

      <p>
        Jugadores conectados: <strong>{jugadoresConectados} / 2</strong>
      </p>

      <ul>
        {partida.Jugadors?.map((j) => (
          <li key={j.id}>
            <strong>{j.nombre_equipo}</strong> (ID jugador: {j.id}, usuario:{" "}
            {j.id_usuario})
          </li>
        ))}
      </ul>

      {error && (
        <p style={{ marginTop: "1rem", color: "salmon" }}>{error}</p>
      )}

      {jugadoresConectados === 2 && (
        <button
          style={{
            marginTop: "1rem",
            padding: "10px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={() => navigate(`/partida/${partida.id}/tablero`)}
        >
          Ir al tablero
        </button>
      )}
    </div>
  );
}
