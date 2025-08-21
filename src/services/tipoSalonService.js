const tipoSalonModel = require('../models/tipoSalonModel');

const getAllTipos = () => tipoSalonModel.getAll();
const getTipoById = (id) => tipoSalonModel.getById(id);
const createTipo = (data) => tipoSalonModel.create(data);
const updateTipo = (id, data) => tipoSalonModel.update(id, data);
const deleteTipo = (id) => tipoSalonModel.remove(id);

module.exports = { getAllTipos, getTipoById, createTipo, updateTipo, deleteTipo };
