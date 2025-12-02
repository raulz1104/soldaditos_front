import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import Tablero from "../componentes/Tablero";
import { API_URL } from "../servicios/api";
import { AuthContext } from "../contexto/AuthContext";

export default function PartidaTablero() {
  const { id } = useParams();
  const { usuario } = useContext(AuthContext);

  const [tablero, setTablero] = useState(null);
  const [casillas, setCasillas] = useState([]);
  const [jugadores, setJugadores] = useState([]);
  const [turnoActual, setTurnoActual] = useState("ROJO");
  const [soldadoSeleccionado, setSoldadoSeleccionado] = useState(null);
  const [estado, setEstado] = useState("");
  const [fase, setFase] = useState("");
  const [miJugador, setMiJugador] = useState(null); // jugador que corresponde al usuario actual

  // ================= POLLING ===================
  useEffect(() => {
    actualizarPartida();
    const intervalo = setInterval(actualizarPartida, 2000);
    return () => clearInterval(intervalo);
  }, []);

  const actualizarPartida = async () => {
    try {
      const res = await fetch(`${API_URL}/partidas/${id}`);
      const data = await res.json();

      const jugadoresData = data.Jugadors || [];
      setJugadores(jugadoresData);

      // Identificar el jugador actual en la partida
      const jugadorUsuario = jugadoresData.find(j => j.id_usuario === usuario.id);
      setMiJugador(jugadorUsuario || null);

      // Turno actual según backend (color)
      setTurnoActual((data.turno_actual || "rojo").toUpperCase());

      setEstado(data.estado);
      setFase(data.estado === "preparando" ? "Colocación de soldados" : "En curso");

      // Actualizamos casillas con soldados visibles
      const casillasActualizadas = data.Tablero.Casillas.map(c => {
        const soldado = jugadoresData.flatMap(j => j.Soldados)
          .find(s => s.pos_x === c.x && s.pos_y === c.y);

        let tipo_terreno = c.tipo_terreno;
        if (soldado) {
          const jugadorDelSoldado = jugadoresData.find(j => j.id === soldado.id_jugador);
          if (jugadorDelSoldado) {
            tipo_terreno = jugadorDelSoldado.color_equipo.toUpperCase() === "ROJO"
              ? "soldado_rojo"
              : "soldado_azul";
          }
        }

        return {
          ...c,
          soldado: soldado || null,
          tipo_terreno,
        };
      });
      setCasillas(casillasActualizadas);

      setTablero({ n: data.Tablero.n });
    } catch (err) {
      console.error("Error cargando partida:", err);
    }
  };

  // ================= SELECCIÓN DE SOLDADOS ===================
  const jugadorEnTurno = jugadores.find(j => j.color_equipo.toUpperCase() === turnoActual);
  const soldadosDisponibles = jugadorEnTurno?.Soldados.filter(
    s => s.pos_x === null && s.pos_y === null
  ) || [];

  const seleccionarSoldado = (s) => {
    if (!miJugador) {
      alert("No se pudo identificar tu jugador en la partida.");
      return;
    }

    // Verificamos que el soldado pertenece a mi jugador
    if (s.id_jugador !== miJugador.id) {
      alert("Este soldado no te pertenece.");
      return;
    }

    // Verificación adicional: solo permitir si es mi turno
    if (miJugador.color_equipo.toUpperCase() !== turnoActual) {
      alert(`No es tu turno. Turno actual: ${turnoActual}`);
      return;
    }

    setSoldadoSeleccionado(s);
  };

  // ================= MANEJO CLICK CASILLA ===================
  const manejarClickCasilla = async (x, y) => {
    if (!soldadoSeleccionado) return;

    if (!miJugador || soldadoSeleccionado.id_jugador !== miJugador.id) {
      alert("Este soldado no te pertenece.");
      setSoldadoSeleccionado(null);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/tablero/${id}/colocar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id_soldado: soldadoSeleccionado.id,
          x,
          y,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.mensaje || "Error desconocido al colocar soldado");
      }

      setSoldadoSeleccionado(null);
    } catch (err) {
      alert(err.message);
    }
  };

  // ================= PASAR TURNO ===================
  const pasarTurno = async () => {
    try {
      const res = await fetch(`${API_URL}/tablero/${id}/cambiar-turno`, {
        method: "POST",
      });
      if (!res.ok) throw new Error("No se pudo cambiar turno");
      const data = await res.json();
      setTurnoActual(data.turno_actual.toUpperCase());
      setSoldadoSeleccionado(null);
    } catch (err) {
      console.error("Error cambiando turno:", err);
      alert("No se pudo cambiar turno");
    }
  };

  if (!tablero) return <h2>Cargando...</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Partida #{id}</h1>
      <p><strong>Estado:</strong> {estado}</p>
      <p><strong>Fase:</strong> {fase}</p>
      <p><strong>Turno actual:</strong> {turnoActual}</p>

      {soldadosDisponibles.length === 0 && (
        <button onClick={pasarTurno} style={{ marginBottom: 10 }}>
          Pasar Turno
        </button>
      )}

      <h3>Selecciona un soldado:</h3>
      {soldadosDisponibles.length === 0 && <p>No quedan soldados disponibles</p>}
      {soldadosDisponibles.map(s => (
        <button
          key={s.id}
          onClick={() => seleccionarSoldado(s)}
          style={{
            marginRight: 5,
            backgroundColor: soldadoSeleccionado?.id === s.id ? "yellow" : "white",
          }}
        >
          Soldado {s.id}
        </button>
      ))}

      <Tablero
        size={tablero.n}
        casillas={casillas}
        onCellClick={manejarClickCasilla}
      />
    </div>
  );
}
