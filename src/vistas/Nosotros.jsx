import React from "react";

const TEAM = [
  { name: "Tomás Donoso", role: "Backend y diseño del modelo de datos." },
  { name: "Rubén Cordero", role: "Lógica de juego y frontend funcional." },
  { name: "Raúl Ruiz", role: "Interfaz de usuario, vistas, estilos." },
];

export default function Nosotros() {
  return (
    <div className="page about-page">
      <section className="page-section">
        <h1 className="page-title">Nosotros</h1>
        <p className="page-subtitle">
          Somos el equipo de estudiantes detrás de Soldaditos...
        </p>

        <div className="page-grid page-grid--three">
          {TEAM.map((member) => (
            <article key={member.name} className="about-card">
              <div className="about-avatar" />
              <h3>{member.name}</h3>
              <p className="about-role">{member.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2>Sobre el proyecto</h2>
        <p>Soldaditos fue desarrollado como un proyecto para el ramo de Tecnologías y Aplicaciones Web, 
          por estudiantes de la Pontificia Universidad Católica de Chile.</p>
      </section>
    </div>
  );
}
