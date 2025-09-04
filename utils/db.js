import mysql from "mysql2/promise";

let pool;

if (!pool) {
  pool = mysql.createPool({
    host: "db4free.net",
    user: "aman9110",
    password: "aman@9110",
    database: "school__db",
    port: 3306,
  });
}

export async function getConnection() {
  return pool;
}
