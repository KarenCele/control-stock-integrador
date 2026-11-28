import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import App from "./App.jsx";
import * as api from "./services/productosApi.js";

vi.mock("./services/productosApi.js");

describe("App Control de Stock", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("muestra los productos y resalta los que están bajo stock mínimo", async () => {
    api.obtenerProductos.mockResolvedValueOnce([
      { _id: "1", nombre: "Creatina", precio: 25000, stock: 1, stockMinimo: 5 },
      { _id: "2", nombre: "Proteína", precio: 45000, stock: 10, stockMinimo: 3 },
    ]);

    render(<App />);

    expect(await screen.findByText(/Creatina/i)).toBeInTheDocument();
    expect(screen.getByText(/Proteína/i)).toBeInTheDocument();
    expect(screen.getByText(/\(Bajo stock\)/i)).toBeInTheDocument();
  });

  it("muestra mensaje de error si el backend rechaza una venta", async () => {
    api.obtenerProductos.mockResolvedValue([
      { _id: "1", nombre: "Barra Proteica", precio: 2500, stock: 2, stockMinimo: 1 },
    ]);

    api.venderProducto.mockRejectedValueOnce(
      new Error("Stock insuficiente. Stock disponible: 2")
    );

    render(<App />);
    await screen.findByText(/Barra Proteica/i);

    const inputCant = screen.getByLabelText(/Cantidad para Barra Proteica/i);
    fireEvent.change(inputCant, { target: { value: "5" } });
    fireEvent.click(screen.getByRole("button", { name: /Vender/i }));

    const alerta = await screen.findByRole("alert");
    expect(alerta).toHaveTextContent(/Stock insuficiente\. Stock disponible: 2/i);
  });
});