import React from "react";

export default function Registro() {
  return (
    <div className="page">
      <section className="page-section">
        <h1 className="page-title">Registro</h1>
        <p className="page-subtitle">Crea tu cuenta para comenzar a jugar.</p>

        <form className="form">
          <label>
            Usuario:
            <input type="text" placeholder="Elige un usuario" />
          </label>

          <label>
            Correo:
            <input type="email" placeholder="Ingresa tu correo" />
          </label>

          <label>
            Contraseña:
            <input type="password" placeholder="Elige una contraseña" />
          </label>

          <button className="home-cta-primary" type="submit">
            Registrarse
          </button>
        </form>
      </section>
    </div>
  );
}
