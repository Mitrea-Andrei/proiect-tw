export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Eroare server: ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

export function fetchPreparate() {
  return request("/preparate");
}

export function fetchPreparat(id) {
  return request(`/preparate/${id}`);
}

export function createPreparat(preparat) {
  return request("/preparate", {
    method: "POST",
    body: JSON.stringify(preparat),
  });
}

export function updatePreparat(id, changes) {
  return request(`/preparate/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deletePreparat(id) {
  return request(`/preparate/${id}`, {
    method: "DELETE",
  });
}

export function fetchCategorii() {
  return request("/categorii");
}