import React from "react";
import { useNavigate } from "react-router-dom";

// 👇 nuevo import para estilos específicos de la página de inicio
import "../recursos/estilos/inicio.css";

export default function Inicio() {
  const navigate = useNavigate();

  const requiereLoginYVa = (rutaDestino) => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate(rutaDestino);
    } else {
      navigate("/iniciosesion"); // debe coincidir con tu Rutas.jsx
    }
  };

  return (
    <div className="page home-page">
      {/* ================= HERO ================= */}
      <section className="page-section home-hero">
        <h1 className="page-title">Soldaditos</h1>

        <strong className="home-hero-subtitle">
          ¡Diviértete con tus amigos jugando a los Soldaditos!
        </strong>

        <div className="home-hero-actions">
          <button
            className="btn-militar-neo home-cta-primary"
            onClick={() => requiereLoginYVa("/crearpartida")}
            type="button"
          >
            <span className="button-content">Crear partida</span>
          </button>

          <button
            className="btn-militar-neo home-cta-secondary"
            onClick={() => requiereLoginYVa("/unirse")}
            type="button"
          >
            <span className="button-content">Unirse a partida</span>
          </button>

          <button
            className="btn-militar-neo home-cta-secondary"
            onClick={() => navigate("/instrucciones")}
            type="button"
          >
            <span className="button-content">Ver instrucciones</span>
          </button>
        </div>
      </section>

      {/* ============== ¿DE QUÉ SE TRATA? ============== */}
      <section className="page-section page-section--center">
        <h2>¿De qué se trata Soldaditos?</h2>
        <p>
          Soldaditos es un juego multijugador donde deberás enfrentar tus
          escuadrones de soldados en un tablero tipo ajedrez, moviéndote
          estratégicamente, recolectando armas y eliminando Soldaditos rivales
          hasta ser el último en pie.
        </p>
        <p>
          Deberás eliminar escuadrones de Soldaditos y sobrevivir administrando
          bien tus movimientos, tus municiones y <strong>tu suerte</strong>.
        </p>
      </section>

      {/* ============== CARACTERÍSTICAS PRINCIPALES ============== */}
      <section className="page-section page-section--center">
        <h2>Características principales</h2>
        <div className="page-grid page-grid--three">
          <article className="home-feature-card">
            <h3>Tablero tipo ajedrez</h3>
            <p>
              Cada partida se juega en un tablero cuadrado donde las casillas
              pueden estar vacías, ocupadas por soldados o contener armas u
              objetos clave.
            </p>
          </article>

          <article className="home-feature-card">
            <h3>Movimiento por dados</h3>
            <p>
              En tu turno tiras los dados y decides cómo aprovechar ese número
              de casillas para acercarte, huir o posicionarte mejor.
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

      {/* ============== SOBRE NOSOTROS ============== */}
      <section className="page-section page-section--center">
        <h2>Sobre nosotros</h2>

        <div className="home-hero-actions">
          <button
            className="btn-militar-neo home-cta-secondary"
            onClick={() => navigate("/nosotros")}
            type="button"
          >
            <span className="button-content">
              ¡Conoce al equipo Soldaditos!
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
