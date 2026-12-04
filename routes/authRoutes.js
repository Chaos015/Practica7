
const express = require('express');

// Crear un enrutador para organizar las rutas de autenticación.
const router = express.Router();

// Importar las funciones del controlador de autenticación.
const {
    registrarUsuario,
    iniciarSesion
} = require('../controllers/authController');



// RUTAS DE AUTENTICACIÓN


// POST: Registrar un nuevo usuario.
// Esta ruta es pública y no necesita token.
router.post('/registro', registrarUsuario);

// POST: Iniciar sesión y obtener un token JWT.
// Esta ruta también es pública.
router.post('/login', iniciarSesion);


// Exportamos las rutas para utilizarlas en app.js.
module.exports = router;
