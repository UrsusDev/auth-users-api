import { IApiError } from "@application/dtos/ResponseDTO"
/**
 * Valida el formato de un email
 */
export const validateEmail = (value: string): IApiError | null => {
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!EMAIL_REGEX.test(value)) {
        return { field: 'email', code: 'INVALID_EMAIL', message: 'El correo electrónico no es válido' }
    }
    return null
}

/**
 * Valida que el password cumpla con los requisitos de seguridad:
 * - Mínimo 8 caracteres
 * - Al menos una mayúscula
 * - Al menos una minúscula
 * - Al menos un número
 * - Al menos un signo especial: !#$%&
 */
export const validatePassword = (value: string): IApiError | null => {
    if (value.length < 8) {
        return { field: 'password', code: 'MIN_LENGTH', message: 'La contraseña debe tener al menos 8 caracteres' }
    }
    if (!/[A-Z]/.test(value)) {
        return { field: 'password', code: 'MISSING_UPPERCASE', message: 'La contraseña debe tener al menos una mayúscula' }
    }
    if (!/[a-z]/.test(value)) {
        return { field: 'password', code: 'MISSING_LOWERCASE', message: 'La contraseña debe tener al menos una minúscula' }
    }
    if (!/[0-9]/.test(value)) {
        return { field: 'password', code: 'MISSING_NUMBER', message: 'La contraseña debe tener al menos un número' }
    }
    if (!/[!#$%&]/.test(value)) {
        return { field: 'password', code: 'MISSING_SPECIAL', message: 'La contraseña debe tener al menos un carácter especial: !#$%&' }
    }
    return null
}

/**
 * Valida que un campo sea requerido
 */
export const validateRequired = (value: unknown, field: string): IApiError | null => {
    if (value === null || value === undefined || value === '') {
        return { field, code: 'REQUIRED', message: `El campo ${field} es requerido` }
    }
    return null
}

/**
 * Valida la longitud mínima de un campo
 */
export const validateMinLength = (value: string, field: string, min: number): IApiError | null => {
    if (value.length < min) {
        return { field, code: 'MIN_LENGTH', message: `El campo ${field} debe tener al menos ${min} caracteres` }
    }
    return null
}

/**
 * Valida la longitud máxima de un campo
 */
export const validateMaxLength = (value: string, field: string, max: number): IApiError | null => {
    if (value.length > max) {
        return { field, code: 'MAX_LENGTH', message: `El campo ${field} debe tener máximo ${max} caracteres` }
    }
    return null
}

/**
 * Valida un campo de texto contra inyección SQL
 */
export const validateText = (value: string, field: string): IApiError | null => {
    const SQL_INJECTION_REGEX = /(['";\\]|--|\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|WHERE)\b)/i
    if (SQL_INJECTION_REGEX.test(value)) {
        return { field, code: 'INVALID', message: `El campo ${field} contiene caracteres no permitidos` }
    }
    return null
}

/**
 * Filtra los errores nulos de un array de validaciones
 */
export const collectErrors = (errors: any[]): IApiError[] => {
    return errors.filter((e): e is IApiError => !!e && typeof e === 'object')
}