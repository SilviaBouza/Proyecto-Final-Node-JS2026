
import jwt from "jsonwebtoken";

// Validar las credenciales
export const validarUsuario = (usuario, password) => {

    return (
        usuario.email === process.env.ADMIN_USER &&
        password === process.env.ADMIN_PASSWORD
    );
};

// Generar el token
export const generarToken = (usuario) => {

    return jwt.sign(
        { usuario: usuario.email },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );
};
