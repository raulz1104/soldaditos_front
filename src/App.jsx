import { Outlet } from "react-router-dom";
import BarraNavegacion from "./componentes/BarraNavegacion";

export default function App() {
  return (
    <>
      <BarraNavegacion />
      <Outlet />
    </>
  );
}
