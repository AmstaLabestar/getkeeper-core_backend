require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false,              // mettre true si debug
    pool: {
      max: 10,                   // max connexions simultanées
      min: 2,                    // min connexions
      acquire: 30000,            // ms pour obtenir une connexion
      idle: 10000                // ms avant de fermer une connexion idle
    },
    define: {
      timestamps: true,          // ajoute createdAt / updatedAt
      underscored: true,         // snake_case dans la DB
    },
  }
);

module.exports = sequelize;
