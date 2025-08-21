// src/controllers/profesorController.js
const profesorService = require('../services/profesorService');

// ==================== OBTENER TODOS ====================
const getAll = async (req, res) => {
  try {
    const profesores = await profesorService.getAllProfesores();
    res.json(profesores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener profesores' });
  }
};

// ==================== OBTENER POR ID ====================
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const profesor = await profesorService.getProfesorById(id);
    if (!profesor) return res.status(404).json({ error: 'Profesor no encontrado' });
    res.json(profesor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener profesor' });
  }
};

// ==================== CREAR PROFESOR ====================
const create = async (req, res) => {
  try {
    const { nombre, correo, maximo_horas_asignadas } = req.body;

    // Validación básica
    if (!nombre || !correo || !maximo_horas_asignadas) {
      return res.status(400).json({ error: 'Faltan datos obligatorios' });
    }

    const nuevoProfesor = await profesorService.createProfesor(req.body);
    res.status(201).json(nuevoProfesor);
  } catch (err) {
    console.error(err);
    // Manejo de clave única
    if (err.code === '23505') {
      return res.status(400).json({ error: 'Correo ya existe' });
    }
    res.status(500).json({ error: 'Error al crear profesor' });
  }
};

// ==================== ACTUALIZAR PROFESOR ====================
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, correo, maximo_horas_asignadas } = req.body;

    if (!nombre || !correo || !maximo_horas_asignadas) {
      return res.status(400).json({ error: 'Faltan datos obligatorios' });
    }

    const profesorEditado = await profesorService.updateProfesor(id, req.body);
    if (!profesorEditado) return res.status(404).json({ error: 'Profesor no encontrado' });

    res.json(profesorEditado);
  } catch (err) {
    console.error(err);
    if (err.code === '23505') {
      return res.status(400).json({ error: 'Correo ya existe' });
    }
    res.status(500).json({ error: 'Error al actualizar profesor' });
  }
};

// ==================== ELIMINAR PROFESOR ====================
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const profesorEliminado = await profesorService.deleteProfesor(id);
    if (!profesorEliminado) return res.status(404).json({ error: 'Profesor no encontrado' });
    res.json(profesorEliminado);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar profesor' });
  }
};

module.exports = { getAll, getById, create, update, remove };
