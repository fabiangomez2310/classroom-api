const express = require('express');
const router = express.Router();
const profesorController = require('../controllers/profesorController');

router.get('/', profesorController.getAll);
router.get('/:id', profesorController.getById);
router.post('/', profesorController.create);
router.put('/:id', profesorController.update);
router.delete('/:id', profesorController.remove);

module.exports = router;
