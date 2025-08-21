const db = require('../config/db');

const getAll = async () => {
  const result = await db.query("SELECT * FROM bloque_horario ORDER BY id");
  return result.rows;
};

const getById = async (id) => {
  const result = await db.query("SELECT * FROM bloque_horario WHERE id=$1", [id]);
  return result.rows[0];
};

const create = async (bloque) => {
  const { dia, inicio, fin, tipo, grupo_id, materia_id, profesor_id, salon_id } = bloque;
  const result = await db.query(
    `INSERT INTO bloque_horario
      (dia, inicio, fin, tipo, grupo_id, materia_id, profesor_id, salon_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
    [dia, inicio, fin, tipo, grupo_id, materia_id, profesor_id, salon_id]
  );
  return result.rows[0];
};

const update = async (id, bloque) => {
  const { dia, inicio, fin, tipo, grupo_id, materia_id, profesor_id, salon_id } = bloque;
  const result = await db.query(
    `UPDATE bloque_horario SET
      dia=$1, inicio=$2, fin=$3, tipo=$4, grupo_id=$5, materia_id=$6, profesor_id=$7, salon_id=$8
     WHERE id=$9 RETURNING *`,
    [dia, inicio, fin, tipo, grupo_id, materia_id, profesor_id, salon_id, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await db.query("DELETE FROM bloque_horario WHERE id=$1 RETURNING *", [id]);
  return result.rows[0];
};

module.exports = { getAll, getById, create, update, remove };
