const db = require('../config/db');

const getAll = async () => {
  const result = await db.query("SELECT * FROM tipo_salon ORDER BY nombre");
  return result.rows;
};

const getById = async (id) => {
  const result = await db.query("SELECT * FROM tipo_salon WHERE id = $1", [id]);
  return result.rows[0];
};

const create = async (tipo) => {
  const { nombre } = tipo;
  const result = await db.query(
    "INSERT INTO tipo_salon (nombre) VALUES ($1) RETURNING *",
    [nombre]
  );
  return result.rows[0];
};

const update = async (id, tipo) => {
  const { nombre } = tipo;
  const result = await db.query(
    "UPDATE tipo_salon SET nombre=$1 WHERE id=$2 RETURNING *",
    [nombre, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await db.query("DELETE FROM tipo_salon WHERE id=$1 RETURNING *", [id]);
  return result.rows[0];
};

module.exports = { getAll, getById, create, update, remove };
