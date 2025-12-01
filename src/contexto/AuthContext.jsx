import React, { createContext, useState, useEffect } from "react";
import { login as loginAPI, register as registerAPI } from "../servicios/autenticacion";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("usuario");
    if (storedToken) {
      setToken(storedToken);
    }
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUsuario(parsed);
      } catch (e) {
        console.error("Error parseando usuario desde localStorage", e);
      }
    }
  }, []);

  async function login(email, password) {
    const data = await loginAPI(email, password);

    if (data.token && data.user) {
      setUsuario(data.user);
      setToken(data.token);
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", JSON.stringify(data.user));
    }

    return data;
  }

  async function register(nombre, email, password, role = "user") {
    const data = await registerAPI(nombre, email, password, role);

    if (data.token && data.user) {
      setUsuario(data.user);
      setToken(data.token);
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", JSON.stringify(data.user));
    }

    return data;
  }

  function logout() {
    setUsuario(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
  }

  return (
    <AuthContext.Provider value={{ usuario, token, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}
