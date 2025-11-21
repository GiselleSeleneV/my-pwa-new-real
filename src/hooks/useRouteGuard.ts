import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isTokenExpired } from "@/utils/jwt";

type RouteGuardOptions = {
    isPublic?: boolean;
    redirectTo?: string;
};

export function useRouteGuard({ isPublic = false, redirectTo }: RouteGuardOptions) {
    const router = useRouter();

    useEffect(() => {
        const checkToken = () => {
            const token = localStorage.getItem("accessToken");

            if (!token) {
                if (!isPublic) router.replace(redirectTo || "/");
                return false;
            }

            if (isTokenExpired(token)) {
                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");
                localStorage.removeItem("user");

                if (!isPublic) router.replace(redirectTo || "/");
                return false;
            }

            if (isPublic && token) {
                router.replace(redirectTo || "/dashboard");
            }

            return true;
        };

        checkToken();

        const interval = setInterval(() => {
            checkToken();
        }, 60000);

        return () => clearInterval(interval);
    }, [router, isPublic, redirectTo]);
}
