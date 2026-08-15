const {
    learnerCreate,
    getAllLearners,
    getLearnerById,
    learnerUpdate,
    learnerDelete
} = require("../services/learnerService");

const Response = require("../functions/response");


// ==========================================
// OBTENER TODOS
// ==========================================

const getLearners = async (req, res) => {
    try {
        const learners = await getAllLearners();

        const response = new Response(
            true,
            "Aprendices obtenidos exitosamente",
            learners
        );

        return res.status(200).json(response.json);

    } catch (error) {
        console.error("Error obteniendo aprendices:", error);

        const response = new Response(
            false,
            "Error interno del servidor",
            [{ message: error.message }]
        );

        return res.status(500).json(response.json);
    }
};


// ==========================================
// OBTENER POR ID
// ==========================================

const getAllLearnersById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            const response = new Response(
                false,
                "El ID del aprendiz es obligatorio",
                []
            );

            return res.status(400).json(response.json);
        }

        const learner = await getLearnerById(id);

        if (!learner) {
            const response = new Response(
                false,
                "El aprendiz no existe",
                []
            );

            return res.status(404).json(response.json);
        }

        const response = new Response(
            true,
            "Aprendiz obtenido exitosamente",
            learner
        );

        return res.status(200).json(response.json);

    } catch (error) {
        console.error(error);

        const response = new Response(
            false,
            "Error interno del servidor",
            [{ message: error.message }]
        );

        return res.status(500).json(response.json);
    }
};


// ==========================================
// CREAR
// ==========================================

const createLearner = async (req, res) => {
    try {
        const {
            first_name,
            last_name,
            document_type,
            document_number
        } = req.body;

        let errors = [];

        if (!first_name || first_name.trim() === "") {
            errors.push("El nombre es obligatorio");
        }

        if (!last_name || last_name.trim() === "") {
            errors.push("El apellido es obligatorio");
        }

        if (!document_type) {
            errors.push("El tipo de documento es obligatorio");
        }

        if (!document_number || document_number.trim() === "") {
            errors.push("El número de documento es obligatorio");
        }

        if (errors.length > 0) {
            const response = new Response(
                false,
                "Error al crear el aprendiz",
                errors
            );

            return res.status(400).json(response.json);
        }

        const data = {
            first_name,
            last_name,
            document_type,
            document_number
        };

        const learner = await learnerCreate(data);

        const response = new Response(
            true,
            "Aprendiz creado exitosamente",
            learner
        );

        return res.status(201).json(response.json);

    } catch (error) {
        console.error(error);

        if (error.name === "SequelizeUniqueConstraintError") {
            const response = new Response(
                false,
                "El número de documento ya está registrado",
                []
            );

            return res.status(400).json(response.json);
        }

        const response = new Response(
            false,
            "Error interno del servidor",
            [{ message: error.message }]
        );

        return res.status(500).json(response.json);
    }
};


// ==========================================
// ACTUALIZAR
// ==========================================

const updateLearner = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            first_name,
            last_name,
            document_type,
            document_number
        } = req.body;

        let errors = [];

        if (!id) {
            errors.push("El ID es obligatorio");
        }

        if (!first_name || first_name.trim() === "") {
            errors.push("El nombre es obligatorio");
        }

        if (!last_name || last_name.trim() === "") {
            errors.push("El apellido es obligatorio");
        }

        if (!document_type) {
            errors.push("El tipo de documento es obligatorio");
        }

        if (!document_number || document_number.trim() === "") {
            errors.push("El número de documento es obligatorio");
        }

        if (errors.length > 0) {
            const response = new Response(
                false,
                "Error al actualizar el aprendiz",
                errors
            );

            return res.status(400).json(response.json);
        }

        const data = {
            first_name,
            last_name,
            document_type,
            document_number
        };

        const learner = await learnerUpdate(id, data);

        if (!learner) {
            const response = new Response(
                false,
                "El aprendiz no existe",
                []
            );

            return res.status(404).json(response.json);
        }

        const response = new Response(
            true,
            "Aprendiz actualizado exitosamente",
            learner
        );

        return res.status(200).json(response.json);

    } catch (error) {
        console.error(error);

        if (error.name === "SequelizeUniqueConstraintError") {
            const response = new Response(
                false,
                "El número de documento ya está registrado",
                []
            );

            return res.status(400).json(response.json);
        }

        const response = new Response(
            false,
            "Error interno del servidor",
            [{ message: error.message }]
        );

        return res.status(500).json(response.json);
    }
};


// ==========================================
// ELIMINAR
// ==========================================

const deleteLearner = async (req, res) => {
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

        const learner = await learnerDelete(id);

        if (!learner) {
            const response = new Response(
                false,
                "El aprendiz no existe",
                []
            );

            return res.status(404).json(response.json);
        }

        const response = new Response(
            true,
            "Aprendiz eliminado exitosamente",
            []
        );

        return res.status(200).json(response.json);

    } catch (error) {
        console.error(error);

        const response = new Response(
            false,
            "Error interno del servidor",
            [{ message: error.message }]
        );

        return res.status(500).json(response.json);
    }
};


module.exports = {
    getLearners,
    getAllLearnersById,
    createLearner,
    updateLearner,
    deleteLearner
};