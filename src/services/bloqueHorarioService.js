const bloqueModel = require('../models/bloqueHorarioModel');

const getAllBloques = () => bloqueModel.getAll();
const getBloqueById = (id) => bloqueModel.getById(id);
const createBloque = (data) => bloqueModel.create(data);
const updateBloque = (id, data) => bloqueModel.update(id, data);
const deleteBloque = (id) => bloqueModel.remove(id);

module.exports = { getAllBloques, getBloqueById, createBloque, updateBloque, deleteBloque };
