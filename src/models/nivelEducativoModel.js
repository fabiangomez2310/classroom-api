const db = require('../config/db');

const getAll = async () => {
  const result = await db.query("SELECT * FROM nivel_educativo ORDER BY nombre");
  return result.rows;
};

const getById = async (id) => {
  const result = await db.query("SELECT * FROM nivel_educativo WHERE id = $1", [id]);
  return result.rows[0];
};

const create = async (nivel) => {
  const { nombre, inicio, fin, horas_diarias, horas_semanales, tiempo_hora, minutos_descanso, numero_descansos, maximo_horas_por_materia } = nivel;
  const result = await db.query(
    `INSERT INTO nivel_educativo 
      (nombre, inicio, fin, horas_diarias, horas_semanales, tiempo_hora, minutos_descanso, numero_descansos, maximo_horas_por_materia) 
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
    [nombre, inicio, fin, horas_diarias, horas_semanales, tiempo_hora, minutos_descanso, numero_descansos, maximo_horas_por_materia]
  );
  return result.rows[0];
};

const update = async (id, nivel) => {
  const { nombre, inicio, fin, horas_diarias, horas_semanales, tiempo_hora, minutos_descanso, numero_descansos, maximo_horas_por_materia } = nivel;
  const result = await db.query(
    `UPDATE nivel_educativo 
     SET nombre=$1, inicio=$2, fin=$3, horas_diarias=$4, horas_semanales=$5, tiempo_hora=$6, minutos_descanso=$7, numero_descansos=$8, maximo_horas_por_materia=$9
     WHERE id=$10 RETURNING *`,
    [nombre, inicio, fin, horas_diarias, horas_semanales, tiempo_hora, minutos_descanso, numero_descansos, maximo_horas_por_materia, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await db.query("DELETE FROM nivel_educativo WHERE id=$1 RETURNING *", [id]);
  return result.rows[0];
};

module.exports = { getAll, getById, create, update, remove };
