import { apiFetch } from "./api";

export function login(datos) {
  return apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify(datos),
  });
}

export function registro(datos) {
  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(datos),
  });
}
