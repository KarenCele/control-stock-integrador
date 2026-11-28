const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api/productos";

async function parseResponse(res) {
  const json = await res.json();
  if (!res.ok) {
    const message = json?.error?.message || "Error en la solicitud";
    throw new Error(message);
  }
  return json.data;
}

export async function obtenerProductos(soloBajoStock = false) {
  const url = soloBajoStock ? `${BASE_URL}/bajo-stock` : BASE_URL;
  const res = await fetch(url);
  return parseResponse(res);
}

export async function crearProducto(producto) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
  return parseResponse(res);
}

export async function venderProducto(id, cantidad) {
  const res = await fetch(`${BASE_URL}/${id}/vender`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cantidad }),
  });
  return parseResponse(res);
}

export async function reponerProducto(id, cantidad) {
  const res = await fetch(`${BASE_URL}/${id}/reponer`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cantidad }),
  });
  return parseResponse(res);
}