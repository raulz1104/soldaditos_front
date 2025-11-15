import React, { useState } from "react";
import { apiPost } from "../servicios/api";

export default function Registro() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    contraseña: "",
  });

  const [mensaje, setMensaje] = useState("");

  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviar = async (e) => {
    e.preventDefault();

    const respuesta = await apiPost("/auth/register", form);

    if (respuesta.error) {
      setMensaje(respuesta.error);
    } else {
      setMensaje("Usuario registrado correctamente.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Registro</h1>

      <form onSubmit={enviar}>
        <input
          name="nombre"
          placeholder="Nombre"
          onChange={manejarCambio}
        /><br />
        <input
          name="email"
          placeholder="Email"
          onChange={manejarCambio}
        /><br />
        <input
          type="password"
          name="contraseña"
          placeholder="Contraseña"
          onChange={manejarCambio}
        /><br />

        <button type="submit">Registrarse</button>
      </form>

      <p>{mensaje}</p>
    </div>
  );
}
