const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
    usuario_id: String,
    nombre: String,
    tipo: String,
    telefono: String,
    email: String,
    direccion: {
        ciudad: String
    }
});

module.exports = mongoose.model('Usuario', usuarioSchema, 'usuarios');
