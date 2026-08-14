"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
    Users,
    UserCheck,
    UserX,
    CalendarCheck,
    AlertTriangle,
} from "lucide-react";

export default function DashboardPage() {

    const [learners, setLearners] = useState<any[]>([]);
    const [presences, setPresences] = useState<any[]>([]);

    useEffect(() => {

        obtenerDatos();

    }, []);


    // =========================================
    // OBTENER DATOS DEL BACKEND
    // =========================================

    const obtenerDatos = async () => {

        try {

            // APRENDICES

            const learnersResponse = await fetch(
                "http://localhost:3000/api/learners/LearnerAll"
            );

            const learnersJson =
                await learnersResponse.json();

            setLearners(
                learnersJson.data || []
            );


            // ASISTENCIAS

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


    // =========================================
    // FECHA ACTUAL
    // =========================================

    const fechaActual = new Date();

    const hoy =
        `${fechaActual.getFullYear()}-` +
        `${String(
            fechaActual.getMonth() + 1
        ).padStart(2, "0")}-` +
        `${String(
            fechaActual.getDate()
        ).padStart(2, "0")}`;


    // =========================================
    // ASISTENCIAS DE HOY
    // =========================================

    const asistenciasHoy =
        presences.filter(
            (presence) =>
                String(
                    presence.date
                ).slice(0, 10) === hoy
        );


    // =========================================
    // PRESENTES HOY
    // =========================================

    const presentes =
        asistenciasHoy.filter(
            (presence) =>
                presence.attended === true
        );


    // =========================================
    // AUSENTES HOY
    // =========================================

    const ausentes =
        asistenciasHoy.filter(
            (presence) =>
                presence.attended === false
        );


    // =========================================
    // CONTAR FALTAS ACUMULADAS
    // =========================================

    const contarFaltas = (
        learnerId: number
    ) => {

        let totalFaltas = 0;

        presences.forEach(
            (presence) => {

                if (
                    Number(
                        presence.learner_id
                    ) === learnerId &&

                    presence.attended === false &&

                    !presence.observation
                ) {

                    totalFaltas++;

                }

            }
        );

        return totalFaltas;

    };


    // =========================================
    // APRENDICES CON MÁS DE 3 FALTAS
    // =========================================

    const aprendicesConAlerta =
        learners.filter(
            (learner) =>
                contarFaltas(
                    learner.id
                ) > 3
        );


    // =========================================
    // PORCENTAJE DE ASISTENCIA DE HOY
    // =========================================

    let porcentaje = 0;

    if (
        learners.length > 0
    ) {

        porcentaje = Math.round(
            (
                presentes.length /
                learners.length
            ) * 100
        );

    }


    // =========================================
    // BUSCAR NOMBRE
    // =========================================

    const obtenerNombre = (
        learnerId: number
    ) => {

        const learner =
            learners.find(
                (item) =>
                    item.id === learnerId
            );

        if (learner) {

            return (
                `${learner.first_name} ` +
                `${learner.last_name}`
            );

        }

        return "Aprendiz no encontrado";

    };


    return (

        <main className="min-h-screen bg-gray-50 p-6">


            {/* ========================================= */}
            {/* ENCABEZADO */}
            {/* ========================================= */}

            <div className="mb-6">

                <p className="text-sm font-medium text-blue-600">
                    {hoy}
                </p>

                <h1 className="mt-1 text-2xl font-bold text-gray-800">
                    Resumen de asistencia
                </h1>

                <p className="text-sm text-gray-500">
                    Estado de los aprendices registrado en el sistema.
                </p>

            </div>


            {/* ========================================= */}
            {/* TARJETAS */}
            {/* ========================================= */}

            <div className="grid gap-4 md:grid-cols-4">


                {/* TOTAL APRENDICES */}

                <div className="rounded-lg border bg-white p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-sm text-gray-500">
                                Aprendices
                            </p>

                            <p className="mt-2 text-3xl font-bold text-gray-800">
                                {learners.length}
                            </p>

                        </div>

                        <Users className="h-6 w-6 text-blue-600" />

                    </div>

                </div>


                {/* PRESENTES */}

                <div className="rounded-lg border bg-white p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-sm text-gray-500">
                                Presentes hoy
                            </p>

                            <p className="mt-2 text-3xl font-bold text-green-600">
                                {presentes.length}
                            </p>

                        </div>

                        <UserCheck className="h-6 w-6 text-green-600" />

                    </div>

                </div>


                {/* AUSENTES */}

                <div className="rounded-lg border bg-white p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-sm text-gray-500">
                                Ausentes hoy
                            </p>

                            <p className="mt-2 text-3xl font-bold text-red-600">
                                {ausentes.length}
                            </p>

                        </div>

                        <UserX className="h-6 w-6 text-red-600" />

                    </div>

                </div>


                {/* PORCENTAJE */}

                <div className="rounded-lg border bg-white p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-sm text-gray-500">
                                Asistencia hoy
                            </p>

                            <p className="mt-2 text-3xl font-bold text-blue-600">
                                {porcentaje}%
                            </p>

                        </div>

                        <CalendarCheck className="h-6 w-6 text-blue-600" />

                    </div>

                </div>

            </div>


            {/* ========================================= */}
            {/* ALERTAS ACUMULADAS */}
            {/* ========================================= */}

            {aprendicesConAlerta.length > 0 && (

                <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-5">

                    <div className="flex items-center gap-2">

                        <AlertTriangle className="h-5 w-5 text-red-600" />

                        <h2 className="font-semibold text-red-700">
                            Alertas de inasistencia
                        </h2>

                    </div>

                    <p className="mt-1 text-sm text-red-600">
                        Aprendices con más de 3 faltas acumuladas sin excusa.
                    </p>


                    <div className="mt-4 space-y-2">

                        {aprendicesConAlerta.map(
                            (learner) => (

                                <div
                                    key={
                                        learner.id
                                    }
                                    className="flex items-center justify-between rounded-lg bg-white px-4 py-3"
                                >

                                    <div>

                                        <p className="font-medium text-gray-700">

                                            {learner.first_name}{" "}
                                            {learner.last_name}

                                        </p>

                                        <p className="text-xs text-gray-500">

                                            Faltas sin excusa acumuladas

                                        </p>

                                    </div>


                                    <span className="font-semibold text-red-600">

                                        ⚠{" "}
                                        {
                                            contarFaltas(
                                                learner.id
                                            )
                                        }

                                    </span>

                                </div>

                            )
                        )}

                    </div>

                </div>

            )}


            {/* ========================================= */}
            {/* AUSENTES DE HOY */}
            {/* ========================================= */}

            <div className="mt-6 rounded-lg border bg-white shadow-sm">

                <div className="border-b p-5">

                    <h2 className="font-semibold text-gray-800">
                        Aprendices ausentes hoy
                    </h2>

                    <p className="text-sm text-gray-500">
                        Personas con una inasistencia registrada hoy.
                    </p>

                </div>


                <div className="p-5">

                    {ausentes.length > 0 ? (

                        <div className="space-y-3">

                            {ausentes.map(
                                (presence) => (

                                    <div
                                        key={
                                            presence.id
                                        }
                                        className="flex items-center justify-between rounded-lg bg-red-50 px-4 py-3"
                                    >

                                        <div className="flex items-center gap-3">

                                            <UserX className="h-5 w-5 text-red-500" />

                                            <div>

                                                <p className="font-medium text-gray-700">

                                                    {obtenerNombre(
                                                        Number(
                                                            presence.learner_id
                                                        )
                                                    )}

                                                </p>

                                                <p className="text-xs text-gray-500">

                                                    {presence.observation
                                                        ? `Excusa: ${presence.observation}`
                                                        : "Sin excusa"}

                                                </p>

                                            </div>

                                        </div>


                                        <span className="text-sm font-medium text-red-600">
                                            Ausente
                                        </span>

                                    </div>

                                )
                            )}

                        </div>

                    ) : (

                        <div className="py-8 text-center">

                            <UserCheck className="mx-auto h-8 w-8 text-green-500" />

                            <p className="mt-2 font-medium text-gray-700">
                                No hay ausencias registradas hoy.
                            </p>

                        </div>

                    )}

                </div>

            </div>


            {/* ========================================= */}
            {/* ACCIONES */}
            {/* ========================================= */}

            <div className="mt-6 flex flex-wrap gap-3">

                <Link
                    href="/dashboard/learner/crear"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Registrar aprendiz
                </Link>

                <Link
                    href="/dashboard/presence/crear"
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                >
                    Registrar asistencia
                </Link>

                <Link
                    href="/dashboard/presence/listar"
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Ver asistencias
                </Link>

            </div>

        </main>
    );
}