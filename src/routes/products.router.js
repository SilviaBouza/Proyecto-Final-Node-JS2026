import { Router } from "express";

import {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    eliminarProducto
} from "../controllers/products.controller.js";

import { verificarToken } from "../middlewares/auth.middleware.js";

const router = Router();

// Consultar todos los productos
router.get("/", obtenerProductos);

// Consultar un producto por ID
router.get("/:id", obtenerProducto);

// Crear un producto (requiere autenticación)
router.post("/create", verificarToken, crearProducto);

// Eliminar un producto (requiere autenticación)
router.delete("/:id", verificarToken, eliminarProducto);

export default router;
