const Carrera = require('../models/carrera');

// CREAR
exports.crear = async (req, res) => {
    try {
        const nueva = new Carrera(req.body);
        await nueva.save();
        res.json(nueva);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// LEER
exports.obtener = async (req, res) => {
    try {
        const datos = await Carrera.find();
        res.json(datos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ACTUALIZAR
exports.actualizar = async (req, res) => {
    try {
        const dato = await Carrera.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(dato);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ELIMINAR
exports.eliminar = async (req, res) => {
    try {
        await Carrera.findByIdAndDelete(req.params.id);
        res.json({ mensaje: "Carrera eliminada" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};