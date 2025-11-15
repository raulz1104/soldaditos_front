const API_URL = "https://soldaditos.onrender.com"; 

export async function apiPost(ruta, data, token = null) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const respuesta = await fetch(API_URL + ruta, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

  return respuesta.json();
}

export async function apiGet(ruta, token = null) {
  const headers = {};

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const respuesta = await fetch(API_URL + ruta, {
    method: "GET",
    headers,
  });

  return respuesta.json();
}