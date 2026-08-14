"use client";

import { useEffect, useState } from "react";

export default function TablaPresence() {

    const [presences, setPresences] = useState<any[]>([]);
    const [learners, setLearners] = useState<any[]>([]);

    const [month, setMonth] = useState(
        new Date().getMonth()
    );

    const year = new Date().getFullYear();

    const [editId, setEditId] = useState<number | null>(null);

    const [learnerId, setLearnerId] = useState("");
    const [date, setDate] = useState("");
    const [attended, setAttended] = useState("");
    const [observation, setObservation] = useState("");

    useEffect(() => {
        obtenerDatos();
    }, []);

    // OBTENER DATOS
    const obtenerDatos = async () => {

        try {

            const learnerResponse = await fetch(
                "http://localhost:3000/api/learners/LearnerAll"
            );

            const learnerJson =
                await learnerResponse.json();

            setLearners(
                learnerJson.data || []
            );


            const presenceResponse = await fetch(
                "http://localhost:3000/api/presences/PresenceAll"
            );

            const presenceJson =
                await presenceResponse.json();

            setPresences(
                presenceJson.data || []
            );

        } catch (error) {

            console.error(
                "Error obteniendo datos:",
                error
            );

        }

    };


    // MESES
    const meses = [
        "Enero",
        "Febrero",
        "Marzo",
        "Abril",
        "Mayo",
        "Junio",
        "Julio",
        "Agosto",
        "Septiembre",
        "Octubre",
        "Noviembre",
        "Diciembre"
    ];


    // DÍAS DEL MES
    const diasDelMes = new Date(
        year,
        month + 1,
        0
    ).getDate();

    const dias: number[] = [];

    for (
        let i = 1;
        i <= diasDelMes;
        i++
    ) {
        dias.push(i);
    }


    // BUSCAR ASISTENCIA
    const buscarPresence = (
        learnerId: number,
        day: number
    ) => {

        const mes = String(
            month + 1
        ).padStart(2, "0");

        const dia = String(
            day
        ).padStart(2, "0");

        const fecha =
            `${year}-${mes}-${dia}`;

        const resultado = presences.find(
            (presence) =>

                Number(
                    presence.learner_id
                ) === learnerId &&

                String(
                    presence.date
                ).slice(0, 10) === fecha
        );

        return resultado;
    };


    // ELIMINAR
    const eliminarPresence = async (
        id: number
    ) => {

        const confirmar = window.confirm(
            "¿Desea eliminar esta asistencia?"
        );

        if (!confirmar) {
            return;
        }

        try {

            const response = await fetch(
                `http://localhost:3000/api/presences/DeletePresence/${id}`,
                {
                    method: "DELETE"
                }
            );

            const resJson =
                await response.json();

            if (!response.ok) {

                alert(
                    resJson.message ||
                    "No se pudo eliminar la asistencia"
                );

                return;
            }

            setPresences(
                presences.filter(
                    (presence) =>
                        presence.id !== id
                )
            );

            alert(
                "Asistencia eliminada correctamente"
            );

        } catch (error) {

            console.error(error);

            alert(
                "No se pudo conectar con el servidor"
            );

        }
    };


    // ABRIR EDICIÓN
    const editarPresence = (
        presence: any
    ) => {

        setEditId(
            presence.id
        );

        setLearnerId(
            String(
                presence.learner_id
            )
        );

        setDate(
            String(
                presence.date
            ).slice(0, 10)
        );

        setAttended(
            presence.attended
                ? "true"
                : "false"
        );

        setObservation(
            presence.observation || ""
        );

    };


    // CERRAR EDICIÓN
    const cancelarEdicion = () => {

        setEditId(null);

        setLearnerId("");
        setDate("");
        setAttended("");
        setObservation("");

    };


    // ACTUALIZAR
    const actualizarPresence = async (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        try {

            const response = await fetch(
                `http://localhost:3000/api/presences/UpdatePresence/${editId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        learner_id:
                            Number(
                                learnerId
                            ),

                        date: date,

                        attended:
                            attended === "true",

                        observation:
                            attended === "false"
                                ? observation
                                : null
                    })
                }
            );

            const resJson =
                await response.json();

            if (!response.ok) {

                alert(
                    resJson.message ||
                    "No se pudo actualizar"
                );

                return;
            }

            alert(
                "Asistencia actualizada correctamente"
            );

            cancelarEdicion();

            obtenerDatos();

        } catch (error) {

            console.error(error);

            alert(
                "No se pudo conectar con el servidor"
            );
        }

    };


    return (

        <div className="space-y-6">


            {/* TABLA */}

            <div className="rounded-lg border border-slate-200 bg-white p-4 shadow">

                {/* ENCABEZADO */}

                <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                    <div>

                        <h2 className="text-xl font-semibold text-slate-800">
                            Registro de Asistencias
                        </h2>

                        <p className="text-sm text-slate-500">
                            Consulta la asistencia de los aprendices por día.
                        </p>

                    </div>


                    {/* MES */}

                    <div className="flex items-center gap-2">

                        <label className="text-sm font-medium text-slate-700">
                            Mes:
                        </label>

                        <select
                            value={month}
                            onChange={(e) =>
                                setMonth(
                                    Number(
                                        e.target.value
                                    )
                                )
                            }
                            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700"
                        >

                            {meses.map(
                                (
                                    nombreMes,
                                    index
                                ) => (

                                    <option
                                        key={index}
                                        value={index}
                                    >
                                        {nombreMes} {year}
                                    </option>

                                )
                            )}

                        </select>

                    </div>

                </div>


                {/* TABLA */}

                <div className="overflow-x-auto">

                    <table className="min-w-max border-collapse">

                        <thead>

                            <tr>

                                <th className="sticky left-0 z-10 border border-blue-500 bg-blue-600 px-4 py-3 text-left text-sm font-semibold text-white">
                                    Aprendiz
                                </th>


                                {dias.map(
                                    (
                                        day: number
                                    ) => (

                                        <th
                                            key={day}
                                            className="border border-blue-500 bg-blue-600 px-3 py-3 text-center text-sm font-semibold text-white"
                                        >
                                            {day}
                                        </th>

                                    )
                                )}


                                <th className="border border-blue-500 bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white">
                                    Inasistencias
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {learners.length > 0 ? (

                                learners.map(
                                    (learner: any) => {

                                        let totalFaltas = 0;


                                        // CONTAR FALTAS
                                        presences.forEach(
                                            (presence: any) => {

                                                if (
                                                    Number(
                                                        presence.learner_id
                                                    ) === learner.id &&
                                                    presence.attended === false &&
                                                    !presence.observation
                                                ) {

                                                    totalFaltas++;

                                                }

                                            }
                                        );

                                        return (

                                            <tr
                                                key={
                                                    learner.id
                                                }
                                                className="hover:bg-blue-50"
                                            >

                                                {/* NOMBRE */}

                                                <td className="sticky left-0 z-10 border bg-white px-4 py-3 font-medium text-slate-700">

                                                    {
                                                        learner.first_name
                                                    }{" "}

                                                    {
                                                        learner.last_name
                                                    }

                                                </td>


                                                {/* DÍAS */}

                                                {dias.map(
                                                    (
                                                        day: number
                                                    ) => {

                                                        const presence =
                                                            buscarPresence(
                                                                learner.id,
                                                                day
                                                            );


                                                        return (

                                                            <td
                                                                key={
                                                                    day
                                                                }
                                                                className="border px-2 py-2 text-center"
                                                            >

                                                                {presence ? (

                                                                    <div className="flex items-center justify-center gap-1">

                                                                        {/* INDICADOR */}

                                                                        <span
                                                                            title={
                                                                                presence.observation ||
                                                                                (
                                                                                    presence.attended
                                                                                        ? "Asistió"
                                                                                        : "No asistió"
                                                                                )
                                                                            }
                                                                            className={
                                                                                presence.attended
                                                                                    ? "text-lg font-bold text-green-600"
                                                                                    : "text-lg font-bold text-red-600"
                                                                            }
                                                                        >

                                                                            {
                                                                                presence.attended
                                                                                    ? "✓"
                                                                                    : "✗"
                                                                            }

                                                                        </span>


                                                                        {/* EDITAR */}

                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                editarPresence(
                                                                                    presence
                                                                                )
                                                                            }
                                                                            className="text-blue-600 hover:text-blue-800"
                                                                            title="Editar"
                                                                        >
                                                                            ✏️
                                                                        </button>


                                                                        {/* ELIMINAR */}

                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                eliminarPresence(
                                                                                    presence.id
                                                                                )
                                                                            }
                                                                            className="text-red-600 hover:text-red-800"
                                                                            title="Eliminar"
                                                                        >
                                                                            🗑️
                                                                        </button>

                                                                    </div>

                                                                ) : (

                                                                    <span className="text-slate-300">
                                                                        —
                                                                    </span>

                                                                )}

                                                            </td>

                                                        );

                                                    }
                                                )}


                                                {/* FALTAS */}

                                                <td className="border px-4 py-3 text-center">

                                                    {totalFaltas >= 3 ? (

                                                        <span className="font-semibold text-red-600">
                                                            ⚠ {totalFaltas}
                                                        </span>

                                                    ) : (

                                                        <span className="text-slate-600">
                                                            {totalFaltas}
                                                        </span>

                                                    )}

                                                </td>

                                            </tr>

                                        );

                                    }
                                )

                            ) : (

                                <tr>

                                    <td
                                        colSpan={
                                            dias.length + 2
                                        }
                                        className="border px-4 py-8 text-center text-slate-500"
                                    >
                                        No hay aprendices registrados.
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>


                {/* REFERENCIA */}

                <div className="mt-5 flex flex-wrap gap-6 text-sm">

                    <span className="font-medium text-green-600">
                        ✓ Asistió
                    </span>

                    <span className="font-medium text-red-600">
                        ✗ No asistió
                    </span>

                    <span className="text-slate-400">
                        — Sin registro
                    </span>

                    <span className="font-medium text-red-600">
                        ⚠ 3 o más inasistencias
                    </span>

                </div>

            </div>


            {/* VENTANA DE EDICIÓN */}

            {editId !== null && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

                        {/* ENCABEZADO */}

                        <div className="mb-5 flex items-center justify-between">

                            <div>

                                <h2 className="text-xl font-semibold text-slate-800">
                                    Editar asistencia
                                </h2>

                                <p className="text-sm text-slate-500">
                                    Modifica el registro seleccionado.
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


                        <form
                            onSubmit={
                                actualizarPresence
                            }
                            className="flex flex-col gap-4"
                        >

                            {/* APRENDIZ */}

                            <div className="flex flex-col">

                                <label className="mb-1 text-sm font-medium text-slate-700">
                                    Aprendiz
                                </label>

                                <select
                                    value={
                                        learnerId
                                    }
                                    onChange={(e) =>
                                        setLearnerId(
                                            e.target.value
                                        )
                                    }
                                    required
                                    className="rounded border border-slate-300 px-3 py-2"
                                >

                                    <option value="">
                                        Seleccione un aprendiz
                                    </option>

                                    {learners.map(
                                        (
                                            learner: any
                                        ) => (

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

                            <div className="flex flex-col">

                                <label className="mb-1 text-sm font-medium text-slate-700">
                                    Fecha
                                </label>

                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) =>
                                        setDate(
                                            e.target.value
                                        )
                                    }
                                    required
                                    className="rounded border border-slate-300 px-3 py-2"
                                />

                            </div>


                            {/* ASISTENCIA */}

                            <div className="flex flex-col">

                                <label className="mb-1 text-sm font-medium text-slate-700">
                                    Asistencia
                                </label>

                                <select
                                    value={
                                        attended
                                    }
                                    onChange={(e) =>
                                        setAttended(
                                            e.target.value
                                        )
                                    }
                                    required
                                    className="rounded border border-slate-300 px-3 py-2"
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


                            {/* OBSERVACIÓN / EXCUSA */}

                            {attended === "false" && (

                                <div className="flex flex-col gap-2">

                                    {/* EXCUSA YA REGISTRADA */}

                                    {observation !== "" && (

                                        <div className="rounded-lg border border-red-100 bg-red-50 p-3">

                                            <p className="text-sm font-semibold text-red-600">
                                                Excusa registrada
                                            </p>

                                            <p className="mt-1 text-sm text-red-500">
                                                {observation}
                                            </p>

                                        </div>

                                    )}


                                    {/* CAMPO PARA EDITAR */}

                                    <label className="text-sm font-medium text-slate-700">
                                        Observación / excusa
                                    </label>

                                    <textarea
                                        value={
                                            observation
                                        }
                                        onChange={(e) =>
                                            setObservation(
                                                e.target.value
                                            )
                                        }
                                        rows={3}
                                        className="rounded border border-slate-300 px-3 py-2"
                                        placeholder="Ej. Cita médica"
                                    />

                                </div>

                            )}


                            {/* BOTONES */}

                            <div className="flex gap-2">

                                <button
                                    type="submit"
                                    className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                                >
                                    Guardar cambios
                                </button>

                                <button
                                    type="button"
                                    onClick={
                                        cancelarEdicion
                                    }
                                    className="rounded border border-slate-300 px-4 py-2 text-slate-600 hover:bg-slate-50"
                                >
                                    Cancelar
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>

    );
}