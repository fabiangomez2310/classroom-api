const salonModel = require('../models/salonModel');

const getAllSalones = () => salonModel.getAll();
const getSalonById = (id) => salonModel.getById(id);
const createSalon = (data) => salonModel.create(data);
const updateSalon = (id, data) => salonModel.update(id, data);
const deleteSalon = (id) => salonModel.remove(id);

module.exports = { getAllSalones, getSalonById, createSalon, updateSalon, deleteSalon };
