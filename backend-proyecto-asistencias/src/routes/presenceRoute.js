const express = require("express");

const router = express.Router();

const {
    getPresences,
    getAllPresencesById,
    createPresence,
    updatePresence,
    deletePresence,
    getLearnerAbsenceCount
} = require("../controllers/presenceController");


// Obtener todas
router.get(
    "/PresenceAll",
    getPresences
);


// Obtener por ID
router.get(
    "/PresenceById/:id",
    getAllPresencesById
);


// Crear
router.post(
    "/CreatePresence",
    createPresence
);


// Actualizar
router.put(
    "/UpdatePresence/:id",
    updatePresence
);


// Eliminar
router.delete(
    "/DeletePresence/:id",
    deletePresence
);


// Contar inasistencias de un aprendiz
router.get(
    "/AbsenceCount/:learnerId",
    getLearnerAbsenceCount
);


module.exports = router;