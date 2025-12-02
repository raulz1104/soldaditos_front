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

  // Normaliza una casilla desde diferentes formas que el backend pueda devolverla
  const normalizeCasilla = (c) => {
    // defensivo: c puede ser undefined/null
    if (!c) return null;

    // Preferir los campos con el nombre que use el backend, pero tolerar variaciones
    const tipo_terreno =
      (typeof c.tipo_terreno !== "undefined" && c.tipo_terreno) ||
      (typeof c.tipoTerreno !== "undefined" && c.tipoTerreno) ||
      (typeof c.tipo !== "undefined" && c.tipo) ||
      "normal";

    const tipo_objeto =
      (typeof c.tipo_objeto !== "undefined" && c.tipo_objeto) ||
      (typeof c.tipoObjeto !== "undefined" && c.tipoObjeto) ||
      (typeof c.tipo_obj !== "undefined" && c.tipo_obj) ||
      "sin_objeto";

    return {
      id: c.id,
      id_tablero: c.id_tablero || c.idTablero || null,
      x: Number(c.x),
      y: Number(c.y),
      tipo_terreno,
      tipo_objeto,
      Objeto: c.Objeto || c.objeto || null,
      raw: c
    };
  };

  const fetchAll = async () => {
    try {
      setError("");
      setLoading(true);

      // 1) Traer partida
      const partidaData = await apiGet(`/partidas/${id}`);
      setPartida(partidaData);
      setJugadores(partidaData.Jugadors || []);

      // 2) Intentar traer tablero completo (tablero + casillas)
      let tableroData = null;
      try {
        tableroData = await apiGet(`/tablero/${id}`);
      } catch (errTab) {
        console.warn("No se pudo obtener /tablero/:id (intentar /tablero/:id/casillas):", errTab);
        tableroData = null;
      }

      let casillasArr = [];

      if (tableroData && Array.isArray(tableroData.casillas)) {
        // Respuesta tipo { tablero, casillas }
        const rawCasillas = tableroData.casillas;
        casillasArr = rawCasillas.map(normalizeCasilla).filter(Boolean);
        // tamaño: buscar en tableroData.tablero.n o en otras variantes
        const nFromTablero =
          (tableroData.tablero && tableroData.tablero.n) ||
          tableroData.n ||
          partidaData.tamaño_tablero;
        setSize(nFromTablero || partidaData.tamaño_tablero || 10);
      } else if (tableroData && Array.isArray(tableroData)) {
        // Si backend devolvió directamente array de casillas (raro)
        casillasArr = tableroData.map(normalizeCasilla).filter(Boolean);
        setSize(partidaData.tamaño_tablero || 10);
      } else {
        // Fallback: pedir solo casillas con endpoint /tablero/:id/casillas
        try {
          const casillasOnly = await apiGet(`/tablero/${id}/casillas`);
          const raw = Array.isArray(casillasOnly) ? casillasOnly : (casillasOnly.casillas || []);
          casillasArr = raw.map(normalizeCasilla).filter(Boolean);
          setSize(partidaData.tamaño_tablero || 10);
        } catch (errCas) {
          console.error("No se pudo obtener las casillas (fallback):", errCas);
          setError("No se pudo cargar las casillas del tablero.");
        }
      }

      // Forzar nueva referencia para que React re-renderice el tablero
      setCasillas([...casillasArr]);

      // logs para debugging (puedes borrarlos luego)
      console.log("PARTIDA (fetchAll):", partidaData && partidaData.id, "estado:", partidaData && partidaData.estado, "tamaño_tablero:", partidaData && partidaData.tamaño_tablero);
      console.log("TABLERO respuesta raw:", tableroData);
      console.log("CASILLAS normalizadas (primeras 10):", casillasArr.slice(0, 10));
    } catch (err) {
      console.error("Error cargando tablero:", err);
      setError("No se pudo cargar el tablero de la partida.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    intervaloRef.current = setInterval(fetchAll, 1500);
    return () => clearInterval(intervaloRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleCellClick = async (x, y) => {
    if (!partida) return;

    // Acepta estados "colocacion" o "preparando" según tus flows
    if (partida.estado !== "colocacion" && partida.estado !== "preparando") {
      alert("Aún no implementamos la fase de juego.");
      return;
    }

    const turnoIndex = partida.turno_actual - 1;
    const jugadorTurno = jugadores[turnoIndex];
    if (!jugadorTurno) return;

    const soldadoSinPos = (jugadorTurno.Soldados || []).find(
      (s) => s.pos_x === null || s.pos_y === null
    );

    if (!soldadoSinPos) {
      alert("Ese jugador ya colocó sus soldados.");
      return;
    }

    const casilla = casillas.find((c) => c.x === x && c.y === y);
    if (!casilla || casilla.tipo_terreno !== "normal") {
      alert("No puedes colocar aquí.");
      return;
    }

    try {
      await apiPost(`/tablero/${id}/colocar`, {
        id_soldado: soldadoSinPos.id,
        x,
        y,
      });
    } catch (err) {
      alert(err.response && err.response.data && err.response.data.mensaje ? err.response.data.mensaje : "Error colocando soldado");
      return;
    }

    // recargar
    fetchAll();
  };

  if (loading) return <p>Cargando tablero...</p>;
  if (!size) return <p>No se pudo cargar el tamaño del tablero.</p>;

  const jugadorTurno =
    jugadores.length >= 2 ? jugadores[partida.turno_actual - 1] : null;

  return (
    <div className="juego-container">
      <div className="tablero-container">
        <Tablero
          size={size}
          casillas={casillas}
          onCellClick={handleCellClick}
        />
      </div>

      <aside className="panel-lateral">
        <h2>Partida #{id}</h2>

        <div className="panel-box">
          <h3>Estado</h3>
          <p>{partida && partida.estado}</p>
        </div>

        <div className="panel-box">
          <h3>Turno actual</h3>
          {jugadorTurno ? (
            <p>
              Turno de: <strong>{(jugadorTurno.color_equipo || jugadorTurno.nombre_equipo || "").toUpperCase()}</strong>
            </p>
          ) : (
            <p>Esperando jugadores...</p>
          )}
        </div>

        <div className="panel-box">
          <h3>Soldados por jugador</h3>
          <ul>
            {jugadores.map((j) => {
              const colocados = (j.Soldados || []).filter(
                (s) => s.pos_x !== null && s.pos_y !== null
              ).length;
              return (
                <li key={j.id}>
                  {(j.color_equipo || j.nombre_equipo || "").toUpperCase()}: {colocados}/5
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
