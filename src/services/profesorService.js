const profesorModel = require('../models/profesorModel');

const getAllProfesores = () => profesorModel.getAll();
const getProfesorById = (id) => profesorModel.getById(id);
const createProfesor = (data) => profesorModel.create(data);
const updateProfesor = (id, data) => profesorModel.update(id, data);
const deleteProfesor = (id) => profesorModel.remove(id);

module.exports = {
  getAllProfesores,
  getProfesorById,
  createProfesor,
  updateProfesor,
  deleteProfesor
};
