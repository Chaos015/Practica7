
const jwt = require('jsonwebtoken');

// MIDDLEWARE DE AUTENTICACIÓN

// Esta función verifica si una petición tiene un token JWT válido.
const verificarToken = (req, res, next) => {

    // Obtenemos el encabezado Authorization de la petición.
    const encabezado = req.headers.authorization;

    // Comprobamos que el encabezado exista y tenga el formato Bearer.
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Token de autenticación no proporcionado'
        });
    }

    // Extraemos el token eliminando la palabra Bearer.
    const token = encabezado.split(' ')[1];

    // Verificamos el token utilizando la clave secreta del archivo .env.
    try {
        // Si el token es válido, obtenemos los datos que contiene.
        const datosUsuario = jwt.verify(token, process.env.JWT_SECRET);

        // Guardamos los datos del usuario para utilizarlos posteriormente.
        req.usuario = datosUsuario;

        // Permitimos que la petición continúe hacia el controlador.
        next();

    } catch (error) {
        // Si el token es inválido o ha expirado, rechazamos la petición.
        return res.status(401).json({
            mensaje: 'Token inválido o expirado'
        });
    }
};

// Exportamos el middleware para utilizarlo en las rutas.
module.exports = verificarToken;
