'use client';

import { useEffect, useState } from "react";
import { Alert, Progress } from "antd";
import { useNetworkStore } from "@/store/networkStore";

export default function NetworkStatus() {
    const { isOnline, setIsOnline } = useNetworkStore();
    const [showToast, setShowToast] = useState(false);
    const [progress, setProgress] = useState(100);

    useEffect(() => {

        const handleOnline = () => {
            setIsOnline(true);
            setShowToast(true);
            setProgress(100);

            const interval = setInterval(() => {
                setProgress((prev) => {
                    if (prev <= 0) {
                        clearInterval(interval);
                        setShowToast(false);
                        return 0;
                    }
                    return prev - 2;
                });
            }, 60);
        };

        const handleOffline = () => {
            setIsOnline(false);
            setShowToast(true);
            setProgress(100);
        };

        globalThis.addEventListener("online", handleOnline);
        globalThis.addEventListener("offline", handleOffline);

        if (!navigator.onLine) {
            handleOffline();
        }

        return () => {
            globalThis.removeEventListener("online", handleOnline);
            globalThis.removeEventListener("offline", handleOffline);
        };
    }, []);

    if (!showToast) return null;

    return (
        <div
            style={{
                position: "fixed",
                top: 20,
                left: 20,
                zIndex: 9999,
                minWidth: 250,
                maxWidth: 300,
            }}
        >
            <Alert
                message={isOnline ? "Conexión restaurada" : "Sin conexión a internet"}
                type={isOnline ? "success" : "error"}
                showIcon
                closable={isOnline}
            />
            {isOnline && (
                <Progress
                    percent={progress}
                    showInfo={false}
                    strokeColor="#52c41a"
                    size="small"
                    style={{ marginTop: 4 }}
                />
            )}
        </div>
    );
}
