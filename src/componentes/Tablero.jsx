// src/componentes/Tablero.jsx
import React from "react";
import "../recursos/estilos/tablero.css";

import arbustoImg from "../recursos/arbusto.png";
import muroImg from "../recursos/muro.png";

import soldadoRojoImg from "../recursos/soldadorojo.png";
import soldadoAzulImg from "../recursos/soldadoazul.png";

function getSoldadoImage(tipoTerreno) {
  if (tipoTerreno === "soldado_rojo") return soldadoRojoImg;
  if (tipoTerreno === "soldado_azul") return soldadoAzulImg;
  return null;
}

export default function Tablero({ size, casillas = [], onCellClick }) {
  const grid = Array.from({ length: size * size }, (_, idx) => {
    const x = idx % size;
    const y = Math.floor(idx / size);
    const casilla = casillas.find((c) => c.x === x && c.y === y);
    return { x, y, casilla };
  });

  return (
    <div
      className="tablero"
      style={{
        gridTemplateColumns: `repeat(${size}, 1fr)`,
        gridTemplateRows: `repeat(${size}, 1fr)`,
      }}
    >
      {grid.map(({ x, y, casilla }) => {
        const tipo = casilla?.tipo_terreno || null;
        const soldadoImg = getSoldadoImage(tipo);

        return (
          <button
            key={`${x}-${y}`}
            className="celda"
            onClick={() => onCellClick(x, y)}
            type="button"
          >
            {tipo === "arbusto" && <img src={arbustoImg} alt="Arbusto" />}
            {tipo === "muro" && <img src={muroImg} alt="Muro" />}

            {soldadoImg && <img src={soldadoImg} alt={tipo} />}

            {casilla?.Objeto && (
              <img src={casilla.Objeto.url_imagen} alt="Objeto" />
            )}
          </button>
        );
      })}
    </div>
  );
}
