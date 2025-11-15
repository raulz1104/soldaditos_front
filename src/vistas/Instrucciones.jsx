import React from "react";
export default function Instrucciones() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Instrucciones del Juego</h1>

      <h2>🎯 Objetivo</h2>
      <p>
        Ser el último equipo con al menos un soldado con vida. 
        Cada equipo inicia con 5 soldados, cada uno con 100 puntos de vida.
      </p>

      <h2>🕹️ Turnos</h2>
      <ul>
        <li>El juego es por turnos, cada jugador controla 1 soldado por turno.</li>
        <li>Límite de tiempo por turno: 60 segundos.</li>
        <li>Puedes mover, atacar o usar un objeto.</li>
      </ul>

      <h2>🗺️ El Tablero</h2>
      <ul>
        <li>Muros bloquean movimiento y disparos.</li>
        <li>Arbustos ocultan soldados.</li>
        <li>Objetos aparecen aleatoriamente.</li>
      </ul>

      <h2>🔫 Armas iniciales</h2>
      <ul>
        <li>Pistola: daño 20, alcance 3</li>
        <li>Bazooka: daño 40 + explosión</li>
        <li>Granada: daño 35 en 3x3</li>
        <li>Golpe cuerpo a cuerpo: daño 15</li>
      </ul>

      <h2>🏆 Victoria</h2>
      <p>
        Gana el equipo que elimine a todos los demás. 
        Si todos mueren simultáneamente → empate.
      </p>
    </div>
  );
}
