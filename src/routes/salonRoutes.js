const express = require('express');
const router = express.Router();
const salonController = require('../controllers/salonController');

router.get('/', salonController.getAll);
router.get('/:id', salonController.getById);
router.post('/', salonController.create);
router.put('/:id', salonController.update);
router.delete('/:id', salonController.remove);

module.exports = router;
