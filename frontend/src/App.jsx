import { useEffect, useState } from "react";
import {
  obtenerProductos,
  crearProducto,
  venderProducto,
  reponerProducto,
} from "./services/productosApi.js";

const FORM_INICIAL = {
  nombre: "",
  precio: "",
  stock: "",
  stockMinimo: "",
};

export default function App() {
  const [productos, setProductos] = useState([]);
  const [soloBajoStock, setSoloBajoStock] = useState(false);
  const [form, setForm] = useState(FORM_INICIAL);
  const [cantidades, setCantidades] = useState({});
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function cargarProductos(filtroBajoStock = soloBajoStock) {
    setCargando(true);
    setError("");
    try {
      const lista = await obtenerProductos(filtroBajoStock);
      setProductos(lista);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarProductos(soloBajoStock);
  }, [soloBajoStock]);

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await crearProducto({
        nombre: form.nombre.trim(),
        precio: Number(form.precio),
        stock: Number(form.stock),
        stockMinimo: Number(form.stockMinimo),
      });
      setForm(FORM_INICIAL);
      await cargarProductos(soloBajoStock);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleCantidadChange(id, value) {
    setCantidades((prev) => ({ ...prev, [id]: value }));
  }

  async function handleMoverStock(id, tipo) {
    setError("");
    const raw = cantidades[id];
    const cantidad = raw === undefined || raw === "" ? 1 : Number(raw);
    try {
      if (tipo === "vender") {
        await venderProducto(id, cantidad);
      } else {
        await reponerProducto(id, cantidad);
      }
      setCantidades((prev) => ({ ...prev, [id]: "" }));
      await cargarProductos(soloBajoStock);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main style={{ maxWidth: 860, margin: "2rem auto", padding: "0 1rem", fontFamily: "sans-serif" }}>
      <h1>Control de Stock</h1>

      {error && (
        <p role="alert" style={{ color: "#b91c1c", background: "#fee2e2", padding: "0.75rem", borderRadius: 6 }}>
          {error}
        </p>
      )}

      <section style={{ marginBottom: "2rem", padding: "1rem", border: "1px solid #d1d5db", borderRadius: 8 }}>
        <h2>Nuevo producto</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={form.nombre}
            onChange={handleFormChange}
            required
          />
          <input
            type="number"
            name="precio"
            placeholder="Precio"
            min="0"
            step="any"
            value={form.precio}
            onChange={handleFormChange}
            required
          />
          <input
            type="number"
            name="stock"
            placeholder="Stock inicial"
            min="0"
            step="any"
            value={form.stock}
            onChange={handleFormChange}
            required
          />
          <input
            type="number"
            name="stockMinimo"
            placeholder="Stock mínimo"
            min="0"
            step="any"
            value={form.stockMinimo}
            onChange={handleFormChange}
            required
          />
          <button type="submit">Agregar producto</button>
        </form>
      </section>

      <section>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <h2>Productos {soloBajoStock ? "(Bajo stock mínimo)" : ""}</h2>
          <button type="button" onClick={() => setSoloBajoStock((prev) => !prev)}>
            {soloBajoStock ? "Ver todos" : "Solo bajo stock mínimo"}
          </button>
        </div>

        {cargando ? (
          <p>Cargando productos...</p>
        ) : productos.length === 0 ? (
          <p>No hay productos para mostrar.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", borderBottom: "1px solid #ccc", padding: 8 }}>Producto</th>
                <th style={{ textAlign: "right", borderBottom: "1px solid #ccc", padding: 8 }}>Precio</th>
                <th style={{ textAlign: "right", borderBottom: "1px solid #ccc", padding: 8 }}>Stock</th>
                <th style={{ textAlign: "right", borderBottom: "1px solid #ccc", padding: 8 }}>Mínimo</th>
                <th style={{ textAlign: "left", borderBottom: "1px solid #ccc", padding: 8 }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((prod) => {
                const bajoMinimo = prod.stock < prod.stockMinimo;
                return (
                  <tr
                    key={prod._id}
                    style={{ backgroundColor: bajoMinimo ? "#fef2f2" : "transparent" }}
                  >
                    <td style={{ padding: 8, borderBottom: "1px solid #eee" }}>
                      {prod.nombre} {bajoMinimo && <strong>(Bajo stock)</strong>}
                    </td>
                    <td style={{ textAlign: "right", padding: 8, borderBottom: "1px solid #eee" }}>
                      ${prod.precio}
                    </td>
                    <td style={{ textAlign: "right", padding: 8, borderBottom: "1px solid #eee" }}>
                      {prod.stock}
                    </td>
                    <td style={{ textAlign: "right", padding: 8, borderBottom: "1px solid #eee" }}>
                      {prod.stockMinimo}
                    </td>
                    <td style={{ padding: 8, borderBottom: "1px solid #eee", display: "flex", gap: "0.4rem" }}>
                      <input
                        type="number"
                        aria-label={`Cantidad para ${prod.nombre}`}
                        placeholder="Cant."
                        min="1"
                        value={cantidades[prod._id] ?? ""}
                        onChange={(e) => handleCantidadChange(prod._id, e.target.value)}
                        style={{ width: 70 }}
                      />
                      <button type="button" onClick={() => handleMoverStock(prod._id, "vender")}>
                        Vender
                      </button>
                      <button type="button" onClick={() => handleMoverStock(prod._id, "reponer")}>
                        Reponer
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}