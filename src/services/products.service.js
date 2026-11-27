import {
    obtenerProductosDB,
    obtenerProductoDB,
    crearProductoDB,
    eliminarProductoDB
} from "../models/products.model.js";

// Obtener todos los productos
export const obtenerTodos = async () => {
    return await obtenerProductosDB();
};

// Obtener producto por ID
export const obtenerPorId = async (id) => {
    return await obtenerProductoDB(id);
};

// Guardar producto
export const guardarProducto = async (producto) => {
    return await crearProductoDB(producto);
};

// Eliminar producto
export const borrarProducto = async (id) => {
    return await eliminarProductoDB(id);
};
