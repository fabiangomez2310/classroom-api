const express = require('express');
const router = express.Router();
const nivelMateriaController = require('../controllers/nivelMateriaController');

router.get('/', nivelMateriaController.getAll);
router.get('/:id', nivelMateriaController.getById);
router.post('/', nivelMateriaController.create);
router.put('/:id', nivelMateriaController.update);
router.delete('/:id', nivelMateriaController.remove);

module.exports = router;
