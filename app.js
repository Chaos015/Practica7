
// Cargamos las variables de entorno desde el archivo .env.
require('dotenv').config();

// Importamos Express para crear nuestro servidor.
const express = require('express');

// Importamos Mongoose para conectarnos a MongoDB.
const mongoose = require('mongoose');

// Creamos la aplicación de Express.
const app = express();

// Definimos el puerto del servidor.
// Si no existe PORT en .env, utilizamos el puerto 3000.
const PORT = process.env.PORT || 3000;


// CONFIGURACIÓN DE EXPRESS

// Permitimos que el servidor pueda recibir y procesar
// información en formato JSON.
app.use(express.json());


// CONEXIÓN A MONGODB


// Nos conectamos a MongoDB utilizando la dirección
// almacenada en la variable MONGODB_URI del archivo .env.
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB');
    })
    .catch(error => {
        console.error('Error al conectar a MongoDB:', error);
    });


// RUTAS DE LA API


// Importamos y registramos las rutas de productos.
// Todas las rutas de este archivo comenzarán con /productos.
app.use('/productos', require('./routes/productoRoutes'));

// Importamos y registramos las rutas de autenticación.

// INICIAR SERVIDOR


// Iniciamos el servidor y mostramos la dirección
// donde estará disponible nuestra API.
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

// RUTAS DE LA API


// Importamos y registramos las rutas de productos.
// Todas las rutas de este archivo comenzarán con /productos.
app.use('/productos', require('./routes/productoRoutes'));

// Importamos y registramos las rutas de autenticación.
// Todas las rutas de este archivo comenzarán con /auth.
app.use('/auth', require('./routes/authRoutes'));