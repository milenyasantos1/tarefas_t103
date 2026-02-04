// arquivo de conexão com o banco 
const mysql = require( "mysql2" );
require("dotenv").config();

//constante que armazena conexão com o banco
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER, 
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

//exporta a conexão
module.exports = db;