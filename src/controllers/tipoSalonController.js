const tipoSalonService = require('../services/tipoSalonService');

const getAll = async (req, res) => {
  try {
    const tipos = await tipoSalonService.getAllTipos();
    res.json(tipos);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener tipos de salón' });
  }
};

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const tipo = await tipoSalonService.getTipoById(id);
    if (!tipo) return res.status(404).json({ error: 'Tipo de salón no encontrado' });
    res.json(tipo);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener tipo de salón' });
  }
};

const create = async (req, res) => {
  try {
    const nuevoTipo = await tipoSalonService.createTipo(req.body);
    res.status(201).json(nuevoTipo);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear tipo de salón' });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const tipoEditado = await tipoSalonService.updateTipo(id, req.body);
    res.json(tipoEditado);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar tipo de salón' });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const tipoEliminado = await tipoSalonService.deleteTipo(id);
    res.json(tipoEliminado);
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar tipo de salón' });
  }
};

module.exports = { getAll, getById, create, update, remove };
