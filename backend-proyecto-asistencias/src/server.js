// src/server.js

const cors = require("cors");
const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");

require("dotenv").config();

// Conexión DB
const db = require("./config/conectionDB");

// Rutas
const learnerRoute = require("./routes/learnerRoute");
const presenceRoute = require("./routes/presenceRoute");
const userRoute = require("./routes/userRoute");

// Middlewares
const app = express();

const PORT = process.env.PORT || 3000;


// ======================================
// MIDDLEWARES
// ======================================

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));


// ======================================
// RUTA PRINCIPAL
// ======================================

app.get("/", (req, res) => {

    res.json({
        message: "Bienvenido a la API de Asistencias"
    });

});


// ======================================
// RUTAS API
// ======================================

app.use("/api/learners", learnerRoute);
app.use("/api/presences", presenceRoute);
app.use("/api/users", userRoute);


// ======================================
// RUTA NO ENCONTRADA
// ======================================

app.use((req, res, next) => {

    const error = new Error("Not Found");

    error.status = 404;

    next(error);

});


// ======================================
// MANEJO DE ERRORES
// ======================================

app.use((error, req, res, next) => {

    res.status(error.status || 500).json({

        success: false,

        message: error.message || "Error interno del servidor"

    });

});


// ======================================
// INICIALIZAR SERVIDOR
// ======================================

const init = async () => {
    try {
        await db.authenticate();

        console.log(
            "Conexión a la base de datos establecida correctamente."
        );

        app.listen(PORT, () => {
            console.log(
                `Servidor corriendo en el puerto ${PORT}`
            );
        });

    } catch (error) {
        console.error(
            "Error en la aplicación:",
            error.message
        );
    }
};

init();