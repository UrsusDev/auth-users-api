/**
 * @interface IApiError
 * Define la estructura de un error en la respuesta.
 */
export interface IApiError {
    /** Campo específico que causó el error (validaciones) */
    field?: string
    /** Código identificador del error */
    code: string
    /** Mensaje descriptivo del error */
    message: string
}

/**
 * @interface IPaginated
 * Define la estructura de una respuesta paginada.
 * @template T - Tipo de los registros
 */
export interface IPaginated<T> {
    /** Total de registros encontrados */
    total_records: number
    /** Lista de registros de la página actual */
    records: T[]
}

/**
 * @class ResponseDTO
 * Estandariza todas las respuestas de la API.
 * @template T - Tipo del campo data
 *
 * @example
 * // Éxito
 * ResponseDTO.ok(user, 'Usuario obtenido')
 *
 * // Creado
 * ResponseDTO.created(user, 'Usuario creado')
 *
 * // Paginado
 * ResponseDTO.paginated(records, total, 'Usuarios obtenidos')
 *
 * // Error simple
 * ResponseDTO.fail('Usuario no encontrado', 404)
 *
 * // Error de validación
 * ResponseDTO.validationError([
 *   { field: 'email', code: 'INVALID_EMAIL', message: 'Email inválido' }
 * ])
 *
 * // Error de autenticación
 * ResponseDTO.authError('TOKEN_EXPIRED', 'Token expirado')
 */
export class ResponseDTO<T = unknown> {
    /** Indica si la operación fue exitosa */
    success: boolean
    /** Código HTTP de la respuesta */
    statusCode: number
    /** Mensaje descriptivo de la respuesta */
    message: string
    /** Datos de la respuesta. null en caso de error */
    data: T | null
    /** Lista de errores. Vacío en caso de éxito */
    errors: IApiError[]

    constructor(
        success: boolean,
        statusCode: number,
        message: string,
        data: T | null = null,
        errors: IApiError[] = []
    ) {
        this.success = success
        this.statusCode = statusCode
        this.message = message
        this.data = data
        this.errors = errors
    }

    /** Respuesta exitosa con código 200 */
    static ok<T>(data: T, message = 'OK'): ResponseDTO<T> {
        return new ResponseDTO(true, 200, message, data)
    }

    /** Respuesta exitosa con código 201 */
    static created<T>(data: T, message = 'Created'): ResponseDTO<T> {
        return new ResponseDTO(true, 201, message, data)
    }

    /** Respuesta exitosa paginada con código 200 */
    static paginated<T>(records: T[], total_records: number, message = 'OK'): ResponseDTO<IPaginated<T>> {
        return new ResponseDTO(true, 200, message, { total_records, records })
    }

    /** Respuesta de error con código HTTP personalizado */
    static fail(message = 'Error', statusCode = 400, errors: IApiError[] = []): ResponseDTO<null> {
        return new ResponseDTO(false, statusCode, message, null, errors)
    }

    /** Respuesta de error de validación con código 422 */
    static validationError(errors: IApiError[]): ResponseDTO<null> {
        return new ResponseDTO(false, 422, 'Validation error', null, errors)
    }

    /** Respuesta de error de autenticación con código 401 */
    static authError(code: string, message = 'Unauthorized'): ResponseDTO<null> {
        return new ResponseDTO(false, 401, message, null, [{ code, message }])
    }
}