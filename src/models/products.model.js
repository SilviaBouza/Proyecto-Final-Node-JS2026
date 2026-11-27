import {
    collection,
    getDocs,
    getDoc,
    doc,
    addDoc,
    deleteDoc
} from "firebase/firestore";

import db from "../config/firebase.js";

// Colección de productos
const productsCollection = collection(db, "productos");

// Obtener todos los productos
export const obtenerProductosDB = async () => {

    const consulta = await getDocs(productsCollection);

    return consulta.docs.map((documento) => ({
        ...documento.data(),
        id: documento.id
    }));
};

// Obtener producto por ID
export const obtenerProductoDB = async (id) => {

    const referencia = doc(db, "productos", id);

    const documento = await getDoc(referencia);

    if (!documento.exists()) {
        return null;
    }

    return {
        ...documento.data(),
        id: documento.id
    };
};

// Crear producto
export const crearProductoDB = async (producto) => {

    const nuevoDocumento = await addDoc(
        productsCollection,
        producto
    );

    return {
        ...producto,
        id: nuevoDocumento.id
    };
};

// Eliminar producto por ID
export const eliminarProductoDB = async (id) => {

    const referencia = doc(db, "productos", id);

    const documento = await getDoc(referencia);

    if (!documento.exists()) {
        return false;
    }

    await deleteDoc(referencia);

    return true;
};
