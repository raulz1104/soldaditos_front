// src/Paginas/TableroPartida.jsx (ajusta la ruta real si es distinta)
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // fase de juego local
  const [fase, setFase] = useState("colocacion");

  // turnos locales de colores (por ahora estático)
  const [coloresJugadores] = useState(["rojo", "azul", "verde"]);
  const [turnoIndex, setTurnoIndex] = useState(0);
  const [soldadosPorJugador, setSoldadosPorJugador] = useState({
    rojo: 5,
    azul: 5,
    verde: 5,
  });

  const intervaloRef = useRef(null);

  const colorTurnoActual = coloresJugadores[turnoIndex];

  // Función para obtener tablero + casillas desde el backend
  const fetchTablero = async () => {
    try {
      const data = await apiGet(`/tablero/partida/${id}`);
      // data: { partida, tablero, casillas }
      setPartida(data.partida || null);

      const n =
        (data.tablero && data.tablero.n) ||
        (data.partida && data.partida.tamaño_tablero) ||
        10;

      setSize(n);
      setCasillas(data.casillas || []);
      setError("");
      setLoading(false);
    } catch (err) {
      console.error("Error cargando tablero:", err);
      setError("No se pudo cargar el tablero de la partida.");
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1) cargar tablero la primera vez
    fetchTablero();

    // 2) refrescar cada 2 segundos para simular tiempo real
    intervaloRef.current = setInterval(() => {
      fetchTablero();
    }, 2000);

    return () => {
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleCellClick = async (x, y) => {
    if (fase !== "colocacion") return;
    if (!colorTurnoActual) return;
    if ((soldadosPorJugador[colorTurnoActual] || 0) <= 0) return;

    // No permitir colocar sobre muros, arbustos ni soldados ya puestos
    const casilla = casillas.find((c) => c.x === x && c.y === y);
    if (!casilla) return;
    if (casilla.tipo_terreno) return;

    // 1) Actualizar FRONT inmediatamente
    setCasillas((prev) =>
      prev.map((c) =>
        c.x === x && c.y === y
          ? { ...c, tipo_terreno: "soldado", color: colorTurnoActual }
          : c
      )
    );

    // 2) Avisar al BACK: usamos id de PARTIDA en la URL
    try {
      await apiPost(`/tablero/${id}/modificar-casilla`, {
        x,
        y,
        tipo_terreno: "soldado",
        id_objeto: null,
      });
    } catch (err) {
      console.error("Error notificando al backend:", err);
      // Opcional: podrías revertir el cambio en el front si falla
    }

    // 3) Actualizar turnos y conteo de soldados
    setSoldadosPorJugador((prev) => {
      const actual = prev[colorTurnoActual] || 0;
      const nuevo = {
        ...prev,
        [colorTurnoActual]: Math.max(actual - 1, 0),
      };

      const quedan = Object.values(nuevo).reduce((acc, v) => acc + v, 0);

      if (quedan <= 0) {
        setFase("juego");
      } else {
        // avanzar turno localmente
        const n = coloresJugadores.length;
        let siguiente = turnoIndex;
        for (let i = 0; i < n; i++) {
          siguiente = (siguiente + 1) % n;
          if ((nuevo[coloresJugadores[siguiente]] || 0) > 0) {
            break;
          }
        }
        setTurnoIndex(siguiente);
      }

      return nuevo;
    });
  };

  if (loading) return <p>Cargando tablero...</p>;
  if (!size) return <p>No se pudo cargar el tamaño del tablero.</p>;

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
          <h3>Fase</h3>
          <p>
            {fase === "colocacion"
              ? "Colocación de soldados"
              : "Juego en curso (por implementar)"}
          </p>
        </div>

        <div className="panel-box">
          <h3>Turno actual</h3>
          {fase === "colocacion" ? (
            <>
              <p>
                Turno del jugador:{" "}
                <strong>{colorTurnoActual?.toUpperCase()}</strong>
              </p>
              <ul style={{ fontSize: "0.9rem", paddingLeft: "1.2rem" }}>
                <li>ROJO: {soldadosPorJugador.rojo}</li>
                <li>AZUL: {soldadosPorJugador.azul}</li>
                <li>VERDE: {soldadosPorJugador.verde}</li>
              </ul>
              <p style={{ fontSize: "0.85rem", marginTop: "0.4rem" }}>
                Haz clic en una casilla vacía (sin muro ni arbusto) para colocar
                un soldado del color de tu turno.
              </p>
            </>
          ) : (
            <p>Fase de juego (por implementar).</p>
          )}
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
