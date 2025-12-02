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
  const [miJugador, setMiJugador] = useState(null);
  const [accion, setAccion] = useState("mover");
  const [armaSeleccionada, setArmaSeleccionada] = useState("");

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

      const jugadorUsuario = jugadoresData.find(j => j.id_usuario === usuario.id);
      setMiJugador(jugadorUsuario || null);

      setEstado(data.estado);
      setFase(data.estado === "preparando" ? "Colocación de soldados" : "En curso");

      let turnoColor = "ROJO";
      if (data.estado === "en curso" || data.turno_actual) {
        if (typeof data.turno_actual === "string") {
          turnoColor = data.turno_actual.toUpperCase();
        } else if (typeof data.turno_actual === "number") {
          turnoColor = data.turno_actual === 1 ? "ROJO" : "AZUL";
        }
      }
      setTurnoActual(turnoColor);

      const todosColocados = jugadoresData.every(j =>
        j.Soldados.every(s => s.pos_x !== null && s.pos_y !== null)
      );

      if (data.estado === "preparando" && todosColocados) {
        try {
          const resComenzar = await fetch(`${API_URL}/partidas/${id}/comenzar`, { method: "POST" });
          const dataComenzar = await resComenzar.json();
          if (resComenzar.ok) {
            setEstado("en curso");
            setFase("En curso");
            const ultimoJugador = jugadoresData.find(j =>
              j.Soldados.some(s => s.pos_x === null || s.pos_y === null)
            );
            setTurnoActual(ultimoJugador ? ultimoJugador.color_equipo.toUpperCase() : "ROJO");
          }
        } catch (err) {
          console.error("Error iniciando partida:", err);
        }
      }

      const casillasActualizadas = data.Tablero.Casillas.map(c => {
        const soldado = jugadoresData.flatMap(j => j.Soldados)
          .find(s => s.pos_x === c.x && s.pos_y === c.y && s.id_jugador !== null);

        let tipo_terreno = c.tipo_terreno;
        let vida = null;
        let seleccionado = false;
        if (soldado) {
          const jugadorDelSoldado = jugadoresData.find(j => j.id === soldado.id_jugador);
          if (jugadorDelSoldado) {
            tipo_terreno = jugadorDelSoldado.color_equipo.toUpperCase() === "ROJO"
              ? "soldado_rojo"
              : "soldado_azul";
            vida = soldado.vida;
            seleccionado = soldadoSeleccionado?.id === soldado.id;
          }
        }

        return { ...c, soldado: soldado || null, tipo_terreno, vida, seleccionado };
      });
      setCasillas(casillasActualizadas);

      setTablero({ n: data.Tablero.n });
    } catch (err) {
      console.error("Error cargando partida:", err);
    }
  };

  const jugadorEnTurno = jugadores.find(j => j.color_equipo.toUpperCase() === turnoActual);
  const soldadosDisponibles = jugadorEnTurno?.Soldados.filter(s =>
    estado === "preparando" ? s.pos_x === null && s.pos_y === null : s.pos_x !== null && s.pos_y !== null
  ) || [];

  const seleccionarSoldado = (s) => {
    if (!miJugador) return;
    if (s.id_jugador !== miJugador.id) return;
    if (miJugador.color_equipo.toUpperCase() !== turnoActual) return;
    setSoldadoSeleccionado(s);
  };

  const manejarClickCasilla = async (x, y) => {
    if (!soldadoSeleccionado) return;

    if (estado === "preparando") {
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
        const data = await res.json();
        if (!res.ok) throw new Error(data.mensaje || "Error colocando soldado");
        setSoldadoSeleccionado(null);
      } catch (err) {
        alert(err.message);
      }
    } else if (estado === "en curso") {
      if (accion === "mover") {
        try {
          const res = await fetch(`${API_URL}/tablero/${id}/mover`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id_soldado: soldadoSeleccionado.id,
              to_x: x,
              to_y: y,
            }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.mensaje || "Error moviendo soldado");
          setSoldadoSeleccionado(null);
        } catch (err) {
          alert(err.message);
        }
      } else if (accion === "atacar") {
        if (!armaSeleccionada) return;
        try {
          const res = await fetch(`${API_URL}/tablero/${id}/atacar`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id_soldado: soldadoSeleccionado.id,
              arma: armaSeleccionada,
              to_x: x,
              to_y: y,
            }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.mensaje || "Error atacando");
          setSoldadoSeleccionado(null);
        } catch (err) {
          alert(err.message);
        }
      }
    }
  };

  const pasarTurno = async () => {
    if (!miJugador || miJugador.color_equipo.toUpperCase() !== turnoActual) return;
    try {
      const res = await fetch(`${API_URL}/tablero/${id}/cambiar-turno`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.mensaje || "Error cambiando turno");
      setTurnoActual(data.turno_actual.toUpperCase());
      setSoldadoSeleccionado(null);
    } catch (err) {
      alert("No se pudo cambiar turno");
    }
  };

  if (!tablero) return <h2>Cargando...</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Partida #{id}</h1>
      <p>Estado: {estado}</p>
      <p>Fase: {fase}</p>
      <p>Turno actual: {turnoActual}</p>

      <button onClick={pasarTurno} style={{ marginBottom: 10 }}
        disabled={!miJugador || miJugador.color_equipo.toUpperCase() !== turnoActual}>
        Pasar Turno
      </button>

      <h3>Selecciona un soldado:</h3>
      {soldadosDisponibles.length === 0 && <p>No quedan soldados disponibles</p>}
      {soldadosDisponibles.map(s => (
        <button
          key={s.id}
          onClick={() => seleccionarSoldado(s)}
          style={{ marginRight: 5, backgroundColor: soldadoSeleccionado?.id === s.id ? "yellow" : "white" }}
        >
          Soldado {s.id} (Vida: {s.vida})
        </button>
      ))}

      {estado === "en curso" && soldadoSeleccionado &&
        <div style={{ marginTop: 10 }}>
          <label>
            Acción:
            <select value={accion} onChange={e => setAccion(e.target.value)}>
              <option value="mover">Mover</option>
              <option value="atacar">Atacar</option>
            </select>
          </label>
          {accion === "atacar" &&
            <div>
              <label>
                Arma:
                <select value={armaSeleccionada} onChange={e => setArmaSeleccionada(e.target.value)}>
                  {miJugador?.Armas.filter(a => a.municion > 0).map(a => (
                    <option key={a.id} value={a.nombre}>{a.nombre} ({a.municion})</option>
                  ))}
                </select>
              </label>
            </div>
          }
        </div>
      }

      <Tablero size={tablero.n} casillas={casillas} onCellClick={manejarClickCasilla} />
    </div>
  );
}
