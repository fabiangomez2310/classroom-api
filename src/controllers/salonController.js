const salonService = require('../services/salonService');

const getAll = async (req, res) => {
  try {
    const salones = await salonService.getAllSalones();
    res.json(salones);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener salones' });
  }
};

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const salon = await salonService.getSalonById(id);
    if (!salon) return res.status(404).json({ error: 'Salón no encontrado' });
    res.json(salon);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener salón' });
  }
};

const create = async (req, res) => {
  try {
    const nuevoSalon = await salonService.createSalon(req.body);
    res.status(201).json(nuevoSalon);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear salón' });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const salonEditado = await salonService.updateSalon(id, req.body);
    res.json(salonEditado);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar salón' });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const salonEliminado = await salonService.deleteSalon(id);
    res.json(salonEliminado);
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar salón' });
  }
};

module.exports = { getAll, getById, create, update, remove };
