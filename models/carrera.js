const mongoose = require('mongoose');

const carreraSchema = new mongoose.Schema({
    nombre: String,
    facultad: String
});

module.exports = mongoose.model('Carrera', carreraSchema);