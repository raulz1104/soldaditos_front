import React from "react";
import "../recursos/estilos/tablero.css";

import arbustoImg from "../recursos/arbusto.png";
import muroImg from "../recursos/muro.png";

export default function Tablero({ size, casillas = [], onCellClick }) {
  const grid = Array.from({ length: size * size }, (_, idx) => {
    const x = idx % size;
    const y = Math.floor(idx / size);
    const casilla = casillas.find(c => c.x === x && c.y === y);
    return { x, y, casilla };
  });

  return (
    <div
      className="tablero"
      style={{
        gridTemplateColumns: `repeat(${size}, 1fr)`,
        gridTemplateRows: `repeat(${size}, 1fr)`
      }}
    >
      {grid.map(({ x, y, casilla }) => (
        <button
          key={`${x}-${y}`}
          className="celda"
          onClick={() => onCellClick(x, y)}
          type="button"
        >
          {/* Terrenos */}
          {casilla?.tipo_terreno === "arbusto" && <img src={arbustoImg} alt="Arbusto" />}
          {casilla?.tipo_terreno === "muro" && <img src={muroImg} alt="Muro" />}

          {/* Objetos */}
          {casilla?.Objeto && <img src={casilla.Objeto.url_imagen} alt="" />}
        </button>
      ))}
    </div>
  );
}
