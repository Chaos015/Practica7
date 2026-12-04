
const mongoose = require('mongoose');

// Definimos el esquema que establece la estructura
// que tendrán los usuarios dentro de MongoDB.
const usuarioSchema = new mongoose.Schema({

    // Nombre del usuario. Es un campo obligatorio.
    nombre: {
        type: String,
        required: true
    },

    // Correo electrónico del usuario.
    // Es obligatorio y no puede repetirse entre usuarios.
    email: {
        type: String,
        required: true,
        unique: true
    },

    // Contraseña del usuario.
    // Se almacenará en formato encriptado utilizando bcryptjs.
    password: {
        type: String,
        required: true
    }

});

// Creamos el modelo Usuario a partir del esquema.
// Para registrar y buscar usuarios en MongoDB.
const Usuario = mongoose.model('Usuario', usuarioSchema);

// Exportamos el modelo
module.exports = Usuario;
