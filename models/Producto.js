
const mongoose = require('mongoose');

// Definimos el esquema que establece la estructura
// que tendrán los documentos de productos en MongoDB.
const productoSchema = new mongoose.Schema({

    // Nombre del producto. Es un campo obligatorio.
    nombre: {
        type: String,
        required: true
    },

    // Descripción del producto. Es un campo obligatorio.
    descripcion: {
        type: String,
        required: true
    },

    // Precio del producto. Debe ser un número y es obligatorio.
    precio: {
        type: Number,
        required: true
    }

});

// Creamos el modelo Producto a partir del esquema.
// Este modelo permitirá consultar, crear, actualizar y eliminar productos.
const Producto = mongoose.model('Producto', productoSchema);

// Exportamos el modelo para poder utilizarlo
// desde los controladores y otros archivos del proyecto.
module.exports = Producto;