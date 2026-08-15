const { Sequelize} = require('sequelize');

const db = new Sequelize(
        database = 'proyecto_asistencias',
        username = 'root',
        password = '',   
    {
        dialect: 'mysql',
        host: 'localhost',
        port: 3306
    }
);

module.exports = db;
