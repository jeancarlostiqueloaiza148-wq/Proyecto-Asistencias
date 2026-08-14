"use client";

import { useEffect, useState } from "react";

export default function TablaLearner() {

    const [learners, setLearners] = useState<any[]>([]);

    const [editId, setEditId] = useState<number | null>(null);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [documentType, setDocumentType] = useState("");
    const [documentNumber, setDocumentNumber] = useState("");

    const [message, setMessage] = useState("");


    // ==========================================
    // OBTENER APRENDICES
    // ==========================================

    useEffect(() => {

        const obtenerLearners = async () => {

            try {

                const response = await fetch(
                    "http://localhost:3000/api/learners/LearnerAll"
                );

                const resJson = await response.json();

                setLearners(
                    resJson.data || []
                );

            } catch (error) {

                console.error(error);

                setLearners([]);

            }

        };

        obtenerLearners();

    }, []);


    // ==========================================
    // ELIMINAR APRENDIZ
    // ==========================================

    const eliminarLearner = async (id: number) => {

        const confirmar = window.confirm(
            "¿Desea eliminar este aprendiz?"
        );

        if (!confirmar) {
            return;
        }

        try {

            const response = await fetch(
                `http://localhost:3000/api/learners/LearnerDelete/${id}`,
                {
                    method: "DELETE"
                }
            );

            const resJson = await response.json();

            if (!response.ok) {

                setMessage(
                    resJson.message ||
                    "No se pudo eliminar el aprendiz"
                );

                return;
            }

            setLearners(
                learners.filter(
                    (learner) =>
                        learner.id !== id
                )
            );

            setMessage(
                "Aprendiz eliminado correctamente"
            );

        } catch (error) {

            console.error(error);

            setMessage(
                "No se pudo conectar con el servidor"
            );

        }

    };


    // ==========================================
    // ABRIR FORMULARIO DE EDITAR
    // ==========================================

    const editarLearner = (learner: any) => {

        setEditId(learner.id);

        setFirstName(
            learner.first_name
        );

        setLastName(
            learner.last_name
        );

        setDocumentType(
            learner.document_type
        );

        setDocumentNumber(
            learner.document_number
        );

        setMessage("");

    };


    // ==========================================
    // CERRAR FORMULARIO
    // ==========================================

    const cancelarEdicion = () => {

        setEditId(null);

        setFirstName("");
        setLastName("");
        setDocumentType("");
        setDocumentNumber("");

    };


    // ==========================================
    // ACTUALIZAR APRENDIZ
    // ==========================================

    const actualizarLearner = async (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        try {

            const response = await fetch(
                `http://localhost:3000/api/learners/LearnerUpdate/${editId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        first_name:
                            firstName,

                        last_name:
                            lastName,

                        document_type:
                            documentType,

                        document_number:
                            documentNumber

                    })
                }
            );

            const resJson =
                await response.json();

            if (!response.ok) {

                setMessage(
                    resJson.message ||
                    "No se pudo actualizar el aprendiz"
                );

                return;
            }


            // Actualizar la tabla
            setLearners(
                learners.map(
                    (learner) => {

                        if (
                            learner.id ===
                            editId
                        ) {

                            return {
                                ...learner,

                                first_name:
                                    firstName,

                                last_name:
                                    lastName,

                                document_type:
                                    documentType,

                                document_number:
                                    documentNumber
                            };

                        }

                        return learner;

                    }
                )
            );


            setMessage(
                "Aprendiz actualizado correctamente"
            );

            cancelarEdicion();

        } catch (error) {

            console.error(error);

            setMessage(
                "No se pudo conectar con el servidor"
            );

        }

    };


    return (

        <div className="space-y-6">


            {/* ==========================================
                TABLA
            ========================================== */}

            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-4 shadow">

                <h2 className="mb-4 text-xl font-semibold text-slate-800">
                    Lista de Aprendices
                </h2>


                {/* MENSAJE */}

                {message && (

                    <p className="mb-4 rounded bg-blue-50 p-3 text-sm text-blue-700">
                        {message}
                    </p>

                )}


                <table className="w-full border-collapse">

                    <thead>

                        <tr className="bg-blue-600 text-white">

                            <th className="border px-4 py-2">
                                ID
                            </th>

                            <th className="border px-4 py-2">
                                Nombre
                            </th>

                            <th className="border px-4 py-2">
                                Apellido
                            </th>

                            <th className="border px-4 py-2">
                                Tipo documento
                            </th>

                            <th className="border px-4 py-2">
                                Documento
                            </th>

                            <th className="border px-4 py-2">
                                Acciones
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {learners.length > 0 ? (

                            learners.map(
                                (learner) => (

                                    <tr
                                        key={
                                            learner.id
                                        }
                                        className="hover:bg-blue-50"
                                    >

                                        <td className="border px-4 py-2">
                                            {
                                                learner.id
                                            }
                                        </td>

                                        <td className="border px-4 py-2">
                                            {
                                                learner.first_name
                                            }
                                        </td>

                                        <td className="border px-4 py-2">
                                            {
                                                learner.last_name
                                            }
                                        </td>

                                        <td className="border px-4 py-2">
                                            {
                                                learner.document_type
                                            }
                                        </td>

                                        <td className="border px-4 py-2">
                                            {
                                                learner.document_number
                                            }
                                        </td>

                                        <td className="border px-4 py-2 text-center">

                                            {/* EDITAR */}

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    editarLearner(
                                                        learner
                                                    )
                                                }
                                                className="mr-3 text-blue-600 hover:text-blue-800"
                                                title="Editar"
                                            >
                                                ✏️
                                            </button>


                                            {/* ELIMINAR */}

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    eliminarLearner(
                                                        learner.id
                                                    )
                                                }
                                                className="text-red-600 hover:text-red-800"
                                                title="Eliminar"
                                            >
                                                🗑️
                                            </button>

                                        </td>

                                    </tr>

                                )
                            )

                        ) : (

                            <tr>

                                <td
                                    colSpan={6}
                                    className="border px-4 py-6 text-center text-slate-500"
                                >
                                    No hay aprendices registrados.
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>


            {/* ==========================================
                VENTANA EDITAR
            ========================================== */}

            {editId !== null && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">


                        {/* ENCABEZADO */}

                        <div className="mb-5 flex items-center justify-between">

                            <div>

                                <h2 className="text-xl font-semibold text-slate-800">
                                    Editar Aprendiz
                                </h2>

                                <p className="text-sm text-slate-500">
                                    Modifica los datos del aprendiz.
                                </p>

                            </div>


                            <button
                                type="button"
                                onClick={
                                    cancelarEdicion
                                }
                                className="text-xl text-slate-400 hover:text-red-600"
                            >
                                ✕
                            </button>

                        </div>


                        {/* FORMULARIO */}

                        <form
                            onSubmit={
                                actualizarLearner
                            }
                            className="flex flex-col gap-4"
                        >


                            {/* NOMBRE */}

                            <div className="flex flex-col">

                                <label className="text-sm font-medium text-slate-700">
                                    Nombre
                                </label>

                                <input
                                    type="text"
                                    value={
                                        firstName
                                    }
                                    onChange={(e) =>
                                        setFirstName(
                                            e.target.value
                                        )
                                    }
                                    required
                                    className="rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                />

                            </div>


                            {/* APELLIDO */}

                            <div className="flex flex-col">

                                <label className="text-sm font-medium text-slate-700">
                                    Apellido
                                </label>

                                <input
                                    type="text"
                                    value={
                                        lastName
                                    }
                                    onChange={(e) =>
                                        setLastName(
                                            e.target.value
                                        )
                                    }
                                    required
                                    className="rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                />

                            </div>


                            {/* TIPO DOCUMENTO */}

                            <div className="flex flex-col">

                                <label className="text-sm font-medium text-slate-700">
                                    Tipo de documento
                                </label>

                                <select
                                    value={
                                        documentType
                                    }
                                    onChange={(e) =>
                                        setDocumentType(
                                            e.target.value
                                        )
                                    }
                                    required
                                    className="rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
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


                            {/* DOCUMENTO */}

                            <div className="flex flex-col">

                                <label className="text-sm font-medium text-slate-700">
                                    Número de documento
                                </label>

                                <input
                                    type="text"
                                    value={
                                        documentNumber
                                    }
                                    onChange={(e) =>
                                        setDocumentNumber(
                                            e.target.value
                                        )
                                    }
                                    required
                                    className="rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                                />

                            </div>


                            {/* BOTONES */}

                            <div className="flex justify-end gap-2 pt-2">

                                <button
                                    type="button"
                                    onClick={
                                        cancelarEdicion
                                    }
                                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
                                >
                                    Cancelar
                                </button>


                                <button
                                    type="submit"
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                                >
                                    Actualizar
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>

    );

}