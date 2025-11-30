import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexto/AuthContext";
import "../recursos/estilos/barraNavegacion.css";

export default function BarraNavegacion() {
  const { usuario, logout } = useContext(AuthContext);

  // Si hay usuario, el botón "Jugar ahora" va a crear partida,
  // si no, manda a iniciar sesión.
  const rutaJuego = usuario ? "/crearpartida" : "/iniciosesion";

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Zona izquierda: logo */}
        <div className="navbar-left">
          <button type="button" className="navbar-logo">
            SOLDADITOS
          </button>
        </div>

        {/* Zona central: menú principal + CTA */}
        <div className="navbar-center">
          <Link to="/" className="navbar-link">
            Inicio
          </Link>
          <Link to="/instrucciones" className="navbar-link">
            Instrucciones
          </Link>
          <Link to="/nosotros" className="navbar-link">
            Nosotros
          </Link>

          <Link to={rutaJuego} className="navbar-cta">
            Jugar ahora
          </Link>
        </div>

        {/* Zona derecha: autenticación */}
        <div className="navbar-right">
          {!usuario ? (
            <>
              <Link
                to="/iniciosesion"
                className="navbar-link navbar-link-small"
              >
                Iniciar sesión
              </Link>
              <Link
                to="/registro"
                className="navbar-link navbar-link-small"
              >
                Registrarse
              </Link>
            </>
          ) : (
            <>
              <span className="navbar-username">
                Hola, {usuario.nombre}
              </span>
              <button
                type="button"
                className="navbar-button"
                onClick={logout}
              >
                Cerrar sesión
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
