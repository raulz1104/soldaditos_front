import React from "react";
import { useNavigate } from "react-router-dom";

export default function InicioSesion() {
  const navigate = useNavigate();

  const irRegistro = () => navigate("/registro");

  return (
    <div className="page">
      <section className="page-section page-section--center">
        <h1 className="page-title">Iniciar sesión</h1>
        <p className="page-subtitle">
          Ingresa tus credenciales para continuar.
        </p>

        <form className="form">
          <label>
            Usuario:
            <input type="text" placeholder="Ingresa tu usuario" />
          </label>

          <label>
            Contraseña:
            <input type="password" placeholder="Ingresa tu contraseña" />
          </label>

          <button className="home-cta-primary" type="submit">
            Entrar
          </button>
        </form>

        <div style={{ marginTop: "1rem" }}>
          <p>¿No tienes una cuenta?</p>
          <button className="home-cta-secondary" onClick={irRegistro}>
            Regístrate
          </button>
        </div>
      </section>
    </div>
  );
}
