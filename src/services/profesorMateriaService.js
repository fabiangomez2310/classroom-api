const pmModel = require('../models/profesorMateriaModel');

const getAllProfesorMateria = () => pmModel.getAll();
const getProfesorMateriaById = (id) => pmModel.getById(id);
const createProfesorMateria = (data) => pmModel.create(data);
const updateProfesorMateria = (id, data) => pmModel.update(id, data);
const deleteProfesorMateria = (id) => pmModel.remove(id);

module.exports = {
  getAllProfesorMateria,
  getProfesorMateriaById,
  createProfesorMateria,
  updateProfesorMateria,
  deleteProfesorMateria
};
