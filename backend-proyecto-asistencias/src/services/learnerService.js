const learner = require("../models/learnerModel");

// Crear aprendiz
const learnerCreate = async (data) => {
    try {
        const newLearner = await learner.create(data);
        return newLearner;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

// Obtener todos
const getAllLearners = async () => {
    try {
        const learners = await learner.findAll({
            order: [["id", "ASC"]]
        });

        return learners;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

// Obtener por ID
const getLearnerById = async (id) => {
    try {
        const learnerId = await learner.findOne({
            where: { id }
        });

        return learnerId;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

// Actualizar
const learnerUpdate = async (id, data) => {
    try {
        const currentLearner = await learner.findOne({
            where: { id }
        });

        if (!currentLearner) {
            return null;
        }

        await currentLearner.update(data);

        return currentLearner;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

// Eliminar
const learnerDelete = async (id) => {
    try {
        const currentLearner = await learner.findOne({
            where: { id }
        });

        if (!currentLearner) {
            return null;
        }

        await currentLearner.destroy();

        return currentLearner;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

module.exports = {
    learnerCreate,
    getAllLearners,
    getLearnerById,
    learnerUpdate,
    learnerDelete
};