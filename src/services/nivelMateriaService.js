const nivelMateriaModel = require('../models/nivelMateriaModel');

const getAllNivelMateria = () => nivelMateriaModel.getAll();
const getNivelMateriaById = (id) => nivelMateriaModel.getById(id);
const createNivelMateria = (data) => nivelMateriaModel.create(data);
const updateNivelMateria = (id, data) => nivelMateriaModel.update(id, data);
const deleteNivelMateria = (id) => nivelMateriaModel.remove(id);

module.exports = {
  getAllNivelMateria,
  getNivelMateriaById,
  createNivelMateria,
  updateNivelMateria,
  deleteNivelMateria
};
