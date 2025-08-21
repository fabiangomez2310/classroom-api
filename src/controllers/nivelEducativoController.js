const nivelService = require('../services/nivelEducativoService');

const getAll = async (req, res) => {
  try {
    const niveles = await nivelService.getAllNiveles();
    res.json(niveles);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener niveles educativos' });
  }
};

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const nivel = await nivelService.getNivelById(id);
    if (!nivel) return res.status(404).json({ error: 'Nivel educativo no encontrado' });
    res.json(nivel);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener nivel educativo' });
  }
};

const create = async (req, res) => {
  try {
    const nuevoNivel = await nivelService.createNivel(req.body);
    res.status(201).json(nuevoNivel);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear nivel educativo' });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const nivelEditado = await nivelService.updateNivel(id, req.body);
    res.json(nivelEditado);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar nivel educativo' });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const nivelEliminado = await nivelService.deleteNivel(id);
    res.json(nivelEliminado);
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar nivel educativo' });
  }
};

module.exports = { getAll, getById, create, update, remove };
