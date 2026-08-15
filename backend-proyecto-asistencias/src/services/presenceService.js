const presence = require("../models/presenceModel");
const learner = require("../models/learnerModel");


// Crear asistencia
const presenceCreate = async (data) => {
    try {

        const newPresence = await presence.create(data);

        return newPresence;

    } catch (error) {

        console.log(error);
        throw error;

    }
};


// Obtener todas las asistencias
const getAllPresences = async () => {
    try {

        const presences = await presence.findAll({
            order: [["date", "ASC"]]
        });

        const learners = await learner.findAll();

        const result = presences.map((item) => {

            const currentLearner = learners.find(
                (student) => student.id === item.learner_id
            );

            return {
                id: item.id,

                learner_id: item.learner_id,

                first_name: currentLearner
                    ? currentLearner.first_name
                    : "Aprendiz no encontrado",

                last_name: currentLearner
                    ? currentLearner.last_name
                    : "",

                date: item.date,

                attended: item.attended,

                observation: item.observation
            };

        });

        return result;

    } catch (error) {

        console.log(error);
        throw error;

    }
};


// Obtener una asistencia por ID
const getPresenceById = async (id) => {
    try {

        const presenceId = await presence.findOne({
            where: { id }
        });

        return presenceId;

    } catch (error) {

        console.log(error);
        throw error;

    }
};


// Actualizar asistencia
const presenceUpdate = async (id, data) => {
    try {

        const currentPresence = await presence.findOne({
            where: { id }
        });

        if (!currentPresence) {
            return null;
        }

        await currentPresence.update(data);

        return currentPresence;

    } catch (error) {

        console.log(error);
        throw error;

    }
};


// Eliminar asistencia
const presenceDelete = async (id) => {
    try {

        const currentPresence = await presence.findOne({
            where: { id }
        });

        if (!currentPresence) {
            return null;
        }

        await currentPresence.destroy();

        return currentPresence;

    } catch (error) {

        console.log(error);
        throw error;

    }
};


// CONTAR INASISTENCIAS DE UN APRENDIZ
const getAbsenceCount = async (learnerId) => {
    try {

        const count = await presence.count({
            where: {
                learner_id: learnerId,
                attended: false
            }
        });

        return count;

    } catch (error) {

        console.log(error);
        throw error;

    }
};


module.exports = {
    presenceCreate,
    getAllPresences,
    getPresenceById,
    presenceUpdate,
    presenceDelete,
    getAbsenceCount
};