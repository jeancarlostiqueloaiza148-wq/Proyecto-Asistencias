const { DataTypes } = require("sequelize");
const db = require("../config/conectionDB.js");

const learner = db.define(
    "learner",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        first_name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        last_name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        document_type: {
            type: DataTypes.ENUM(
                "CC",
                "TI",
                "CE",
                "PASAPORTE"
            ),
            allowNull: false
        },

        document_number: {
            type: DataTypes.STRING(20),
            allowNull: false,
            unique: true
        },

        active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        },

        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },

        updatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    },
    {
       freezeTableName: true,
    }
);

module.exports = learner;