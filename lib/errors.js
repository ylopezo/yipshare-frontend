let message = null;
let timer = null;
const listeners = new Set();

const emit = () => listeners.forEach((listener) => listener());

const TRANSLATIONS = {
    "Validation error": "Revisa los datos e intenta de nuevo.",
    Forbidden: "No tienes permiso para hacer eso.",
    "File too large": "El archivo es demasiado grande.",
    "Only image files are allowed": "Solo se permiten imágenes.",
    "Wrong password": "Tu contraseña actual no es correcta.",
    "Article not found": "Ese artículo ya no existe.",
    "Article is on loan": "El artículo está reservado o en préstamo.",
    "Article is not available": "El artículo ya no está disponible.",
    "You can't borrow your own article": "No puedes pedir tu propio artículo.",
    "Not a member of this condominium": "Ya no perteneces a este condominio.",
    "Loan access revoked": "El administrador bloqueó tu permiso para pedir artículos.",
    "Request already pending": "Ya tienes una solicitud pendiente.",
    "Loan request is not pending": "Esa solicitud ya fue respondida o cancelada.",
    "Loan not found or not active.": "Ese préstamo ya no está activo.",
    "Loan has not been accepted yet": "El préstamo todavía no ha sido aceptado.",
    "Loan item has not been returned yet": "El artículo todavía no se ha devuelto.",
    "You have already reported this loan": "Ya reportaste este préstamo.",
    "You have already reviewed this loan": "Ya calificaste este préstamo.",
    "Join request not found": "Esa solicitud ya no existe.",
    "Member not found": "Esa persona ya no es miembro del condominio.",
    "You can't change your own access": "No puedes cambiar tu propio permiso.",
    "You can't remove yourself": "No puedes expulsarte a ti mismo.",
    "Unit not found": "Esa unidad ya no existe.",
    "Unit has members assigned": "Esa unidad tiene vecinos o solicitudes asignadas.",
};

export function translateError(message = "") {
    if (message.startsWith("The username")) return "Ese usuario ya está registrado.";
    if (message.startsWith("The email")) return "Ese correo ya está registrado.";
    if (message.startsWith("The phone")) return "Ese teléfono ya está registrado.";
    return TRANSLATIONS[message] ?? "No se pudo completar la acción. Intenta de nuevo.";
}

export function showError(text) {
    message = text;
    clearTimeout(timer);
    timer = setTimeout(hideError, 6000);
    emit();
}

export function hideError() {
    message = null;
    emit();
}

export const getError = () => message;

export function subscribeError(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}
