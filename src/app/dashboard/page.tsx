'use client';

import { useEffect, useState } from "react";
import api from "@/services/api";
import { useRouteGuard } from "@/hooks/useRouteGuard";

interface User {
    userId: string;
    tenantId: string;
    roleId: string;
    role: {
        roleId: string;
        code: string;
        name: string;
    };
    externalId: string;
    email: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    status: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
}

export default function Dashboard() {
    useRouteGuard({ isPublic: false });
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await api.get<User[]>("/v1/users");
                if (res.data.length > 0) {
                    setUser(res.data[0]);
                }
            } catch (err) {
                console.error("Error fetching users:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-[#C9C9C9] p-4">
            <div className="max-w-md w-full p-4 bg-white shadow-lg rounded-xl">
                {loading ? (
                    <p>Cargando...</p>
                ) : user ? (
                    <div>
                        <p><strong>Email:</strong> {user?.email}</p>
                        <p><strong>Nombre:</strong> {user?.firstName} {user?.lastName}</p>
                    </div>
                ) : (
                    <p>No se encontró usuario</p>
                )}
            </div>
        </main>
    );
}
