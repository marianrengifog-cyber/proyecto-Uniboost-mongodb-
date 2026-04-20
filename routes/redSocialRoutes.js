const express = require('express');
const router = express.Router();
const c = require('../controllers/redSocialController');

router.post('/redesSociales', c.crear);
router.get('/redesSociales', c.obtener);
router.put('/redesSociales/:id', c.actualizar);
router.delete('/redesSociales/:id', c.eliminar);

module.exports = router;