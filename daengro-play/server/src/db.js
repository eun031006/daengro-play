const mysql = require('mysql2');

const db = mysql.createConnection({
  dababase: "daengroplay",
  user: "root",
  password: "je2775719",
  host: "localhost"
});

module.exports = db;