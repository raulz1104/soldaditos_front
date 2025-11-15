import React, { useState, useContext } from "react";
import { apiPost } from "../servicios/api";
import { AuthContext } from "../contexto/AuthContext";
import { useNavigate } from "react-router-dom";

export default function IniciarSesion() {
  const [form, setForm] = useState({ email: "", contraseña: "" });
  const [mensaje, setMensaje] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviar = async (e) => {
    e.preventDefault();

    const respuesta = await apiPost("/auth/login", form);

    if (respuesta.error) {
      setMensaje(respuesta.error);
    } else {
      login(respuesta.usuario, respuesta.token);
      navigate("/"); 
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Iniciar Sesión</h1>

      <form onSubmit={enviar}>
        <input name="email" placeholder="Email" onChange={manejarCambio} /><br />
        <input type="password" name="contraseña" placeholder="Contraseña" onChange={manejarCambio} /><br />
        <button type="submit">Ingresar</button>
      </form>

      <p>{mensaje}</p>
    </div>
  );
}
