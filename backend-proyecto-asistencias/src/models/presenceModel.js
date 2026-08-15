const { DataTypes } = require("sequelize");
const db = require("../config/conectionDB.js");

const presence = db.define(
    "presence",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        learner_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },

        attended: {
            type: DataTypes.BOOLEAN,
            allowNull: false
        },

        observation: {
            type: DataTypes.STRING(255),
            allowNull: true
        }
    },
    {
        freezeTableName: true,
        timestamps: false
    }
);

module.exports = presence;