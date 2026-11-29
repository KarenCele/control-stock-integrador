import mongoose from "mongoose";
import Producto from "../models/producto.model.js";

function crearError(status, code, message) {
  const err = new Error(message);
  err.status = status;
  err.code = code;
  return err;
}

function validarObjectId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw crearError(400, "INVALID_ID", "El ID del producto no es válido");
  }
}

export async function crearProducto(payload) {
  const { nombre, precio, stock, stockMinimo } = payload ?? {};
  return Producto.create({ nombre, precio, stock, stockMinimo });
}

export async function listarProductos() {
  return Producto.find().sort({ createdAt: -1 });
}

export async function venderProducto(id, cantidad) {
  validarObjectId(id);

  if (
    typeof cantidad !== "number" ||
    Number.isNaN(cantidad) ||
    !Number.isInteger(cantidad) ||
    cantidad <= 0
  ) {
    throw crearError(
      400,
      "INVALID_QUANTITY",
      "La cantidad a vender debe ser un entero mayor que 0"
    );
  }

  const producto = await Producto.findById(id);
  if (!producto) {
    throw crearError(404, "PRODUCT_NOT_FOUND", "Producto no encontrado");
  }

  if (cantidad > producto.stock) {
    throw crearError(
      400,
      "INSUFFICIENT_STOCK",
      `Stock insuficiente. Stock disponible: ${producto.stock}`
    );
  }

  producto.stock -= cantidad;
  await producto.save();
  return producto;
}

export async function reponerProducto(id, cantidad) {
  validarObjectId(id);

  if (
    typeof cantidad !== "number" ||
    Number.isNaN(cantidad) ||
    !Number.isInteger(cantidad) ||
    cantidad <= 0
  ) {
    throw crearError(
      400,
      "INVALID_QUANTITY",
      "La cantidad a reponer debe ser un entero mayor que 0"
    );
  }

  const producto = await Producto.findById(id);
  if (!producto) {
    throw crearError(404, "PRODUCT_NOT_FOUND", "Producto no encontrado");
  }

  producto.stock += cantidad;
  await producto.save();
  return producto;
}

export async function listarBajoStockMinimo() {
  const productos = await Producto.find({
    $expr: { $lt: ["$stock", "$stockMinimo"] },
  });

  return productos.sort((a, b) => {
    const ratioA = a.stockMinimo > 0 ? a.stock / a.stockMinimo : 0;
    const ratioB = b.stockMinimo > 0 ? b.stock / b.stockMinimo : 0;
    if (ratioA !== ratioB) {
      return ratioA - ratioB;
    }
    const faltanteA = a.stockMinimo - a.stock;
    const faltanteB = b.stockMinimo - b.stock;
    return faltanteB - faltanteA;
  });
}