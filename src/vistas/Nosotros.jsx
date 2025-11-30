import React from "react";
import "../recursos/estilos/nosotros.css";

const INTEGRANTES = [
  {
    nombre: "Tomás Donoso",
    rol: "Backend y diseño del modelo de datos.",
    foco: "Backend & Data Model",
  },
  {
    nombre: "Rubén Cordero",
    rol: "Lógica de juego y frontend funcional.",
    foco: "Game Logic & Frontend",
  },
  {
    nombre: "Raúl Ruiz",
    rol: "Interfaz de usuario, vistas y estilos.",
    foco: "UI / UX & Layout",
  },
];

export default function Nosotros() {
  return (
    <main className="nosotros-page">
      {/* Panel principal */}
      <section className="nosotros-panel">
        <h1 className="nosotros-title">Nosotros</h1>
        <p className="nosotros-subtitle">
          Somos el equipo de estudiantes detrás de <strong>Soldaditos</strong>,
          un juego táctico por turnos donde cada movimiento cuenta.
        </p>

        <div className="nosotros-equipo-header">
          <h2>Equipo de desarrollo</h2>
          <p>
            Combinamos backend, lógica de juego y diseño de interfaz para
            construir una experiencia de combate sencilla de aprender y
            entretenida de jugar.
          </p>
        </div>

        <div className="nosotros-grid">
          {INTEGRANTES.map((persona) => {
            const iniciales = persona.nombre
              .split(" ")
              .map((p) => p[0])
              .join("")
              .slice(0, 2);

            return (
              <article className="nosotros-card" key={persona.nombre}>
                <div className="nosotros-avatar">
                  <span>{iniciales}</span>
                </div>

                <div className="nosotros-card-body">
                  <h3 className="nosotros-card-name">{persona.nombre}</h3>
                  <p className="nosotros-card-role">{persona.rol}</p>
                  <span className="nosotros-tag">{persona.foco}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Panel sobre el proyecto */}
      <section className="nosotros-panel">
        <h2 className="nosotros-proyecto-title">Sobre el proyecto</h2>
        <p className="nosotros-proyecto-text">
          <strong>Soldaditos</strong> fue desarrollado como proyecto para el
          ramo de Tecnologías y Aplicaciones Web, por estudiantes de la
          Pontificia Universidad Católica de Chile.
        </p>
        <p className="nosotros-proyecto-text">
          Nuestro objetivo fue crear un juego por turnos simple pero estratégico
          que pudiera correrse en un entorno web moderno: frontend en React y
          backend con API REST, manejando usuarios, partidas y tablero de
          manera clara y escalable.
        </p>
        <p className="nosotros-proyecto-text">
          Cada integrante se encargó de diferentes partes del sistema, pero
          todas las decisiones se tomaron de forma colaborativa, buscando una
          experiencia coherente tanto en jugabilidad como en diseño visual.
        </p>
      </section>
    </main>
  );
}
