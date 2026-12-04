
const express = require('express');

// Crear un enrutador para organizar las rutas de productos.
const router = express.Router();

// Importar las funciones del controlador de productos.
const {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController');

// Importar el middleware que verifica los tokens JWT.
const verificarToken = require('../middlewares/auth');


// RUTAS DE PRODUCTOS


// GET: Obtener todos los productos.
// Esta ruta es pública y no necesita autenticación.
router.get('/', obtenerProductos);

// GET: Obtener un producto por su ID.
// Esta ruta también es pública.
router.get('/:id', obtenerProductoPorId);

// POST: Crear un producto.
// Requiere que el usuario tenga un token JWT válido.
router.post('/', verificarToken, crearProducto);

// PUT: Actualizar un producto.
// Requiere que el usuario tenga un token JWT válido.
router.put('/:id', verificarToken, actualizarProducto);

// DELETE: Eliminar un producto.
// Requiere que el usuario tenga un token JWT válido.
router.delete('/:id', verificarToken, eliminarProducto);


// Exportamos las rutas para utilizarlas en app.js.
module.exports = router;
