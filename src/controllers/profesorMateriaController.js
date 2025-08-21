const pmService = require('../services/profesorMateriaService');

const getAll = async (req, res) => {
  try {
    const data = await pmService.getAllProfesorMateria();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener profesor-materia' });
  }
};

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const record = await pmService.getProfesorMateriaById(id);
    if (!record) return res.status(404).json({ error: 'Registro no encontrado' });
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener registro' });
  }
};

const create = async (req, res) => {
  try {
    const nuevo = await pmService.createProfesorMateria(req.body);
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear registro' });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await pmService.updateProfesorMateria(id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar registro' });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await pmService.deleteProfesorMateria(id);
    res.json(deleted);
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar registro' });
  }
};

module.exports = { getAll, getById, create, update, remove };
