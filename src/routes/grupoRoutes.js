const express = require('express');
const router = express.Router();
const grupoController = require('../controllers/grupoController');

router.get('/', grupoController.getAll);
router.get('/:id', grupoController.getById);
router.post('/', grupoController.create);
router.put('/:id', grupoController.update);
router.delete('/:id', grupoController.remove);

module.exports = router;

