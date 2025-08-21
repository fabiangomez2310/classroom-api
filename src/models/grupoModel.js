const db = require('../config/db');

const getAll = async () => {
  const result = await db.query("SELECT * FROM grupo ORDER BY nombre");
  return result.rows;
};

const getById = async (id) => {
  const result = await db.query("SELECT * FROM grupo WHERE id = $1", [id]);
  return result.rows[0];
};

const create = async (grupo) => {
  const { nombre, nivel_educativo_id } = grupo;
  const result = await db.query(
    "INSERT INTO grupo (nombre, nivel_educativo_id) VALUES ($1, $2) RETURNING *",
    [nombre, nivel_educativo_id]
  );
  return result.rows[0];
};

const update = async (id, grupo) => {
  const { nombre, nivel_educativo_id } = grupo;
  const result = await db.query(
    "UPDATE grupo SET nombre=$1, nivel_educativo_id=$2 WHERE id=$3 RETURNING *",
    [nombre, nivel_educativo_id, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await db.query("DELETE FROM grupo WHERE id=$1 RETURNING *", [id]);
  return result.rows[0];
};

module.exports = { getAll, getById, create, update, remove };
