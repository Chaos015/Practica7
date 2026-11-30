require('dotenv').config();

const express = require('express');
//constante para mongoose
const mongoose = require('mongoose');
const app = express();

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(error => console.error('Error al conectar a MongoDB:', error));



const Producto = require('./models/Producto');

app.use(express.json())

const productos = [
    {
        id: 1,
        nombre: 'Teclado inalambrico',
        descripcion: 'Teclado 101 teclas idioma ingles',
        precio: 1500.00
    },
    {
        id: 2,
        nombre: 'Mouse inalambrico',
        descripcion: 'Mouse optico inalambrico.',
        precio: 600.00
    },
    {
        id: 3,
        nombre: 'Monitor 23.5 pulgadas full hd',
        descripcion: 'Monitor Full HD panel IPS',
        precio: 6500.00
    }
]

// ============================================================
// PRÁCTICA 7
// ============================================================


// GET: Obtener todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' });
    }
});

// GET: Obtener un producto por ID
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        res.json(producto);
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' });
    }
});


// POST: Crear un producto
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body;

        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio
        });

        res.status(201).json(nuevoProducto);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al crear el producto' });
    }
});

// PUT: Actualizar un producto
app.put('/productos/:id', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body;

        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        );

        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        res.json(productoActualizado);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar el producto' });
    }
});

// DELETE: Eliminar un producto
app.delete('/productos/:id', async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id);

        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        res.json({
            mensaje: 'Producto eliminado correctamente',
            producto: productoEliminado
        });
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' });
    }
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000')
})
