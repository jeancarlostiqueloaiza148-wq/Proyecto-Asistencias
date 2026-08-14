import Link from "next/link";

import {
    ClipboardCheck,
    ArrowRight,
} from "lucide-react";

export default function Home() {

    return (

        <main className="min-h-screen bg-gradient-to-br from-[#172F70] via-[#21448F] to-[#00A9D6] flex items-center justify-center px-6">

            <div className="w-full max-w-xl text-center">

                {/* ICONO */}

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 shadow-lg backdrop-blur-sm">

                    <ClipboardCheck className="h-10 w-10 text-white" />

                </div>


                {/* TITULO */}

                <h1 className="mt-6 text-4xl font-bold text-white md:text-5xl">
                    Control de Asistencias
                </h1>


                {/* DESCRIPCION */}

                <p className="mt-4 text-base leading-7 text-blue-100 md:text-lg">
                    Gestiona los aprendices y registra su asistencia
                    de manera sencilla desde un solo lugar.
                </p>


                {/* BOTON */}

                <Link
                    href="/dashboard"
                    className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-[#172F70] shadow-lg transition hover:bg-blue-50"
                >

                    Iniciar

                    <ArrowRight className="h-5 w-5" />

                </Link>

            </div>

        </main>
    );
}