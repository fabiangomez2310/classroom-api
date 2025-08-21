const express = require('express');
const router = express.Router();
const bloqueController = require('../controllers/bloqueHorarioController');

router.get('/', bloqueController.getAll);
router.get('/:id', bloqueController.getById);
router.post('/', bloqueController.create);
router.put('/:id', bloqueController.update);
router.delete('/:id', bloqueController.remove);

module.exports = router;
