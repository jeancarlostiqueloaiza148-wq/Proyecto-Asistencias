"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    LayoutDashboard,
    Users,
    ClipboardCheck,
    ChevronRight,
} from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubItem,
    SidebarRail,
} from "@/components/ui/sidebar";

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";

const data = [
    {
        group: "Principal",
        items: [
            {
                title: "Dashboard",
                icon: LayoutDashboard,
                route: "",
            },
        ],
    },

    {
        group: "Gestión académica",
        items: [
            {
                title: "Aprendices",
                icon: Users,
                route: "learner",
            },
            {
                title: "Asistencias",
                icon: ClipboardCheck,
                route: "presence",
            },
        ],
    },
];

export default function AppSidebar() {

    const pathname = usePathname();

    return (
        <Sidebar
            variant="sidebar"
            className="border-r border-blue-100 bg-white"
        >

            {/* ENCABEZADO */}

            <SidebarHeader className="border-b border-blue-100 bg-white">

                <div className="flex items-center gap-3 px-3 py-5">

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                        <ClipboardCheck className="h-5 w-5 text-white" />
                    </div>

                    <div>
                        <h1 className="text-base font-semibold text-gray-800">
                            Asistencias
                        </h1>

                        <p className="text-xs text-gray-400">
                            Gestión académica
                        </p>
                    </div>

                </div>

            </SidebarHeader>


            {/* CONTENIDO */}

            <SidebarContent className="bg-white px-2 py-4">

                {data.map((group) => (

                    <SidebarGroup key={group.group}>

                        <SidebarGroupLabel className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                            {group.group}
                        </SidebarGroupLabel>


                        <SidebarMenu>

                            {group.items.map((item) => {

                                const Icon = item.icon;

                                /*
                                =================================
                                DASHBOARD
                                =================================
                                */

                                if (item.route === "") {

                                    const active =
                                        pathname === "/dashboard";

                                    return (
                                        <SidebarMenuItem
                                            key={item.title}
                                        >

                                            <Link
                                                href="/dashboard"
                                                className={`
                                                    flex
                                                    w-full
                                                    items-center
                                                    gap-3
                                                    rounded-lg
                                                    px-3
                                                    py-2.5
                                                    text-sm
                                                    font-medium
                                                    transition
                                                    ${
                                                        active
                                                            ? "bg-blue-50 text-blue-700"
                                                            : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                                                    }
                                                `}
                                            >

                                                <Icon
                                                    className={
                                                        active
                                                            ? "h-5 w-5 text-blue-600"
                                                            : "h-5 w-5 text-gray-400"
                                                    }
                                                />

                                                <span>
                                                    {item.title}
                                                </span>

                                            </Link>

                                        </SidebarMenuItem>
                                    );
                                }


                                /*
                                =================================
                                APRENDICES / ASISTENCIAS
                                =================================
                                */

                                return (
                                    <Collapsible
                                        key={item.title}
                                        className="group/collapsible"
                                    >

                                        <SidebarMenuItem>

                                            <CollapsibleTrigger
                                                className="
                                                    flex
                                                    w-full
                                                    items-center
                                                    gap-3
                                                    rounded-lg
                                                    px-3
                                                    py-2.5
                                                    text-sm
                                                    font-medium
                                                    text-gray-600
                                                    transition
                                                    hover:bg-gray-50
                                                    hover:text-blue-600
                                                "
                                            >

                                                <Icon className="h-5 w-5 text-gray-400" />

                                                <span className="flex-1 text-left">
                                                    {item.title}
                                                </span>

                                                <ChevronRight
                                                    className="
                                                        h-4
                                                        w-4
                                                        text-gray-400
                                                        transition-transform
                                                        duration-200
                                                        group-data-[state=open]/collapsible:rotate-90
                                                    "
                                                />

                                            </CollapsibleTrigger>


                                            <CollapsibleContent>

                                                <SidebarMenuSub>

                                                    {/* CREAR */}

                                                    <SidebarMenuSubItem>

                                                        <Link
                                                            href={`/dashboard/${item.route}/crear`}
                                                            className="
                                                                flex
                                                                h-8
                                                                items-center
                                                                rounded-md
                                                                px-3
                                                                text-sm
                                                                text-gray-500
                                                                hover:bg-blue-50
                                                                hover:text-blue-600
                                                            "
                                                        >
                                                            Crear
                                                        </Link>

                                                    </SidebarMenuSubItem>


                                                    {/* LISTAR */}

                                                    <SidebarMenuSubItem>

                                                        <Link
                                                            href={`/dashboard/${item.route}/listar`}
                                                            className="
                                                                flex
                                                                h-8
                                                                items-center
                                                                rounded-md
                                                                px-3
                                                                text-sm
                                                                text-gray-500
                                                                hover:bg-blue-50
                                                                hover:text-blue-600
                                                            "
                                                        >
                                                            Listar
                                                        </Link>

                                                    </SidebarMenuSubItem>

                                                </SidebarMenuSub>

                                            </CollapsibleContent>

                                        </SidebarMenuItem>

                                    </Collapsible>
                                );

                            })}

                        </SidebarMenu>

                    </SidebarGroup>

                ))}

            </SidebarContent>

            <SidebarRail />

        </Sidebar>
    );
}