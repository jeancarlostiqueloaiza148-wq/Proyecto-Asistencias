"use client";

import { useState } from "react";

function FormCreateLearner() {

    const [message, setMessage] = useState("");

   const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
        first_name: formData.get("first_name"),
        last_name: formData.get("last_name"),
        document_type: formData.get("document_type"),
        document_number: formData.get("document_number")
    };

    console.log("URL:", "http://localhost:3000/api/learners/LearnerCreate");
    console.log("DATA:", data);

    try {
        const response = await fetch(
            "http://localhost:3000/api/learners/LearnerCreate",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        console.log("STATUS:", response.status);

        const resJson = await response.json();

        console.log("RESPUESTA:", resJson);

        if (!response.ok) {
            setMessage(
                resJson.message || "Error al crear el aprendiz"
            );
            return;
        }

        setMessage("Aprendiz registrado correctamente");
        form.reset();

    } catch (error) {
        console.error("ERROR:", error);
        setMessage("No se pudo conectar con el servidor");
    }
};

    return (

        <div className="p-4 max-w-xl bg-white rounded-lg shadow border border-slate-200">

            <h1 className="text-xl font-semibold mb-4 text-slate-800">
                Registrar Aprendiz
            </h1>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3"
            >

                <div className="flex flex-col">

                    <label className="text-sm font-medium text-slate-700">
                        Nombre
                    </label>

                    <input
                        type="text"
                        name="first_name"
                        placeholder="Ingrese el nombre"
                        className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />

                </div>


                <div className="flex flex-col">

                    <label className="text-sm font-medium text-slate-700">
                        Apellido
                    </label>

                    <input
                        type="text"
                        name="last_name"
                        placeholder="Ingrese el apellido"
                        className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />

                </div>


                <div className="flex flex-col">

                    <label className="text-sm font-medium text-slate-700">
                        Tipo de documento
                    </label>

                    <select
                        name="document_type"
                        className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    >

                        <option value="">
                            Seleccione una opción
                        </option>

                        <option value="CC">
                            Cédula de Ciudadanía
                        </option>

                        <option value="TI">
                            Tarjeta de Identidad
                        </option>

                        <option value="CE">
                            Cédula de Extranjería
                        </option>

                        <option value="PASAPORTE">
                            Pasaporte
                        </option>

                    </select>

                </div>


                <div className="flex flex-col">

                    <label className="text-sm font-medium text-slate-700">
                        Número de documento
                    </label>

                    <input
                        type="text"
                        name="document_number"
                        placeholder="Ingrese el número de documento"
                        className="border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />

                </div>


                <button
                    type="submit"
                    className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
                >
                    Registrar
                </button>

            </form>


            {message && (

                <p className="mt-4 text-sm text-slate-700">
                    {message}
                </p>

            )}

        </div>
    );
}

export default FormCreateLearner;