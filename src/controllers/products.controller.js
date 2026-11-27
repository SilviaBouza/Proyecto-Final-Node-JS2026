import {
    obtenerTodos,
    obtenerPorId,
    guardarProducto,
    borrarProducto
} from "../services/products.service.js";

// Obtener todos los productos
export const obtenerProductos = async (req, res) => {
    try {
        const productos = await obtenerTodos();

        res.status(200).json(productos);

    } catch (error) {
        console.error("ERROR FIREBASE:", error);

        res.status(500).json({
            error: "Error al obtener los productos"
        });
    }
};

// Obtener un producto por ID
export const obtenerProducto = async (req, res) => {
    try {
        const producto = await obtenerPorId(req.params.id);

        if (!producto) {
            return res.status(404).json({
                error: "Producto no encontrado"
            });
        }

        res.status(200).json(producto);

    } catch (error) {
        res.status(500).json({
            error: "Error al obtener el producto"
        });
    }
};

// Crear un producto
export const crearProducto = async (req, res) => {
    try {
        const { nombre, precio } = req.body ?? {};

        if (
            typeof nombre !== "string" ||
            !nombre.trim() ||
            typeof precio !== "number" ||
            precio <= 0
        ) {
            return res.status(400).json({
                error: "Nombre y precio válidos son obligatorios"
            });
        }

        const producto = await guardarProducto({
            nombre: nombre.trim(),
            precio
        });

        res.status(201).json({
            mensaje: "Producto creado correctamente",
            producto
        });

    } catch (error) {
        console.error("ERROR AL CREAR:", error);

        res.status(500).json({
            error: "Error al crear el producto"
        });
    }
};

// Eliminar un producto por ID
export const eliminarProducto = async (req, res) => {
    try {
        const { id } = req.params;

        const eliminado = await borrarProducto(id);

        if (!eliminado) {
            return res.status(404).json({
                error: "Producto no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Producto eliminado correctamente"
        });

    } catch (error) {
        console.error("ERROR AL ELIMINAR:", error);

        res.status(500).json({
            error: "Error al eliminar el producto"
        });
    }
};
