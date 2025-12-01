// src/Paginas/TableroPartida.jsx
import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import Tablero from "../componentes/Tablero";
import { apiGet, apiPost } from "../servicios/api";
import "../recursos/estilos/Pantallajuego.css";

export default function TableroPartida() {
  const { id } = useParams(); // id de PARTIDA

  const [size, setSize] = useState(null);
  const [casillas, setCasillas] = useState([]);
  const [partida, setPartida] = useState(null);
  const [jugadores, setJugadores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const intervaloRef = useRef(null);

  // Fase local (solo para mostrar)
  const [fase, setFase] = useState("colocacion");

  // Cargar tablero + partida + jugadores + casillas
  const fetchTablero = async () => {
    try {
      const data = await apiGet(`/tablero/partida/${id}`);

      setPartida(data.partida || null);
      setJugadores(data.partida?.Jugadors || []);

      const n =
        (data.tablero && data.tablero.n) ||
        (data.partida && data.partida.tamaño_tablero) ||
        10;

      setSize(n);
      setCasillas(data.casillas || []);
      setError("");
      setLoading(false);

      if (data.partida.estado === "en curso") {
        setFase("juego");
      }
    } catch (err) {
      console.error("Error cargando tablero:", err);
      setError("No se pudo cargar el tablero de la partida.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTablero();

    intervaloRef.current = setInterval(() => {
      fetchTablero();
    }, 1500);

    return () => {
      if (intervaloRef.current) clearInterval(intervaloRef.current);
    };
  }, [id]);


  // Clic en la celda
  const handleCellClick = async (x, y) => {
    if (!partida) return;

    if (fase !== "colocacion") {
      alert("Aún no implementamos la fase de juego.");
      return;
    }

    const turnoActualIndex = partida.turno_actual - 1;
    const jugadorTurno = jugadores[turnoActualIndex];
    if (!jugadorTurno) return;

    const colorTurno = jugadorTurno.color_equipo;

    // Buscar un soldado sin colocar del jugador del turno
    const soldadoSinPos = jugadorTurno.Soldados.find(
      (s) => s.pos_x === null || s.pos_y === null
    );

    if (!soldadoSinPos) {
      alert("Este jugador ya colocó sus 5 soldados");
      return;
    }

    const casilla = casillas.find((c) => c.x === x && c.y === y);
    if (!casilla) return;

    if (casilla.tipo_terreno !== "normal") {
      alert("No puedes colocar sobre obstáculo.");
      return;
    }

    try {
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

    fetchTablero();
  };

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
          <p>{partida?.estado || "Desconocido"}</p>
        </div>

        <div className="panel-box">
          <h3>Turno actual</h3>
          {jugadorTurno ? (
            <p>
              Turno de: <strong>{jugadorTurno.color_equipo.toUpperCase()}</strong>
            </p>
          ) : (
            <p>Esperando jugadores...</p>
          )}
        </div>

        <div className="panel-box">
          <h3>Fase</h3>
          <p>{fase === "colocacion" ? "Colocación de soldados" : "Juego en curso"}</p>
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
