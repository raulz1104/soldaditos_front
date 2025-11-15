import React, { useEffect, useState } from "react";
import { apiGet } from "../servicios/api";
import { useParams, useNavigate } from "react-router-dom";

const USAR_DATOS_DE_EJEMPLO = true; // PONER EN FALSE PARA CONECTAR AL BACKEND


export default function LobbyPartida() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [partida, setPartida] = useState(null);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const cargar = async () => {
      if (USAR_DATOS_DE_EJEMPLO) {
        setPartida({
          id: id || "demo",
          nombre: "Partida de ejemplo",
          estado: "esperando_jugadores",
          jugadores: [
            { id: 1, nombre_usuario: "Jugador 1" },
            { id: 2, nombre_usuario: "Jugador 2" },
          ],
        });

        return;
      }

      
      try {
        const res = await apiGet(`/partidas/${id}`);
        if (res.error) {
          setMensaje(res.error);
        } else {
          setPartida(res);
          setMensaje("");
        }
      } catch (err) {
        setMensaje("No se pudo cargar la partida (error de red).");
      }
    };

    cargar();
  }, [id]);

  if (!partida) {
    return (
      <div className="page">
        <section className="page-section page-section--center">
          <p>Cargando partida...</p>
          {mensaje && <p>{mensaje}</p>}
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      <section className="page-section page-section--center">
        <h1 className="page-title">Lobby de la partida</h1>
        <p className="page-subtitle">
          Espera a que se unan los otros jugadores antes de comenzar.
        </p>

        <div
          style={{
            marginTop: "1rem",
            textAlign: "left",
            maxWidth: "480px",
            marginInline: "auto",
          }}
        >
          <p>
            <strong>ID:</strong> {partida.id}
          </p>
          <p>
            <strong>Nombre:</strong> {partida.nombre}
          </p>
          <p>
            <strong>Estado:</strong> {partida.estado}
          </p>

          <h3 style={{ marginTop: "1.5rem" }}>Jugadores</h3>
          <ul>
            {partida.jugadores?.map((j) => (
              <li key={j.id}>{j.nombre_usuario || j.email}</li>
            ))}
          </ul>
        </div>

        {partida.estado === "en_curso" && (
          <div className="home-hero-actions" style={{ marginTop: "1.5rem" }}>
            <button
              className="home-cta-primary"
              onClick={() => navigate(`/juego/${partida.id}`)}
            >
              Entrar al juego
            </button>
          </div>
        )}

        {mensaje && (
          <p style={{ marginTop: "1rem", fontSize: "0.9rem" }}>{mensaje}</p>
        )}
      </section>
    </div>
  );
}
