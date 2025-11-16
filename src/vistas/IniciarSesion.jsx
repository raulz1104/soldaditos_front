import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiPost } from "../servicios/api";

export default function IniciarSesion() {
  const [email, setEmail] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const enviar = async (e) => {
    e.preventDefault();
    setMensaje("");

    const res = await apiPost("/usuarios/login", {
      email,
      contraseña: contrasena,
    });

    if (res?.error) {
      setMensaje(res.error);
      return;
    }

    if (res.token) {
      localStorage.setItem("token", res.token);
    }

    if (res.usuario?.nombre) {
      localStorage.setItem("username", res.usuario.nombre);
    } else if (res.nombre) {
      localStorage.setItem("username", res.nombre);
    } else if (res.usuario?.email) {
      localStorage.setItem("username", res.usuario.email);
    }

    navigate("/");
  };

  const irRegistro = () => navigate("/registro");

  return (
    <div className="page">
      <section className="page-section page-section--center">
        <h1 className="page-title">Iniciar sesión</h1>
        <p className="page-subtitle">
          Ingresa tus credenciales para continuar.
        </p>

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
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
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
