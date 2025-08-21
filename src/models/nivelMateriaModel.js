const db = require('../config/db');

const getAll = async () => {
  const result = await db.query("SELECT * FROM nivel_materia ORDER BY id");
  return result.rows;
};

const getById = async (id) => {
  const result = await db.query("SELECT * FROM nivel_materia WHERE id=$1", [id]);
  return result.rows[0];
};

const create = async (nivelMateria) => {
  const { nivel_educativo_id, materia_id } = nivelMateria;
  const result = await db.query(
    "INSERT INTO nivel_materia (nivel_educativo_id, materia_id) VALUES ($1, $2) RETURNING *",
    [nivel_educativo_id, materia_id]
  );
  return result.rows[0];
};

const update = async (id, nivelMateria) => {
  const { nivel_educativo_id, materia_id } = nivelMateria;
  const result = await db.query(
    "UPDATE nivel_materia SET nivel_educativo_id=$1, materia_id=$2 WHERE id=$3 RETURNING *",
    [nivel_educativo_id, materia_id, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await db.query("DELETE FROM nivel_materia WHERE id=$1 RETURNING *", [id]);
  return result.rows[0];
};

module.exports = { getAll, getById, create, update, remove };
