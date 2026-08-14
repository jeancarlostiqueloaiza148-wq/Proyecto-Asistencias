"use client";

import { useEffect, useState } from "react";

function FormCreatePresence() {

    const [learners, setLearners] = useState<any[]>([]);
    const [attended, setAttended] = useState("");
    const [message, setMessage] = useState("");


    // =========================================
    // OBTENER APRENDICES
    // =========================================

    useEffect(() => {

        const fetchLearners = async () => {

            try {

                const response = await fetch(
                    "http://localhost:3000/api/learners/LearnerAll"
                );

                const resJson =
                    await response.json();

                setLearners(
                    resJson.data || []
                );

            } catch (error) {

                console.error(
                    "Error obteniendo aprendices:",
                    error
                );

                setLearners([]);

            }

        };

        fetchLearners();

    }, []);


    // =========================================
    // REGISTRAR ASISTENCIA
    // =========================================

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {

        e.preventDefault();

        const form = e.currentTarget;

        const formData = new FormData(form);


        const data = {

            learner_id:
                Number(
                    formData.get("learner_id")
                ),

            date:
                formData.get("date"),

            attended:
                attended === "true",

            observation:
                attended === "false"
                    ? formData.get("observation") ||
                      null
                    : null

        };


        try {

            const response = await fetch(
                "http://localhost:3000/api/presences/CreatePresence",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(data)
                }
            );


            const resJson =
                await response.json();


            if (!response.ok) {

                setMessage(
                    resJson.message ||
                    "No se pudo registrar la asistencia."
                );

                return;

            }


            setMessage(
                "Asistencia registrada correctamente."
            );


            form.reset();

            setAttended("");


        } catch (error) {

            console.error(error);

            setMessage(
                "No se pudo conectar con el servidor."
            );

        }

    };


    return (

        <div className="max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

            {/* TITULO */}

            <div className="mb-6">

                <h1 className="text-xl font-semibold text-slate-800">
                    Registrar asistencia
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Registra la asistencia de un aprendiz.
                </p>

            </div>


            {/* FORMULARIO */}

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
            >

                {/* APRENDIZ */}

                <div className="flex flex-col gap-1">

                    <label className="text-sm font-medium text-slate-700">
                        Aprendiz
                    </label>

                    <select
                        name="learner_id"
                        required
                        className="
                            rounded-lg
                            border
                            border-slate-300
                            px-3
                            py-2
                            outline-none
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-100
                        "
                    >

                        <option value="">
                            Seleccione un aprendiz
                        </option>


                        {learners.map(
                            (learner: any) => (

                                <option
                                    key={
                                        learner.id
                                    }
                                    value={
                                        learner.id
                                    }
                                >

                                    {
                                        learner.first_name
                                    }{" "}

                                    {
                                        learner.last_name
                                    }

                                </option>

                            )
                        )}

                    </select>

                </div>


                {/* FECHA */}

                <div className="flex flex-col gap-1">

                    <label className="text-sm font-medium text-slate-700">
                        Fecha
                    </label>

                    <input
                        type="date"
                        name="date"
                        required
                        className="
                            rounded-lg
                            border
                            border-slate-300
                            px-3
                            py-2
                            outline-none
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-100
                        "
                    />

                </div>


                {/* ASISTENCIA */}

                <div className="flex flex-col gap-1">

                    <label className="text-sm font-medium text-slate-700">
                        Asistencia
                    </label>

                    <select
                        name="attended"
                        value={attended}
                        onChange={(e) =>
                            setAttended(
                                e.target.value
                            )
                        }
                        required
                        className="
                            rounded-lg
                            border
                            border-slate-300
                            px-3
                            py-2
                            outline-none
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-100
                        "
                    >

                        <option value="">
                            Seleccione una opción
                        </option>

                        <option value="true">
                            Sí asistió
                        </option>

                        <option value="false">
                            No asistió
                        </option>

                    </select>

                </div>


                {/* OBSERVACION */}

                {attended === "false" && (

                    <div className="flex flex-col gap-1">

                        <label className="text-sm font-medium text-slate-700">
                            Observación / excusa
                        </label>

                        <textarea
                            name="observation"
                            rows={3}
                            placeholder="Ej. Cita médica, calamidad doméstica..."
                            className="
                                resize-none
                                rounded-lg
                                border
                                border-slate-300
                                px-3
                                py-2
                                outline-none
                                focus:border-blue-500
                                focus:ring-2
                                focus:ring-blue-100
                            "
                        />

                    </div>

                )}


                {/* BOTON */}

                <button
                    type="submit"
                    className="
                        rounded-lg
                        bg-blue-600
                        py-2.5
                        font-medium
                        text-white
                        transition
                        hover:bg-blue-700
                    "
                >
                    Registrar asistencia
                </button>

            </form>


            {/* MENSAJE */}

            {message && (

                <div className="mt-4 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-700">
                    {message}
                </div>

            )}

        </div>

    );
}

export default FormCreatePresence;