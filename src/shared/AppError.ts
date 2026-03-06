import { IApiError } from '@application/dtos/ResponseDTO.js'

/**
 * @class AppError
 * Error personalizado para manejar errores controlados de la aplicación.
 * Permite lanzar errores desde cualquier capa sin depender de Fastify.
 * El manejador global en main.ts los captura y formatea con ResponseDTO.
 *
 * @example
 * // Error simple
 * throw new AppError('User not found', 404)
 *
 * // Error de validación
 * throw new AppError('Validation error', 422, [
 *   { field: 'email', code: 'INVALID_EMAIL', message: 'Email inválido' }
 * ])
 *
 * // Error de autenticación
 * throw new AppError('Unauthorized', 401, [
 *   { code: 'TOKEN_EXPIRED', message: 'Token expirado' }
 * ])
 */
export class AppError extends Error {
    /** Código HTTP del error */
    public readonly statusCode: number
    /** Lista de errores detallados */
    public readonly errors: IApiError[]

    constructor(
        message: string,
        statusCode: number = 400,
        errors: IApiError[] = []
    ) {
        super(message)
        this.name = 'AppError'
        this.statusCode = statusCode
        this.errors = errors
    }
}