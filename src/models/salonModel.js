const db = require('../config/db');

const getAll = async () => {
  const result = await db.query(
    "SELECT s.*, t.nombre as tipo_nombre FROM salon s JOIN tipo_salon t ON s.tipo_id = t.id ORDER BY s.nombre"
  );
  return result.rows;
};

const getById = async (id) => {
  const result = await db.query(
    "SELECT s.*, t.nombre as tipo_nombre FROM salon s JOIN tipo_salon t ON s.tipo_id = t.id WHERE s.id = $1",
    [id]
  );
  return result.rows[0];
};

const create = async (salon) => {
  const { nombre, capacidad, tipo_id } = salon;
  const result = await db.query(
    "INSERT INTO salon (nombre, capacidad, tipo_id) VALUES ($1, $2, $3) RETURNING *",
    [nombre, capacidad, tipo_id]
  );
  return result.rows[0];
};

const update = async (id, salon) => {
  const { nombre, capacidad, tipo_id } = salon;
  const result = await db.query(
    "UPDATE salon SET nombre=$1, capacidad=$2, tipo_id=$3 WHERE id=$4 RETURNING *",
    [nombre, capacidad, tipo_id, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await db.query("DELETE FROM salon WHERE id=$1 RETURNING *", [id]);
  return result.rows[0];
};

module.exports = { getAll, getById, create, update, remove };
