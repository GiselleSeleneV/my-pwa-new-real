'use client';

import { useEffect, useState } from "react";
import api from "@/services/api";

import { useNetworkStore } from "@/store/networkStore";
import { useRouteGuard } from "@/hooks/useRouteGuard";
import Logout from "./Logout";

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

export default function Home() {
    useRouteGuard({ isPublic: false });

    const { isOnline } = useNetworkStore();

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {

            if (!isOnline) {
                console.warn("Sin conexión. Cargando datos offline...");

                setUser({
                    userId: "offline-123",
                    tenantId: "offline-tenant",
                    roleId: "offline-role",
                    role: {
                        roleId: "offline-role",
                        code: "OFFLINE",
                        name: "Offline User",
                    },
                    externalId: "offline-ext",
                    email: "offline@example.com",
                    firstName: "Usuario",
                    lastName: "Offline",
                    phoneNumber: "000000000",
                    status: "offline",
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                    deletedAt: null,
                });

                setLoading(false);
                return;
            }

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

        fetchData();
    }, [isOnline]);

    return (
        <>

            <div className="max-w-md w-full p-4 bg-white shadow-lg rounded-xl">
                {loading ? (
                    <p>Cargando...</p>
                ) : user ? (
                    <div>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Nombre:</strong> {user.firstName} {user.lastName}</p>

                        {!isOnline && (
                            <p className="text-red-600 text-sm mt-2">
                                Datos mostrados en modo offline
                            </p>
                        )}
                    </div>
                ) : (
                    <p>No se encontró usuario</p>
                )}
            </div>

            <Logout />
        </>
    );
}
