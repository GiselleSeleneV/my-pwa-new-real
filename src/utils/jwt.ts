export function isTokenExpired(token: string | null): boolean {
    if (!token) return true;

    try {
        const payloadBase64 = token.split(".")[1];
        const payloadJson = atob(payloadBase64);
        const payload = JSON.parse(payloadJson);

        const now = Math.floor(Date.now() / 1000);

        return payload.exp < now;
    } catch (e) {
        console.error("Error al decodificar token:", e);
        return true; // si está dañado o no se puede leer, mejor tomarlo como expirado
    }
}
