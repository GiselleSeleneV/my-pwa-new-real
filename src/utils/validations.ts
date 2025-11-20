export const validateEmail = (email: string) => {
    if (!email.includes("@")) {
        return "El correo debe contener un '@'.";
    }
    return "";
};


export const validatePassword = (pass: string) => {
    if (pass.length < 8)
        return "La contraseña debe tener al menos 8 caracteres.";

    if (!/[A-Z]/.test(pass))
        return "La contraseña debe incluir al menos una letra mayúscula.";

    if (!/[0-9]/.test(pass))
        return "La contraseña debe incluir al menos un número.";

    if (!/[!@#$%^&*(),.?\":{}|<>]/.test(pass))
        return "La contraseña debe incluir al menos un carácter especial.";

    return "";
};