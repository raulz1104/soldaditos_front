const TEAM = [
  {
    name: "Tomás Donoso",
    role: "Backend y diseño del modelo de datos",
    desc: "Trabajó en la estructura de la base de datos, endpoints principales de Express y despliegue en Render.",
  },
  {
    name: "Rubén Cordero",
    role: "Lógica de juego y frontend funcional",
    desc: "Implementó la API de partidas/tablero y la integración del frontend con la API (rutas, contexto, protecciones).",
  },
  {
    name: "Raúl Ruiz",
    role: "Interfaz de usuario, estilos y documentación",
    desc: "Diseñó la experiencia visual de Soldaditos, las vistas estáticas y la documentación orientada a usuario.",
  },
];

export default function AboutUs() {
  return (
    <div className="page about-page">
      <section className="page-section">
        <h1 className="page-title">Nosotros</h1>
        <p className="page-subtitle">
          Somos el equipo de estudiantes detrás de Soldaditos, un proyecto desarrollado
        para el curso IIC2513. Este proyecto integra un backend propio, 
        autenticación, tablero interactivo y una API para controlar el juego.
        </p>

        <div className="page-grid page-grid--three">
          {TEAM.map((member) => (
            <article key={member.name} className="about-card">
              <div className="about-avatar" />
              <h3>{member.name}</h3>
              <p className="about-role">{member.role}</p>
              <p>{member.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2>Sobre el proyecto</h2>
        <p>
          Soldaditos fue desarrollado como una aplicación full-stack donde el backend
          expone una API REST en Node.js/Express con PostgreSQL y Sequelize, y el
          frontend está construido en React.
        </p>
        <p>
          El objetivo fue diseñar un juego por turnos que aproveche un tablero tipo
          ajedrez, con soldados, armas y un flujo de turnos claro, conectando todo a
          través de endpoints bien definidos.
        </p>
      </section>
    </div>
  );
}
