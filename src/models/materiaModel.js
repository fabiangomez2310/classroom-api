const db = require('../config/db');

const getAll = async () => {
  const result = await db.query("SELECT * FROM materia ORDER BY nombre");
  return result.rows;
};

const getById = async (id) => {
  const result = await db.query("SELECT * FROM materia WHERE id = $1", [id]);
  return result.rows[0];
};

const create = async (materia) => {
  const { nombre, descripcion } = materia;
  const result = await db.query(
    "INSERT INTO materia (nombre, descripcion) VALUES ($1, $2) RETURNING *",
    [nombre, descripcion]
  );
  return result.rows[0];
};

const update = async (id, materia) => {
  const { nombre, descripcion } = materia;
  const result = await db.query(
    "UPDATE materia SET nombre=$1, descripcion=$2 WHERE id=$3 RETURNING *",
    [nombre, descripcion, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await db.query("DELETE FROM materia WHERE id=$1 RETURNING *", [id]);
  return result.rows[0];
};

module.exports = { getAll, getById, create, update, remove };
