// utils/db.js
import mysql from 'mysql2/promise';

let pool;

export async function getConnection() {
  if (!pool) {
    pool = mysql.createPool({
      host: 'localhost',
      user: 'root',
      password: 'pass9110',
      database: 'school_db',
      connectionLimit: 10,
    });
  }
  return pool;
}
