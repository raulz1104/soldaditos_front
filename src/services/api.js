export const API_URL = "https://tubackend.onrender.com";

export async function apiFetch(endpoint, opciones = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...opciones.headers,
  };

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...opciones,
    headers,
  });

  return res.json();
}
