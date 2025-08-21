const materiaModel = require('../models/materiaModel');

const getAllMaterias = () => materiaModel.getAll();
const getMateriaById = (id) => materiaModel.getById(id);
const createMateria = (data) => materiaModel.create(data);
const updateMateria = (id, data) => materiaModel.update(id, data);
const deleteMateria = (id) => materiaModel.remove(id);

module.exports = {
  getAllMaterias,
  getMateriaById,
  createMateria,
  updateMateria,
  deleteMateria
};
