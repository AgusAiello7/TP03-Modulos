function validarPassword(password) {
    if (password.length >= 8 && /\d/.test(password) && /[A-Z]/.test(password)) {
        return "Password válida";
    }
    return "Password inválida";
}

export { validarPassword };