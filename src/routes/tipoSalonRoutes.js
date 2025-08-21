const express = require('express');
const router = express.Router();
const tipoSalonController = require('../controllers/tipoSalonController');

router.get('/', tipoSalonController.getAll);
router.get('/:id', tipoSalonController.getById);
router.post('/', tipoSalonController.create);
router.put('/:id', tipoSalonController.update);
router.delete('/:id', tipoSalonController.remove);

module.exports = router;
