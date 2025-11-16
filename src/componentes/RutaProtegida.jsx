import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexto/AuthContext";

export default function ProtectedRoute({ children }) {
  const { usuario } = useContext(AuthContext);

  if (!usuario) {
    return <Navigate to="/iniciosesion" replace />;
  }

  return children;
}
