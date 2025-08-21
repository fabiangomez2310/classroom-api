const nivelMateriaService = require('../services/nivelMateriaService');

const getAll = async (req, res) => {
  try {
    const nivelesMaterias = await nivelMateriaService.getAllNivelMateria();
    res.json(nivelesMaterias);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener niveles por materia' });
  }
};

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const nivelMateria = await nivelMateriaService.getNivelMateriaById(id);
    if (!nivelMateria) return res.status(404).json({ error: 'Registro no encontrado' });
    res.json(nivelMateria);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener registro' });
  }
};

const create = async (req, res) => {
  try {
    const nuevoRegistro = await nivelMateriaService.createNivelMateria(req.body);
    res.status(201).json(nuevoRegistro);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear registro' });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const registroEditado = await nivelMateriaService.updateNivelMateria(id, req.body);
    res.json(registroEditado);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar registro' });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const registroEliminado = await nivelMateriaService.deleteNivelMateria(id);
    res.json(registroEliminado);
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar registro' });
  }
};

module.exports = { getAll, getById, create, update, remove };
