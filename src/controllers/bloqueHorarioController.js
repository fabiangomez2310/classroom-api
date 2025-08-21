const bloqueService = require('../services/bloqueHorarioService');

const getAll = async (req, res) => {
  try {
    const bloques = await bloqueService.getAllBloques();
    res.json(bloques);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener bloques' });
  }
};

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const bloque = await bloqueService.getBloqueById(id);
    if (!bloque) return res.status(404).json({ error: 'Bloque no encontrado' });
    res.json(bloque);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener bloque' });
  }
};

const create = async (req, res) => {
  try {
    const nuevoBloque = await bloqueService.createBloque(req.body);
    res.status(201).json(nuevoBloque);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear bloque' });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const bloqueEditado = await bloqueService.updateBloque(id, req.body);
    res.json(bloqueEditado);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar bloque' });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const bloqueEliminado = await bloqueService.deleteBloque(id);
    res.json(bloqueEliminado);
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar bloque' });
  }
};

module.exports = { getAll, getById, create, update, remove };
