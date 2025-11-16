import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Tablero from "../componentes/Tablero";

export default function TableroPartida() {
  const { id } = useParams(); // id de la partida
  const [size, setSize] = useState(null);
  const [casillas, setCasillas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let interval;

    const fetchTablero = async () => {
      try {
        const tableroRes = await fetch(`https://soldaditos.onrender.com/tablero/${id}`);
        const tableroData = await tableroRes.json();

        if (!tableroData.tablero) {
          console.error("No se encontró tablero para la partida");
          setLoading(false);
          return;
        }

        setSize(tableroData.tablero.n);
        setCasillas(tableroData.casillas);
        setLoading(false);
      } catch (err) {
        console.error("Error cargando tablero:", err);
        setLoading(false);
      }
    };

 
    fetchTablero();

    interval = setInterval(fetchTablero, 2000);

    return () => clearInterval(interval); 
  }, [id]);

  const handleCellClick = async (x, y) => {
    const nuevoTipo = prompt(
      "Escribe el tipo de terreno:\n- arbusto\n- muro\n- soldado\n\nDeja vacío para quitar"
    );

    if (nuevoTipo === null) return;

    try {
      await fetch(`https://soldaditos.onrender.com/tablero/${id}/modificar-casilla`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          x,
          y,
          tipo_terreno: nuevoTipo === "" ? null : nuevoTipo,
          id_objeto: null,
        }),
      });

    } catch (err) {
      console.error("Error modificando casilla:", err);
      alert("Error modificando casilla");
    }
  };

  if (loading) return <p>Cargando tablero...</p>;
  if (size === null) return <p>No se pudo cargar el tamaño del tablero</p>;

  return (
    <div>
      <h2>Tablero de la Partida {id}</h2>
      <Tablero size={size} casillas={casillas} onCellClick={handleCellClick} />
    </div>
  );
}
