const express = require('express');
const router = express.Router();
const controller = require('../controllers/carreraController');

router.post('/carreras', controller.crear);
router.get('/carreras', controller.obtener);
router.put('/carreras/:id', controller.actualizar);
router.delete('/carreras/:id', controller.eliminar);

module.exports = router;