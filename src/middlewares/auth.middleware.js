import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {

    // Obtener el encabezado Authorization
    const authHeader = req.headers.authorization;

    // Comprobar si existe el token
    if (!authHeader) {
        return res.status(401).json({
            mensaje: "No se proporcionó un token"
        });
    }

    // Separar Bearer del token
    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            mensaje: "Formato de token incorrecto"
        });
    }

    try {

        // Verificar el token
        const datosUsuario = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Guardar los datos del usuario
        req.usuario = datosUsuario;

        // Continuar con la solicitud
        next();

    } catch (error) {

        return res.status(403).json({
            mensaje: "Token inválido o vencido"
        });

    }
};