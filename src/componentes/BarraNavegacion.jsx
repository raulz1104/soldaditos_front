import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexto/AuthContext";

export default function Navbar() {
  const { usuario, logout } = useContext(AuthContext);

  return (
    <nav style={{ padding: "10px", background: "#eee", position: "relative" }}>
      <Link to="/">Inicio</Link> |{" "}
      <Link to="/instrucciones">Instrucciones</Link> |{" "}
      <Link to="/nosotros">Nosotros</Link> |{" "}

      {!usuario ? (
        <>
          <Link to="/iniciosesion">Iniciar Sesión</Link> |{" "}
          <Link to="/registro">Registrarse</Link>
        </>
      ) : (
        <>
          <span style={{ marginLeft: "10px" }}>
            Hola, {usuario.nombre}
          </span>

          <button
            onClick={logout}
            style={{
              position: "fixed",
              right: "10px",
              top: "10px",
              zIndex: 1000,
              padding: "6px 12px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              background: "white",
              cursor: "pointer"
            }}
          >
            Cerrar Sesión
          </button>
        </>
      )}
    </nav>
  );
}
