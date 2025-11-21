'use client';
import { useRouteGuard } from "@/hooks/useRouteGuard";

import DashboardHome from "@/components/DashboardHome"

export default function Dashboard() {
    useRouteGuard({ isPublic: false });

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-[#C9C9C9] p-4">
            <DashboardHome />
        </main>
    );
}
