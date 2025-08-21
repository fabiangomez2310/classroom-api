const nivelModel = require('../models/nivelEducativoModel');

const getAllNiveles = () => nivelModel.getAll();
const getNivelById = (id) => nivelModel.getById(id);
const createNivel = (data) => nivelModel.create(data);
const updateNivel = (id, data) => nivelModel.update(id, data);
const deleteNivel = (id) => nivelModel.remove(id);

module.exports = { getAllNiveles, getNivelById, createNivel, updateNivel, deleteNivel };
