import { Router } from "express";
import {
  handleCrearProducto,
  handleListarProductos,
  handleVenderProducto,
  handleReponerProducto,
  handleListarBajoStock,
} from "../controllers/producto.controller.js";

const router = Router();

router.get("/bajo-stock", handleListarBajoStock);
router.post("/", handleCrearProducto);
router.get("/", handleListarProductos);
router.patch("/:id/vender", handleVenderProducto);
router.patch("/:id/reponer", handleReponerProducto);

export default router;