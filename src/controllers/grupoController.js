const grupoService = require('../services/grupoService');

const getAll = async (req, res) => {
  try {
    const grupos = await grupoService.getAllGrupos();
    res.json(grupos);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener grupos' });
  }
};

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const grupo = await grupoService.getGrupoById(id);
    if (!grupo) return res.status(404).json({ error: 'Grupo no encontrado' });
    res.json(grupo);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener grupo' });
  }
};

const create = async (req, res) => {
  try {
    const nuevoGrupo = await grupoService.createGrupo(req.body);
    res.status(201).json(nuevoGrupo);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear grupo' });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const grupoEditado = await grupoService.updateGrupo(id, req.body);
    res.json(grupoEditado);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar grupo' });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const grupoEliminado = await grupoService.deleteGrupo(id);
    res.json(grupoEliminado);
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar grupo' });
  }
};

module.exports = { getAll, getById, create, update, remove };
