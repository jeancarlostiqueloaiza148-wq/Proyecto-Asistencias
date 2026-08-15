const {
    presenceCreate,
    getAllPresences,
    getPresenceById,
    presenceUpdate,
    presenceDelete,
    getAbsenceCount
} = require("../services/presenceService");

const Response = require("../functions/response");


// ==========================================
// OBTENER TODAS LAS ASISTENCIAS
// ==========================================

const getPresences = async (req, res) => {

    try {

        const presences = await getAllPresences();

        const response = new Response(
            true,
            "Asistencias obtenidas exitosamente",
            presences
        );

        return res.status(200).json(response.json);

    } catch (error) {

        console.error("Error obteniendo asistencias:", error);

        const response = new Response(
            false,
            "Error interno del servidor",
            [
                {
                    message: error.message
                }
            ]
        );

        return res.status(500).json(response.json);
    }
};


// ==========================================
// OBTENER ASISTENCIA POR ID
// ==========================================

const getAllPresencesById = async (req, res) => {

    try {

        const { id } = req.params;

        if (!id) {

            const response = new Response(
                false,
                "El ID es obligatorio",
                []
            );

            return res.status(400).json(response.json);
        }

        const presence = await getPresenceById(id);

        if (!presence) {

            const response = new Response(
                false,
                "La asistencia no existe",
                []
            );

            return res.status(404).json(response.json);
        }

        const response = new Response(
            true,
            "Asistencia obtenida exitosamente",
            presence
        );

        return res.status(200).json(response.json);

    } catch (error) {

        console.error("Error obteniendo asistencia:", error);

        const response = new Response(
            false,
            "Error interno del servidor",
            [
                {
                    message: error.message
                }
            ]
        );

        return res.status(500).json(response.json);
    }
};


// ==========================================
// CREAR ASISTENCIA
// ==========================================

const createPresence = async (req, res) => {

    try {

        const {
            learner_id,
            date,
            attended,
            observation
        } = req.body;

        let errors = [];


        if (!learner_id) {
            errors.push("El aprendiz es obligatorio");
        }


        if (!date) {
            errors.push("La fecha es obligatoria");
        }


        if (attended === undefined || attended === null) {
            errors.push("La asistencia es obligatoria");
        }


        // Si no asistió, debe poder guardar observación
        // pero no la hacemos obligatoria.
        if (attended === false && observation) {
            observation.trim();
        }


        if (errors.length > 0) {

            const response = new Response(
                false,
                "Error al crear la asistencia",
                errors
            );

            return res.status(400).json(response.json);
        }


        const data = {
            learner_id,
            date,
            attended,
            observation:
                attended === false
                    ? observation || null
                    : null
        };


        const presence = await presenceCreate(data);


        const response = new Response(
            true,
            "Asistencia registrada exitosamente",
            presence
        );


        return res.status(201).json(response.json);

    } catch (error) {

        console.error("Error creando asistencia:", error);


        if (
            error.name ===
            "SequelizeUniqueConstraintError"
        ) {

            const response = new Response(
                false,
                "Ya existe una asistencia para este aprendiz en esa fecha",
                []
            );

            return res.status(400).json(response.json);
        }


        const response = new Response(
            false,
            "Error interno del servidor",
            [
                {
                    message: error.message
                }
            ]
        );

        return res.status(500).json(response.json);
    }
};


// ==========================================
// ACTUALIZAR ASISTENCIA
// ==========================================

const updatePresence = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            learner_id,
            date,
            attended,
            observation
        } = req.body;

        let errors = [];


        if (!id) {
            errors.push("El ID es obligatorio");
        }


        if (!learner_id) {
            errors.push("El aprendiz es obligatorio");
        }


        if (!date) {
            errors.push("La fecha es obligatoria");
        }


        if (attended === undefined || attended === null) {
            errors.push("La asistencia es obligatoria");
        }


        if (errors.length > 0) {

            const response = new Response(
                false,
                "Error al actualizar la asistencia",
                errors
            );

            return res.status(400).json(response.json);
        }


        const data = {
            learner_id,
            date,
            attended,
            observation:
                attended === false
                    ? observation || null
                    : null
        };


        const presence = await presenceUpdate(
            id,
            data
        );


        if (!presence) {

            const response = new Response(
                false,
                "La asistencia no existe",
                []
            );

            return res.status(404).json(response.json);
        }


        const response = new Response(
            true,
            "Asistencia actualizada exitosamente",
            presence
        );


        return res.status(200).json(response.json);

    } catch (error) {

        console.error("Error actualizando asistencia:", error);


        if (
            error.name ===
            "SequelizeUniqueConstraintError"
        ) {

            const response = new Response(
                false,
                "Ya existe una asistencia para este aprendiz en esa fecha",
                []
            );

            return res.status(400).json(response.json);
        }


        const response = new Response(
            false,
            "Error interno del servidor",
            [
                {
                    message: error.message
                }
            ]
        );

        return res.status(500).json(response.json);
    }
};


// ==========================================
// ELIMINAR ASISTENCIA
// ==========================================

const deletePresence = async (req, res) => {

    try {

        const { id } = req.params;


        if (!id) {

            const response = new Response(
                false,
                "El ID es obligatorio",
                []
            );

            return res.status(400).json(response.json);
        }


        const presence = await presenceDelete(id);


        if (!presence) {

            const response = new Response(
                false,
                "La asistencia no existe",
                []
            );

            return res.status(404).json(response.json);
        }


        const response = new Response(
            true,
            "Asistencia eliminada exitosamente",
            []
        );


        return res.status(200).json(response.json);

    } catch (error) {

        console.error("Error eliminando asistencia:", error);


        const response = new Response(
            false,
            "Error interno del servidor",
            [
                {
                    message: error.message
                }
            ]
        );


        return res.status(500).json(response.json);
    }
};


// ==========================================
// CONTAR INASISTENCIAS
// ==========================================

const getLearnerAbsenceCount = async (req, res) => {

    try {

        const { learnerId } = req.params;

        if (!learnerId) {

            const response = new Response(
                false,
                "El ID del aprendiz es obligatorio",
                []
            );

            return res.status(400).json(response.json);
        }


        const count = await getAbsenceCount(
            learnerId
        );


        const response = new Response(
            true,
            "Inasistencias obtenidas exitosamente",
            {
                learner_id: learnerId,
                absenceCount: count,
                alert: count >= 3
            }
        );


        return res.status(200).json(response.json);

    } catch (error) {

        console.error(
            "Error contando inasistencias:",
            error
        );


        const response = new Response(
            false,
            "Error interno del servidor",
            [
                {
                    message: error.message
                }
            ]
        );


        return res.status(500).json(response.json);
    }
};


module.exports = {
    getPresences,
    getAllPresencesById,
    createPresence,
    updatePresence,
    deletePresence,
    getLearnerAbsenceCount
};