const Usuario = require('../models/usuario');

// CREAR
exports.crearUsuario = async (req, res) => {
    try {
        const usuario = new Usuario(req.body);
        await usuario.save();
        res.json(usuario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// LEER
exports.obtenerUsuarios = async (req, res) => {
    const usuarios = await Usuario.find();
    res.json(usuarios);
};

// ACTUALIZAR
exports.actualizarUsuario = async (req, res) => {
    const usuario = await Usuario.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(usuario);
};

// ELIMINAR
exports.eliminarUsuario = async (req, res) => {
    await Usuario.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Usuario eliminado" });
};