const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// importamos todas rutas
const usuarioRoutes = require('./routes/usuarioRoutes');
const carreraRoutes = require('./routes/carreraRoutes');
const adminRoutes = require('./routes/administradorRoutes');
const redRoutes = require('./routes/redSocialRoutes');
const historialRoutes = require('./routes/historialRoutes');

// todas las rutas
app.use('/api', usuarioRoutes);
app.use('/api', carreraRoutes);
app.use('/api', adminRoutes);
app.use('/api', redRoutes);
app.use('/api', historialRoutes);


app.get('/', (req, res) => {
    res.send("Servidor funcionando");
});

// Conexion a la base de datos
mongoose.connect('mongodb://localhost:27017/uniboost')
    .then(() => console.log("Conectado a MongoDB"))
    .catch(err => console.log(err));


app.listen(3000, () => {
    console.log("Servidor activo en puerto 3000");
});