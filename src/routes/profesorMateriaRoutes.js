const express = require('express');
const router = express.Router();
const pmController = require('../controllers/profesorMateriaController');

router.get('/', pmController.getAll);
router.get('/:id', pmController.getById);
router.post('/', pmController.create);
router.put('/:id', pmController.update);
router.delete('/:id', pmController.remove);

module.exports = router;
