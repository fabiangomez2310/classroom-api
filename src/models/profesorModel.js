const db = require('../config/db');

const getAll = async () => {
  const result = await db.query("SELECT * FROM profesor ORDER BY nombre");
  return result.rows;
};

const getById = async (id) => {
  const result = await db.query("SELECT * FROM profesor WHERE id = $1", [id]);
  return result.rows[0];
};

const create = async (profesor) => {
  const { nombre, correo, maximo_horas_asignadas } = profesor;
  const result = await db.query(
    "INSERT INTO profesor (nombre, correo, maximo_horas_asignadas) VALUES ($1, $2, $3) RETURNING *",
    [nombre, correo, maximo_horas_asignadas]
  );
  return result.rows[0];
};

const update = async (id, profesor) => {
  const { nombre, correo, maximo_horas_asignadas } = profesor;
  const result = await db.query(
    "UPDATE profesor SET nombre=$1, correo=$2, maximo_horas_asignadas=$3 WHERE id=$4 RETURNING *",
    [nombre, correo, maximo_horas_asignadas, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await db.query("DELETE FROM profesor WHERE id=$1 RETURNING *", [id]);
  return result.rows[0];
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
