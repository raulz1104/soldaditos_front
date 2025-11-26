import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiPost } from "../servicios/api";

export default function Registro() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const enviar = async (e) => {
    e.preventDefault();
    setMensaje("");

    const res = await apiPost("/auth/register", {
      nombre,
      email,
      contraseña: password,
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
    }

    navigate("/");
  };

  return (
    <div className="page">
      <section className="page-section page-section--center">
        <h1 className="page-title">Registrarse</h1>
        <p className="page-subtitle">Crea tu cuenta para comenzar a jugar.</p>

        <form className="form" onSubmit={enviar}>
          <label>
            Nombre de usuario:
            <input
              type="text"
              placeholder="Tu nombre o alias"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </label>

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
              placeholder="Elige una contraseña."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <button className="home-cta-primary" type="submit">
            Registrarse
          </button>
        </form>

        {mensaje && (
          <p style={{ marginTop: "1rem", color: "salmon" }}>{mensaje}</p>
        )}
      </section>
    </div>
  );
}
