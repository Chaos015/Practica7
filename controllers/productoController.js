
const Producto = require('../models/Producto');


// CONTROLADOR DE PRODUCTOS
// Lógica de las operaciones CRUD.


// GET: Obtener todos los productos
const obtenerProductos = async (req, res) => {
    try {
        // Buscamos todos los productos registrados en MongoDB.
        const productos = await Producto.find();

        // Devolvemos la lista de productos en formato JSON.
        res.json(productos);

    } catch (error) {
        // Si ocurre un error, respondemos con código 500.
        res.status(500).json({
            mensaje: 'Error al obtener los productos'
        });
    }
};


// GET: Obtener un producto por su ID
const obtenerProductoPorId = async (req, res) => {
    try {
        // Buscamos el producto utilizando el ID recibido en la URL.
        const producto = await Producto.findById(req.params.id);

        // Si el producto no existe, devolvemos un error 404.
        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        // Si existe, devolvemos el producto encontrado.
        res.json(producto);

    } catch (error) {
        // Si el ID no tiene un formato válido, respondemos 400.
        res.status(400).json({
            mensaje: 'Id no valido'
        });
    }
};


// POST: Crear un producto
const crearProducto = async (req, res) => {
    try {
        // Extraemos los datos del producto enviados en el cuerpo.
        const { nombre, descripcion, precio } = req.body;

        // Creamos un nuevo producto y lo guardamos en MongoDB.
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio
        });

        // Respondemos con código 201 y el producto creado.
        res.status(201).json(nuevoProducto);

    } catch (error) {
        // Si ocurre un error al guardar, respondemos 400.
        res.status(400).json({
            mensaje: 'Error al crear el producto'
        });
    }
};


// PUT: Actualizar un producto existente
const actualizarProducto = async (req, res) => {
    try {
        // Extraemos los nuevos datos enviados en la petición.
        const { nombre, descripcion, precio } = req.body;

        // Buscamos el producto por ID y actualizamos sus campos.
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        );

        // Si no existe, respondemos con código 404.
        if (!productoActualizado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        // Devolvemos el producto con sus datos actualizados.
        res.json(productoActualizado);

    } catch (error) {
        // Si ocurre un error, respondemos con código 400.
        res.status(400).json({
            mensaje: 'Error al actualizar el producto'
        });
    }
};


// DELETE: Eliminar un producto por su ID
const eliminarProducto = async (req, res) => {
    try {
        // Buscamos el producto por ID y lo eliminamos de MongoDB.
        const productoEliminado = await Producto.findByIdAndDelete(
            req.params.id
        );

        // Si no existe, respondemos con código 404.
        if (!productoEliminado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        // Confirmamos la eliminación y devolvemos el producto eliminado.
        res.json({
            mensaje: 'Producto eliminado correctamente',
            producto: productoEliminado
        });

    } catch (error) {
        // Si el ID no es válido, respondemos con código 400.
        res.status(400).json({
            mensaje: 'Id no valido'
        });
    }
};


// Exportamos todas las funciones para utilizarlas desde las rutas.
module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};
