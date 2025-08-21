const grupoModel = require('../models/grupoModel');

const getAllGrupos = () => grupoModel.getAll();
const getGrupoById = (id) => grupoModel.getById(id);
const createGrupo = (data) => grupoModel.create(data);
const updateGrupo = (id, data) => grupoModel.update(id, data);
const deleteGrupo = (id) => grupoModel.remove(id);

module.exports = { getAllGrupos, getGrupoById, createGrupo, updateGrupo, deleteGrupo };
