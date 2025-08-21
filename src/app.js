const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const profesorRoutes = require('./routes/profesorRoutes');
app.use('/api/profesores', profesorRoutes);

const materiaRoutes = require('./routes/materiaRoutes');
app.use('/api/materias', materiaRoutes);

const nivelRoutes = require('./routes/nivelEducativoRoutes');
app.use('/api/niveles', nivelRoutes);

const grupoRoutes = require('./routes/grupoRoutes');
app.use('/api/grupos', grupoRoutes);

const tipoSalonRoutes = require('./routes/tipoSalonRoutes');
app.use('/api/tipos-salon', tipoSalonRoutes);

const salonRoutes = require('./routes/salonRoutes');
app.use('/api/salones', salonRoutes);

const pmRoutes = require('./routes/profesorMateriaRoutes');
app.use('/api/profesor-materia', pmRoutes);

const nivelMateriaRoutes = require('./routes/nivelMateriaRoutes');
app.use('/api/niveles-materias', nivelMateriaRoutes);

const bloqueRoutes = require('./routes/bloqueHorarioRoutes');
app.use('/api/bloques', bloqueRoutes);


app.get('/', (req, res) => {
  res.send('Backend Classroom API funcionando 🚀');
});

module.exports = app;
