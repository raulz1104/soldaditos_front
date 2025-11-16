import React from "react";
import { useNavigate } from "react-router-dom";

export default function Inicio() {
  const navigate = useNavigate();

  const requiereLoginYVa = (rutaDestino) => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate(rutaDestino);
    } else {
      navigate("/iniciosesion"); // ojo: coincide con tu Rutas.jsx
    }
  };

  return (
    <div className="page home-page">
      <section className="page-section home-hero">
        <h1 className="page-title">Soldaditos</h1>

        <strong>¡Diviértete con tus amigos jugando a los Soldaditos!</strong>

        <div className="home-hero-actions">
          <button
            className="home-cta-primary"
            onClick={() => requiereLoginYVa("/crearpartida")}
          >
            Crear partida
          </button>

          <button
            className="home-cta-secondary"
            onClick={() => requiereLoginYVa("/unirse")}
          >
            Unirse a partida
          </button>

          <button
            className="home-cta-secondary"
            onClick={() => navigate("/instrucciones")}
          >
            Ver instrucciones
          </button>
        </div>
      </section>

      <section className="page-section page-section--center">
        <h2>¿De qué se trata Soldaditos?</h2>
        <p>
          Soldaditos es un juego multijugador donde deberás enfrentar tus escuadrones de
          soldados en un tablero tipo ajedrez, moviéndote estratégicamente, recolectando
          armas y eliminando Soldaditos rivales hasta ser el último en pie.
        </p>
        <p>
          Deberás eliminar escuadrones de Soldaditos, y sobrevivir administrando 
          bien tus movimientos, tus municiones y <strong>tu suerte</strong>.
        </p>
      </section>

      <section className="page-section page-section--center">
        <h2>Características principales</h2>
        <div className="page-grid page-grid--three">
          <article className="home-feature-card">
            <h3>Tablero tipo ajedrez</h3>
            <p>
              Cada partida se juega en un tablero cuadrado donde las casillas
              pueden estar vacías, ocupadas por soldados o contener armas u
              objetos.
            </p>
          </article>

          <article className="home-feature-card">
            <h3>Movimiento por dados</h3>
            <p>
              En tu turno tiras los dados y decides cómo aprovechar ese número
              de casillas para acercarte, huir, o posicionarte mejor.
            </p>
          </article>

          <article className="home-feature-card">
            <h3>Batallas por equipos</h3>
            <p>
              Cada jugador controla un equipo de soldados y debe coordinar sus
              posiciones y ataques para ir debilitando al rival hasta dejarlo
              sin Soldaditos.
            </p>
          </article>
        </div>
      </section>

      <section className="page-section page-section--center">
        <h2>Sobre nosotros</h2>

        <div className="home-hero-actions">
          <button
            className="home-cta-secondary"
            onClick={() => navigate("/nosotros")}
          >
            ¡Conoce al equipo Soldaditos!
          </button>
        </div>
      </section>
    </div>
  );
}
