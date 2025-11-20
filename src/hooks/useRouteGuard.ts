import { useEffect } from "react";
import { useRouter } from "next/navigation";

type RouteGuardOptions = {
    isPublic?: boolean;
    redirectTo?: string;
};

export function useRouteGuard({ isPublic = false, redirectTo }: RouteGuardOptions) {
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("accessToken");

        if (isPublic && token) {
            router.replace(redirectTo || "/dashboard");
            return;
        }

        if (!isPublic && !token) {
            router.replace(redirectTo || "/");
            return;
        }
    }, [router, isPublic, redirectTo]);
}
