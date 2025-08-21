// src/config/db.js
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // Render requiere SSL
  },
});

pool.connect()
  .then(() => {
    console.log('✅ Conectado a PostgreSQL con éxito');
  })
  .catch((err) => {
    console.error('❌ Error al conectar a PostgreSQL:', err);
  });

module.exports = {
  query: (text, params) => {
    console.log('SQL:', text, params || []);
    return pool.query(text, params);
  }
};
