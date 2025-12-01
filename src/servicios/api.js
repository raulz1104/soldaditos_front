const API_URL = import.meta.env.VITE_API_URL;

export async function apiPost(url, data = {}) {
  const token = localStorage.getItem("token");

  const res = await fetch(API_URL + url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(data)
  });

  return await res.json();
}

export async function apiGet(url) {
  const token = localStorage.getItem("token");

  const res = await fetch(API_URL + url, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  });

  return await res.json();
}

export { API_URL };
