const {
    getAllUsers,
    getUserById,
    userCreate,
    UserUpdate,
    userDelete,
} = require("../services/userServices");

const Response = require("../functions/response");


// Obtener todos los usuarios
const getUsers = async (req, res) => {

    try {

        const users = await getAllUsers();

        const response = new Response(
            true,
            "Usuarios obtenidos exitosamente",
            users
        );

        res.status(200);
        res.json(response.json);

    } catch (error) {

        console.error("Error obteniendo usuarios:", error);

        const response = new Response(
            false,
            "Error interno del servidor",
            [
                { message: error.message }
            ]
        );

        res.status(500);
        res.json(response.json);
    }
};


// Obtener usuario por ID
const getAllUsersById = async (req, res) => {

    try {

        const { id } = req.params;

        if (!id) {

            const response = new Response(
                false,
                "Error al obtener el usuario",
                ["El ID del usuario es obligatorio"]
            );

            return res.status(400).json(response.json);
        }

        const user = await getUserById(id);

        if (!user) {

            const response = new Response(
                false,
                "El usuario no existe",
                []
            );

            return res.status(404).json(response.json);
        }

        const response = new Response(
            true,
            "Usuario obtenido exitosamente",
            user
        );

        res.status(200);
        res.json(response.json);

    } catch (error) {

        console.error(error);

        const response = new Response(
            false,
            "Error interno del servidor",
            [
                { message: error.message }
            ]
        );

        res.status(500);
        res.json(response.json);
    }
};


// Crear usuario
const createUser = async (req, res) => {

    try {

        const { name, email, role } = req.body;

        let errors = [];


        if (!name || name.trim() === "") {
            errors.push("El nombre es obligatorio");
        }

        if (!email || email.trim() === "") {
            errors.push("El correo es obligatorio");
        }

        if (!role || role.trim() === "") {
            errors.push("El rol es obligatorio");
        }


        if (errors.length > 0) {

            const response = new Response(
                false,
                "Error al crear el usuario",
                errors
            );

            return res.status(400).json(response.json);
        }


        const data = {
            name,
            email,
            role
        };


        const user = await userCreate(data);


        const response = new Response(
            true,
            "Usuario creado exitosamente",
            user
        );

        res.status(201);
        res.json(response.json);

    } catch (error) {

        console.error(error);

        const response = new Response(
            false,
            "Error interno del servidor",
            [
                { message: error.message }
            ]
        );

        res.status(500);
        res.json(response.json);
    }
};


// Actualizar usuario
const updateUser = async (req, res) => {

    try {

        const { id } = req.params;

        const { name, email, role } = req.body;

        let errors = [];


        if (!id) {
            errors.push("El ID es obligatorio");
        }

        if (!name || name.trim() === "") {
            errors.push("El nombre es obligatorio");
        }

        if (!email || email.trim() === "") {
            errors.push("El correo es obligatorio");
        }

        if (!role || role.trim() === "") {
            errors.push("El rol es obligatorio");
        }


        if (errors.length > 0) {

            const response = new Response(
                false,
                "Error al actualizar el usuario",
                errors
            );

            return res.status(400).json(response.json);
        }


        const data = {
            name,
            email,
            role
        };


        const user = await UserUpdate(id, data);


        const response = new Response(
            true,
            "Usuario actualizado exitosamente",
            user
        );

        res.status(200);
        res.json(response.json);

    } catch (error) {

        console.error(error);

        const response = new Response(
            false,
            "Error interno del servidor",
            [
                { message: error.message }
            ]
        );

        res.status(500);
        res.json(response.json);
    }
};


// Eliminar usuario
const deleteUser = async (req, res) => {

    try {

        const { id } = req.params;

        if (!id) {

            const response = new Response(
                false,
                "Error al eliminar el usuario",
                ["El ID es obligatorio"]
            );

            return res.status(400).json(response.json);
        }


        const user = await userDelete(id);


        const response = new Response(
            true,
            "Usuario eliminado exitosamente",
            user
        );

        res.status(200);
        res.json(response.json);

    } catch (error) {

        console.error(error);

        const response = new Response(
            false,
            "Error interno del servidor",
            [
                { message: error.message }
            ]
        );

        res.status(500);
        res.json(response.json);
    }
};


module.exports = {
    getUsers,
    getAllUsersById,
    createUser,
    updateUser,
    deleteUser
};