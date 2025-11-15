export default function Instructions() {
  return (
    <div className="page instructions-page">
      <section className="page-section">
        <h1 className="page-title">Cómo jugar Soldaditos</h1>
        <p className="page-subtitle">
          Guía rápida para dos jugadores: desde crear la cuenta hasta mover tus
          soldados y atacar en el tablero.
        </p>

        <h2>1. Requisitos</h2>
        <ul>
          <li>Dos jugadores con conexión a Internet.</li>
          <li>Cada uno debe tener su cuenta creada en Soldaditos.</li>
        </ul>

        <h2>2. Crear cuenta e iniciar sesión</h2>
        <p>
          Cada jugador debe registrarse una vez usando el formulario de registro.
          Internamente esto llama al endpoint:
        </p>
        <code>POST /usuarios/registro</code>
        <p>
          Después, para entrar al juego, usan el formulario de login, que llama a:
        </p>
        <code>POST /usuarios/login</code>

        <h2>3. Crear y unirse a una partida</h2>
        <p>
          Uno de los jugadores actúa como host y crea la partida desde la pantalla
          de juego:
        </p>
        <code>POST /partidas</code>
        <p>
          El otro jugador se une indicando el identificador de la partida:
        </p>
        <code>POST /partidas/unirse/:id</code>
        <p>
          Con eso ambos quedan registrados en la misma partida y pueden empezar a jugar.
        </p>

        <h2>4. Preparación del tablero</h2>
        <ul>
          <li>
            El tamaño del tablero (por ejemplo 8x8) se define al crear la partida.
          </li>
          <li>
            Cada jugador tendrá un conjunto de soldados que podrá ir colocando
            en casillas vacías.
          </li>
        </ul>

        <h2>5. Inicio de la partida: tirar dados</h2>
        <p>
          Para decidir quién empieza, se llama al endpoint:
        </p>
        <code>POST /tablero/:id/tirar-dados</code>
        <p>
          El jugador que obtenga mejor resultado será el primero en jugar.
        </p>

        <h2>6. Turnos de los jugadores</h2>
        <p>Cada turno sigue este flujo básico:</p>
        <ol>
          <li>El jugador activo tira los dados (si corresponde).</li>
          <li>
            Puede <strong>colocar un soldado</strong> en una casilla vacía:
            <br />
            <code>POST /tablero/:id/colocar</code>
          </li>
          <li>
            O bien <strong>mover un soldado</strong> ya colocado a una casilla
            adyacente (horizontal, vertical o diagonal):
            <br />
            <code>POST /tablero/:id/mover</code>
          </li>
          <li>
            Al moverse por el tablero, los soldados pueden recolectar armas y
            atacar a los enemigos reduciendo su vida.
          </li>
          <li>
            Cuando termine sus acciones, se cambia el turno al otro jugador:
            <br />
            <code>POST /tablero/:id/cambiar-turno</code>
          </li>
        </ol>

        <h2>7. Fin de la partida</h2>
        <p>
          La partida termina cuando uno de los equipos se queda sin soldados con
          vida. El otro jugador es declarado ganador.
        </p>

        <h2>8. Ver estado de la partida</h2>
        <p>
          En cualquier momento se puede consultar el estado completo de la partida
          (soldados, posiciones, vida, turno actual, etc.) con:
        </p>
        <code>GET /partidas/:id</code>

        <h2>Consejos</h2>
        <ul>
          <li>
            No avances todos tus soldados a la vez: mantén algunos cubriendo zonas.
          </li>
          <li>
            Aprovecha las armas del tablero, pero sin quedar expuesto a varios
            enemigos al mismo tiempo.
          </li>
        </ul>
      </section>
    </div>
  );
}
