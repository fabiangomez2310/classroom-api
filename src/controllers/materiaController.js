const materiaService = require('../services/materiaService');

const getAll = async (req, res) => {
  try {
    const materias = await materiaService.getAllMaterias();
    res.json(materias);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener materias' });
  }
};

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const materia = await materiaService.getMateriaById(id);
    if (!materia) return res.status(404).json({ error: 'Materia no encontrada' });
    res.json(materia);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener materia' });
  }
};

const create = async (req, res) => {
  try {
    const nuevaMateria = await materiaService.createMateria(req.body);
    res.status(201).json(nuevaMateria);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear materia' });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const materiaEditada = await materiaService.updateMateria(id, req.body);
    res.json(materiaEditada);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar materia' });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const materiaEliminada = await materiaService.deleteMateria(id);
    res.json(materiaEliminada);
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar materia' });
  }
};

module.exports = { getAll, getById, create, update, remove };
