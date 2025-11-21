"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "antd";
import api from "@/services/api";
import { useNetworkStore } from "@/store/networkStore";

export default function Logout() {
    const { isOnline } = useNetworkStore();
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogout = async () => {
        setLoading(true);

        try {
            const refreshToken = localStorage.getItem("refreshToken");

            if (isOnline && refreshToken) {
                await api.post("/v1/auth/signout",
                    { refreshToken }
                );
            }
        } catch (error) {
            console.error("Error en logout online:", error);
        } finally {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("user"); setLoading(false); router.replace("/");
        }
    };

    return (
        <div className="flex max-w-md w-full justify-end">
            <Button
                type="primary"
                onClick={handleLogout}
                disabled={loading}
                className={`h-10 mt-4 text-[16px] rounded-xs text-white ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#1890FF]"
                    }`}
                size="large"
            >
                Cerrar sesion
            </Button>
        </div>

    )
}