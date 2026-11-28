import {
  crearProducto,
  listarProductos,
  venderProducto,
  reponerProducto,
  listarBajoStockMinimo,
} from "../services/producto.service.js";

export async function handleCrearProducto(req, res, next) {
  try {
    const producto = await crearProducto(req.body);
    res.status(201).json({ data: producto });
  } catch (err) {
    next(err);
  }
}

export async function handleListarProductos(req, res, next) {
  try {
    const productos = await listarProductos();
    res.status(200).json({ data: productos });
  } catch (err) {
    next(err);
  }
}

export async function handleVenderProducto(req, res, next) {
  try {
    const { cantidad } = req.body ?? {};
    const producto = await venderProducto(req.params.id, cantidad);
    res.status(200).json({ data: producto });
  } catch (err) {
    next(err);
  }
}

export async function handleReponerProducto(req, res, next) {
  try {
    const { cantidad } = req.body ?? {};
    const producto = await reponerProducto(req.params.id, cantidad);
    res.status(200).json({ data: producto });
  } catch (err) {
    next(err);
  }
}

export async function handleListarBajoStock(req, res, next) {
  try {
    const productos = await listarBajoStockMinimo();
    res.status(200).json({ data: productos });
  } catch (err) {
    next(err);
  }
}