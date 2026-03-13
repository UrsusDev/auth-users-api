/**
 * @file authMiddleware.ts
 * Middleware de autenticación.
 * Verifica que el token del header Authorization sea válido.
 *
 * Flujo:
 * 1. Extrae el token del header Authorization
 * 2. Busca la sesión en la base de datos
 * 3. Verifica que la sesión sea válida (activa y no vencida)
 * 4. Si es válida deja pasar el request
 * 5. Si no, devuelve 401
 */

import { FastifyRequest, FastifyReply } from 'fastify'
import { MysqlSessionRepository } from '@infrastructure/mysqlSessionRepository'
import { ResponseDTO } from '@application/dtos/ResponseDTO'

const sessionRepository = new MysqlSessionRepository()

/**
 * Middleware que verifica que el token sea válido.
 * Usar en las rutas que requieren autenticación.
 *
 * @example
 * fastify.get('/users', { preHandler: authMiddleware }, (request, reply) => ...)
 */
export const authMiddleware = async (
    request: FastifyRequest,
    reply: FastifyReply
): Promise<void> => {
    // 1. Extraer token del header
    const authHeader = request.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        const response = ResponseDTO.authError('TOKEN_MISSING', 'Token no proporcionado')
        return reply.status(response.statusCode).send(response)
    }

    const token = authHeader.split(' ')[1]

    // 2. Buscar sesión en la base de datos
    const session = await sessionRepository.findByToken(token)
    if (!session) {
        const response = ResponseDTO.authError('TOKEN_INVALID', 'Token inválido')
        return reply.status(response.statusCode).send(response)
    }

    // 3. Verificar que la sesión sea válida
    if (!session.isValid()) {
        const response = ResponseDTO.authError('TOKEN_EXPIRED', 'Token expirado')
        return reply.status(response.statusCode).send(response)
    }

    if (!session.isUserActive()) {
        const response = ResponseDTO.authError('USER_INACTIVE', 'El usuario no se encuentra activo')
        return reply.status(response.statusCode).send(response)
    }


    // ✅ AGREGAR ESTO: Guardar info del usuario en el request
    ; (request as any).user = {
        userId: session.user_id,
        sessionId: session.id
    }
}