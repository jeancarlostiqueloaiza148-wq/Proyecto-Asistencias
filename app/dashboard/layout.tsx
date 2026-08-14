import type { ReactNode } from "react";

import AppSidebar from "@/components/app-sidebar";
import Navbar from "@/components/NavBar";

import {
    SidebarProvider,
    SidebarInset,
} from "@/components/ui/sidebar";

export default function DashboardLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <SidebarProvider>

            <AppSidebar />

            <SidebarInset className="min-w-0">

                <Navbar />

                <main className="min-h-screen min-w-0 overflow-x-hidden bg-gray-50 p-6">
                    {children}
                </main>

            </SidebarInset>

        </SidebarProvider>
    );
}