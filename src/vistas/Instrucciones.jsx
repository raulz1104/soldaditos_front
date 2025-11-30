import React from "react";
import "../recursos/estilos/instrucciones.css";

export default function Instrucciones() {
  return (
    <main className="instrucciones-page">
      <section className="instrucciones-panel">
        <h1 className="instrucciones-title">Instrucciones del Juego</h1>
        <p className="instrucciones-subtitle">
          Aprende rápidamente cómo se juega <strong>Soldaditos</strong>:
          un combate táctico por turnos donde cada casilla y cada arma
          pueden definir la partida.
        </p>

        <div className="instrucciones-grid">
          {/* Objetivo */}
          <article className="instr-card">
            <div className="instr-card-header">
              <div className="instr-icon">OBJ</div>
              <h2 className="instr-card-title">Objetivo</h2>
            </div>
            <div className="instr-card-body">
              <p>
                Ser el último equipo con al menos un soldado con vida.
                Cada equipo inicia con <strong>5 soldados</strong>,
                cada uno con <strong>100 puntos de vida</strong>.
              </p>
            </div>
          </article>

          {/* Turnos */}
          <article className="instr-card">
            <div className="instr-card-header">
              <div className="instr-icon">⏱</div>
              <h2 className="instr-card-title">Turnos</h2>
            </div>
            <div className="instr-card-body">
              <ul>
                <li>
                  El juego es por turnos: cada jugador controla{" "}
                  <strong>1 soldado</strong> por turno.
                </li>
                <li>
                  Límite de tiempo por turno:{" "}
                  <strong>60 segundos</strong>.
                </li>
                <li>
                  En tu turno puedes <strong>mover</strong>,{" "}
                  <strong>atacar</strong> o <strong>usar un objeto</strong>.
                </li>
              </ul>
            </div>
          </article>

          {/* Tablero */}
          <article className="instr-card">
            <div className="instr-card-header">
              <div className="instr-icon">🎲</div>
              <h2 className="instr-card-title">El Tablero</h2>
            </div>
            <div className="instr-card-body">
              <ul>
                <li>
                  <strong>Muros</strong> bloquean movimiento y disparos.
                </li>
                <li>
                  <strong>Arbustos</strong> permiten ocultar soldados.
                </li>
                <li>
                  <strong>Objetos</strong> aparecen en casillas
                  específicas del mapa.
                </li>
              </ul>
            </div>
          </article>

          {/* Armas iniciales */}
          <article className="instr-card">
            <div className="instr-card-header">
              <div className="instr-icon">⚔️</div>
              <h2 className="instr-card-title">Armas iniciales</h2>
            </div>
            <div className="instr-card-body">
              <ul>
                <li>
                  <strong>Pistola:</strong> daño 20, alcance 3.
                </li>
                <li>
                  <strong>Bazooka:</strong> daño 40 + explosión.
                </li>
                <li>
                  <strong>Granada:</strong> daño 35 en área 3x3.
                </li>
                <li>
                  <strong>Golpe cuerpo a cuerpo:</strong> daño 15.
                </li>
              </ul>
            </div>
          </article>

          {/* Victoria */}
          <article className="instr-card">
            <div className="instr-card-header">
              <div className="instr-icon">🏅</div>
              <h2 className="instr-card-title">Victoria</h2>
            </div>
            <div className="instr-card-body">
              <p>
                Gana el equipo que elimine a todos los demás. Si todos los
                soldados mueren simultáneamente, la partida termina
                en <strong>empate</strong>.
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
