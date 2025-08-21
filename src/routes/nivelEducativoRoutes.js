const express = require('express');
const router = express.Router();
const nivelController = require('../controllers/nivelEducativoController');

router.get('/', nivelController.getAll);
router.get('/:id', nivelController.getById);
router.post('/', nivelController.create);
router.put('/:id', nivelController.update);
router.delete('/:id', nivelController.remove);

module.exports = router;
