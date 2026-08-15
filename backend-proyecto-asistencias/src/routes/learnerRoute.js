const express = require("express");

const router = express.Router();

const {
    getLearners,
    getAllLearnersById,
    createLearner,
    updateLearner,
    deleteLearner
} = require("../controllers/learnerController");


// Obtener todos
router.get("/LearnerAll", getLearners);

// Obtener por ID
router.get("/LearnerById/:id", getAllLearnersById);

// Crear
router.post("/LearnerCreate", createLearner);

// Actualizar
router.put("/LearnerUpdate/:id", updateLearner);

// Eliminar
router.delete("/LearnerDelete/:id", deleteLearner);

module.exports = router;