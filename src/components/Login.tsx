'use client';

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Input, Button, message } from "antd";
import { validateEmail, validatePassword } from "@/utils/validations";
import { isAxiosError } from "axios";

import api from "@/services/api";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [apiMessage, contextHolder] = message.useMessage();


    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const router = useRouter();

    useEffect(() => {
        const routesToPreload = ['/dashboard', '/terms-and-conditions', '/executiveRoutes'];
        routesToPreload.forEach(route => router.prefetch(route));
    }, [router]);


    const showError = (text: string) => {
        apiMessage.error(text, 3);
    };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validateEmail(email) || validatePassword(password)) return;

        setLoading(true);

        try {
            const res = await api.post("/v1/auth/signin", {
                username: email,
                password,
            });

            const { accessToken, refreshToken, user } = res.data;

            localStorage.setItem("accessToken", accessToken);
            localStorage.setItem("refreshToken", refreshToken);
            localStorage.setItem("user", JSON.stringify(user));

            router.push("/dashboard");

        } catch (err: unknown) {
            if (isAxiosError(err)) {
                const response = err.response?.data;

                switch (response?.code) {
                    case "BRUTE_FORCE_DETECTED":
                        showError("Ha superado el límite de intentos fallidos. Debe esperar 5 minutos para volver a intentar.");
                        break;

                    case "AUTHENTICATION_FAILED":
                        showError("Credenciales no válidas. Por favor, intente de nuevo.");
                        break;

                    default:
                        showError(err.message || "Ocurrió un error inesperado. Intente más tarde.");
                }
            } else {
                showError("Ocurrió un error inesperado. Intente más tarde.");
            }
        }
    };


    //REMOTO DE GIT HUB NEBULA
    // origin  git@github.com:CeteriLux/Nebula-PWA.git (fetch)
    // origin  git@github.com:CeteriLux/Nebula-PWA.git (push)

    // superadmin.nebula@yopmail.com
    return (
        <div className="w-full max-w-sm bg-white rounded-lg shadow-lg overflow-hidden p-6">
            {contextHolder}
            <div className="w-full flex justify-center">
                <Image
                    src="/imgs/login/nebula.png"
                    alt="Nebula"
                    width={347}
                    height={44}
                    className="object-contain"
                />

            </div>

            <div className="mb-6">
                <h2 className="text-[38px] font-medium leading-[46px] mb-2">
                    Iniciar sesión
                </h2>

                <p className="text-[16px] font-medium leading-6">
                    Introduce tu correo y contraseña para acceder a tu cuenta.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">

                <div>
                    <p className="block text-[14px] font-semibold mb-1">
                        Correo
                    </p>

                    <Input
                        type="email"
                        value={email}
                        onChange={(e) => {
                            const val = e.target.value;
                            setEmail(val);
                            setEmailError(validateEmail(val));
                        }}
                        placeholder="correo@correo.com"
                        size="large"
                        className="w-full h-9 rounded-xs border border-gray-300"
                    />

                    {emailError && (
                        <p className="text-red-500 text-[12px] leading-5 mt-1 ml-1">
                            {emailError}
                        </p>
                    )}

                    {!emailError && !email && (
                        <p className="text-[12px] leading-5 mt-1 ml-1">
                            Por favor, introduzca su dirección de correo electrónico.
                        </p>
                    )}
                </div>

                <div>
                    <p className="block text-[14px] font-semibold mb-1">
                        Contraseña
                    </p>

                    <Input.Password
                        value={password}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const val = e.target.value;
                            setPassword(val);
                            setPasswordError(validatePassword(val));
                        }}
                        placeholder="Ingrese su contraseña"
                        size="large"
                        className="w-full h-9 rounded-xs border border-gray-300"
                    />

                    {passwordError && (
                        <p className="text-red-500 text-[12px] leading-5 mt-1 ml-1">
                            {passwordError}
                        </p>
                    )}

                    {!passwordError && !password && (
                        <p className="text-[12px] leading-5 mt-1 ml-1">
                            Ingrese su contraseña
                        </p>
                    )}
                </div>

                <div className="flex items-center justify-end text-[14px]">
                    <a className="text-[#5D5FEF] underline">
                        ¿Olvidó su contraseña?
                    </a>
                </div>

                <Button
                    type="primary"
                    htmlType="submit"
                    disabled={loading}
                    className={`w-full h-10 text-[16px] rounded-xs text-white ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#1890FF]"
                        }`}
                    size="large"
                >
                    {loading ? "Cargando..." : "Entrar"}
                </Button>
            </form>
        </div>
    );
}
