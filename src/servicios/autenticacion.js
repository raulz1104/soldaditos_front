import { apiPost } from "./api";

export function login(email, password) {
  return apiPost("/auth/login", { email, password });
}

export function register(nombre, email, password, role = "user") {
  return apiPost("/auth/register", { nombre, email, password, role });
}
