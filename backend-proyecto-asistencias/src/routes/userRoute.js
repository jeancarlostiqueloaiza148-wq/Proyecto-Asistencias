// src/routes/userRoute.js

const express = require("express");
const router = express.Router();


const {
  getUsers,
  getAllUsersById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// Ruta obtener usuarios
router.get("/UserAll",getUsers);

// Ruta obtener usuario por ID
router.get("/User/:id",getAllUsersById);

// Ruta crear usuario
router.post("/CreateUser",createUser);

// Ruta actualizar usuario
router.put("/UpdateUser/:id",updateUser);

// Ruta eliminar usuario
router.delete("/DeleteUser/:id",deleteUser); 

module.exports = router;