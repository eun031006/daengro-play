const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  database: "daengro-play",
  user: "root",
  password: "je2775719",
  host: "localhost",
  port: 3306
});

module.exports = pool;