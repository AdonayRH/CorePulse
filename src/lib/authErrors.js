// Traduce los mensajes de error de Supabase Auth al español.
const MESSAGES = [
    [/invalid login credentials/i, 'Correo o contraseña incorrectos.'],
    [/email not confirmed/i, 'Debes confirmar tu correo antes de iniciar sesión.'],
    [/user already registered|already been registered/i, 'Ya existe una cuenta con este correo.'],
    [/password should be at least/i, 'La contraseña debe tener al menos 6 caracteres.'],
    [/unable to validate email|invalid.*email/i, 'El correo electrónico no es válido.'],
    [/rate limit|too many requests|security purposes/i, 'Demasiados intentos. Espera un momento e inténtalo de nuevo.'],
    [/signups? not allowed|signup is disabled/i, 'El registro está deshabilitado temporalmente.'],
    [/failed to fetch|network/i, 'Error de conexión. Revisa tu internet e inténtalo de nuevo.'],
]

export function translateAuthError(error, fallback = 'Ha ocurrido un error. Inténtalo de nuevo.') {
    const message = error?.message
    if (!message) return fallback
    const match = MESSAGES.find(([pattern]) => pattern.test(message))
    return match ? match[1] : fallback
}
