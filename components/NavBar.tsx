"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
    Bell,
    Home,
    Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Navbar() {

    const [learners, setLearners] = useState<any[]>([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        const obtenerLearners = async () => {

            try {

                const response = await fetch(
                    "http://localhost:3000/api/learners/LearnerAll"
                );

                const resJson = await response.json();

                setLearners(resJson.data || []);

            } catch (error) {

                console.error(
                    "Error obteniendo aprendices:",
                    error
                );

            }

        };

        obtenerLearners();

    }, []);


    const resultados = learners.filter(
        (learner) => {

            const nombre =
                `${learner.first_name} ${learner.last_name}`
                    .toLowerCase();

            return nombre.includes(
                search.toLowerCase()
            );

        }
    );


    return (

        <header className="flex h-16 items-center justify-between border-b border-blue-100 bg-white px-4 shadow-sm md:px-6">

            {/* IZQUIERDA */}

            <div className="flex items-center gap-3">

                <SidebarTrigger
                    className="text-gray-500 hover:bg-blue-50 hover:text-blue-600"
                />

                <Link
                    href="/"
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
                >
                    <Home className="h-4 w-4" />

                    <span>
                        Inicio
                    </span>
                </Link>

            </div>


            {/* BUSCADOR */}

            <div className="relative hidden w-full max-w-md md:block">

                <Search
                    className="
                        absolute
                        left-3
                        top-1/2
                        h-4
                        w-4
                        -translate-y-1/2
                        text-gray-400
                    "
                />

                <Input
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    placeholder="Buscar aprendiz..."
                    className="
                        bg-gray-50
                        pl-9
                        border-gray-200
                        focus-visible:ring-blue-500
                    "
                />


                {/* RESULTADOS */}

                {search !== "" && (

                    <div
                        className="
                            absolute
                            left-0
                            right-0
                            top-12
                            z-50
                            rounded-lg
                            border
                            border-gray-200
                            bg-white
                            shadow-lg
                        "
                    >

                        {resultados.length > 0 ? (

                            resultados.map(
                                (learner) => (

                                    <Link
                                        key={learner.id}
                                        href="/dashboard/learner/listar"
                                        onClick={() =>
                                            setSearch("")
                                        }
                                        className="
                                            block
                                            border-b
                                            border-gray-100
                                            px-4
                                            py-3
                                            text-sm
                                            text-gray-700
                                            hover:bg-blue-50
                                            hover:text-blue-600
                                        "
                                    >
                                        <p className="font-medium">
                                            {
                                                learner.first_name
                                            }{" "}
                                            {
                                                learner.last_name
                                            }
                                        </p>

                                        <p className="text-xs text-gray-400">
                                            {
                                                learner.document_number
                                            }
                                        </p>
                                    </Link>

                                )
                            )

                        ) : (

                            <p className="px-4 py-3 text-sm text-gray-500">
                                No se encontró el aprendiz.
                            </p>

                        )}

                    </div>

                )}

            </div>


            {/* DERECHA */}

            <div className="flex items-center gap-3">

                <Button
                    variant="ghost"
                    size="icon"
                    className="
                        text-gray-500
                        hover:bg-blue-50
                        hover:text-blue-600
                    "
                >
                    <Bell className="h-5 w-5" />
                </Button>


                <div className="flex items-center gap-2 border-l border-gray-200 pl-3">

                    <div
                        className="
                            flex
                            h-9
                            w-9
                            items-center
                            justify-center
                            rounded-full
                            bg-blue-100
                            text-sm
                            font-semibold
                            text-blue-600
                        "
                    >
                        AD
                    </div>

                    <div className="hidden sm:block">

                        <p className="text-sm font-medium text-gray-700">
                            Administrador
                        </p>

                    </div>

                </div>

            </div>

        </header>
    );
}