import React, { createContext, useState } from "react";
import { login as loginAPI, register as registerAPI } from "../servicios/autenticacion";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);

  async function login(email, password) {
    const data = await loginAPI(email, password);

    if (data.token) {
      setUsuario(data.user);
      setToken(data.token);
    }

    return data;
  }

  async function register(nombre, email, password, role = "user") {
    return await registerAPI(nombre, email, password, role);
  }

  function logout() {
    setUsuario(null);
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, token, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}
