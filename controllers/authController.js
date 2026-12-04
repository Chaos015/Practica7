
const Usuario = require('../models/Usuario');

// Importamos bcryptjs para encriptar y comparar contraseñas.
const bcrypt = require('bcryptjs');

// Importamos jsonwebtoken para generar tokens de autenticación.
const jwt = require('jsonwebtoken');



// REGISTRO DE USUARIOS
// POST: Registrar un nuevo usuario.
const registrarUsuario = async (req, res) => {
    try {
        // Extraemos los datos enviados en el cuerpo de la petición.
        const { nombre, email, password } = req.body;

        // Comprobamos que los tres campos estén presentes.
        if (!nombre || !email || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        // Comprobamos si ya existe un usuario con ese correo.
        const usuarioExistente = await Usuario.findOne({ email });

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'El correo electrónico ya está registrado'
            });
        }

        // Encriptamos la contraseña antes de guardarla.
        // El número 10 representa el costo del proceso de encriptación.
        const passwordEncriptada = await bcrypt.hash(password, 10);

        // Creamos el usuario utilizando la contraseña encriptada.
        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            password: passwordEncriptada
        });

        // Respondemos con código 201.
        // Nunca enviamos la contraseña en la respuesta.
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email
            }
        });

    } catch (error) {
        // Si ocurre un error durante el registro, respondemos 500.
        console.error('Error al registrar usuario:', error);

        res.status(500).json({
            mensaje: 'Error al registrar el usuario'
        });
    }
};


// INICIO DE SESIÓN


// POST: Iniciar sesión y generar un token JWT.
const iniciarSesion = async (req, res) => {
    try {
        // Extraemos el correo y la contraseña enviados.
        const { email, password } = req.body;

        // Comprobamos que ambos campos estén presentes.
        if (!email || !password) {
            return res.status(400).json({
                mensaje: 'Email y contraseña son obligatorios'
            });
        }

        // Buscamos al usuario mediante su correo electrónico.
        const usuario = await Usuario.findOne({ email });

        // Si el usuario no existe, respondemos con credenciales inválidas.
        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            });
        }

        // Comparamos la contraseña recibida con la contraseña encriptada.
        const passwordCorrecta = await bcrypt.compare(
            password,
            usuario.password
        );

        // Si la contraseña no coincide, respondemos con el mismo mensaje.
        if (!passwordCorrecta) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            });
        }

        // Generamos un token JWT que contiene el ID del usuario.
        // El token utiliza la clave secreta del archivo .env
        // y tendrá una duración de una hora.
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        // Respondemos con el token y los datos del usuario.
        // La contraseña nunca se incluye en la respuesta.
        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        });

    } catch (error) {
        // Si ocurre un error durante el inicio de sesión, respondemos 500.
        console.error('Error al iniciar sesión:', error);

        res.status(500).json({
            mensaje: 'Error al iniciar sesión'
        });
    }
};


// EXPORTAR FUNCIONES
// Exportamos ambas funciones para utilizarlas desde authRoutes.js.
module.exports = {
    registrarUsuario,
    iniciarSesion
};
