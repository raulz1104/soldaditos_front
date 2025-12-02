// src/Paginas/TableroPartida.jsx
import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import Tablero from "../componentes/Tablero";
import { apiGet, apiPost } from "../servicios/api";
import "../recursos/estilos/Pantallajuego.css";

export default function TableroPartida() {
  const { id } = useParams(); // id de la PARTIDA

  const [size, setSize] = useState(null);
  const [casillas, setCasillas] = useState([]);
  const [partida, setPartida] = useState(null);
  const [jugadores, setJugadores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const intervaloRef = useRef(null);

  // ===============================
  // CARGAR DATOS DEL BACKEND
  // ===============================
  const fetchAll = async () => {
    try {
      setError("");

      // 1) GET /partidas/:id  → estado, tamaño, jugadores
      const partidaData = await apiGet(`/partidas/${id}`);
      setPartida(partidaData);
      setJugadores(partidaData.Jugadors || []);

      // 2) GET /tablero/:id → tamaño n y casillas
      const tableroData = await apiGet(`/tablero/${id}`);
      setSize(tableroData.n || partidaData.tamaño_tablero || 10);
      setCasillas(tableroData.casillas || []);

      setLoading(false);
    } catch (err) {
      console.error("Error cargando tablero:", err);
      setError("No se pudo cargar el tablero de la partida.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();

    intervaloRef.current = setInterval(fetchAll, 1500);
    return () => clearInterval(intervaloRef.current);
  }, [id]);

  // ===============================
  // COLOCAR SOLDADO
  // ===============================
  const handleCellClick = async (x, y) => {
    if (!partida) return;

    // Solo fase colocación
    if (partida.estado !== "colocacion") {
      alert("Aún no implementamos la fase de juego.");
      return;
    }

    // turnoActual es 1 o 2 → índice = turno - 1
    const turnoActualIndex = partida.turno_actual - 1;
    const jugadorTurno = jugadores[turnoActualIndex];
    if (!jugadorTurno) return;

    // Color del jugador del turno
    const colorTurno = jugadorTurno.color_equipo;

    // Buscar soldado sin posición
    const soldadoSinPos = jugadorTurno.Soldados.find(
      (s) => s.pos_x === null || s.pos_y === null
    );

    if (!soldadoSinPos) {
      alert("Este jugador ya colocó sus 5 soldados");
      return;
    }

    // Validar casilla
    const casilla = casillas.find((c) => c.x === x && c.y === y);
    if (!casilla || casilla.tipo_terreno !== "normal") {
      alert("No puedes colocar sobre obstáculo o casilla ocupada.");
      return;
    }

    try {
      // POST /tablero/:id/colocar
      await apiPost(`/tablero/${id}/colocar`, {
        id_soldado: soldadoSinPos.id,
        x,
        y,
      });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.mensaje || "Error colocando soldado");
      return;
    }

    // Refrescar tablero
    fetchAll();
  };

  // ===============================
  // RENDER
  // ===============================
  if (loading) return <p>Cargando tablero...</p>;
  if (!size) return <p>No se pudo cargar el tamaño del tablero.</p>;

  const jugadorTurno =
    jugadores.length >= 2 ? jugadores[partida.turno_actual - 1] : null;

  return (
    <div className="juego-container">
      <div className="tablero-container">
        <Tablero size={size} casillas={casillas} onCellClick={handleCellClick} />
      </div>

      <aside className="panel-lateral">
        <h2>Partida #{id}</h2>

        <div className="panel-box">
          <h3>Estado</h3>
          <p>{partida?.estado}</p>
        </div>

        <div className="panel-box">
          <h3>Turno actual</h3>
          {jugadorTurno ? (
            <p>
              Turno de:{" "}
              <strong>{jugadorTurno.color_equipo.toUpperCase()}</strong>
            </p>
          ) : (
            <p>Esperando jugadores...</p>
          )}
        </div>

        <div className="panel-box">
          <h3>Soldados por jugador</h3>
          <ul>
            {jugadores.map((j) => {
              const colocados = j.Soldados.filter(
                (s) => s.pos_x !== null && s.pos_y !== null
              ).length;
              return (
                <li key={j.id}>
                  {j.color_equipo.toUpperCase()}: {colocados}/5
                </li>
              );
            })}
          </ul>
        </div>

        {error && (
          <div className="panel-box" style={{ borderColor: "salmon" }}>
            <h3>Error</h3>
            <p style={{ color: "salmon" }}>{error}</p>
          </div>
        )}
      </aside>
    </div>
  );
}
