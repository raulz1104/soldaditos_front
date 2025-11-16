import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexto/AuthContext";

export default function IniciarSesion() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const enviar = async (e) => {
    e.preventDefault();
    setMensaje("");

    const res = await login(email, password);

    if (res?.error) {
      setMensaje(res.error);
      return;
    }

    if (res.token) {
      navigate("/");
    }
  };

  const irRegistro = () => navigate("/registro");

  return (
    <div className="page">
      <section className="page-section page-section--center">
        <h1 className="page-title">Iniciar sesión</h1>
        <p className="page-subtitle">Ingresa tus credenciales para continuar.</p>

        <form className="form" onSubmit={enviar}>
          <label>
            Correo:
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            Contraseña:
            <input
              type="password"
              placeholder="Ingresa tu contraseña."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <button className="home-cta-primary" type="submit">
            Entrar
          </button>
        </form>

        {mensaje && <p style={{ marginTop: "1rem", color: "salmon" }}>{mensaje}</p>}

        <div style={{ marginTop: "1.5rem" }}>
          <p>¿No tienes una cuenta?</p>
          <button className="home-cta-secondary" onClick={irRegistro}>
            Regístrate
          </button>
        </div>
      </section>
    </div>
  );
}
