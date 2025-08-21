const db = require('../config/db');

const getAll = async () => {
  const result = await db.query(
    `SELECT pm.*, p.nombre AS profesor_nombre, m.nombre AS materia_nombre
     FROM profesor_materia pm
     JOIN profesor p ON pm.profesor_id = p.id
     JOIN materia m ON pm.materia_id = m.id
     ORDER BY p.nombre`
  );
  return result.rows;
};

const getById = async (id) => {
  const result = await db.query(
    `SELECT pm.*, p.nombre AS profesor_nombre, m.nombre AS materia_nombre
     FROM profesor_materia pm
     JOIN profesor p ON pm.profesor_id = p.id
     JOIN materia m ON pm.materia_id = m.id
     WHERE pm.id = $1`,
    [id]
  );
  return result.rows[0];
};

const create = async (data) => {
  const { profesor_id, materia_id } = data;
  const result = await db.query(
    `INSERT INTO profesor_materia (profesor_id, materia_id)
     VALUES ($1, $2) RETURNING *`,
    [profesor_id, materia_id]
  );
  return result.rows[0];
};

const update = async (id, data) => {
  const { profesor_id, materia_id } = data;
  const result = await db.query(
    `UPDATE profesor_materia
     SET profesor_id=$1, materia_id=$2
     WHERE id=$3 RETURNING *`,
    [profesor_id, materia_id, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await db.query(
    `DELETE FROM profesor_materia WHERE id=$1 RETURNING *`,
    [id]
  );
  return result.rows[0];
};

module.exports = { getAll, getById, create, update, remove };
