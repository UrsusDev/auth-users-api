/**
 * @file main.ts
 * Punto de entrada de la aplicación.
 * Configura y arranca el servidor Fastify con todos sus plugins,
 * manejador de errores y rutas registradas.
 */

import Fastify from 'fastify'
import cors from '@fastify/cors'
import { AppError } from '@shared/AppError'
import { ResponseDTO } from '@application/dtos/ResponseDTO'
import { userRoutes } from '@presentation/userRoutes'
import { userController } from './container'
import { EmailAccountRoutes } from '@presentation/EmailAccountRoutes'
import { emailAccountController } from './container'
import { closeDb } from '@infrastructure/mysql/mysqlConnection'
import { join } from 'path'

const fastify = Fastify({
    logger: {
        level: 'info',
        file: join(process.cwd(), 'logs', 'app.log')  // Guarda en logs/app.log
    }
})

const start = async () => {
    /**
     * Plugins
     * cors: permite peticiones desde cualquier origen
     */
    await fastify.register(cors, { origin: '*' })

    /**
     * Manejador global de errores
     * Captura cualquier error lanzado en la app y lo formatea con ResponseDTO.
     * - AppError: errores controlados con statusCode y errors definidos
     * - Error genérico: devuelve 500 Internal Server Error
     */
    fastify.setErrorHandler((error, _request, reply) => {
        if (error instanceof AppError) {
            const response = ResponseDTO.fail(error.message, error.statusCode, error.errors)
            return reply.status(response.statusCode).send(response)
        }

        fastify.log.error(error)
        const response = ResponseDTO.fail('Internal server error', 500, [
            { code: 'INTERNAL_ERROR', message: 'Internal server error' }
        ])
        return reply.status(500).send(response)
    })

    /**
     * Health check
     * GET /status
     * Verifica que el servidor está corriendo correctamente
     */
    fastify.get('/status', async (_request, reply) => {
        return reply.status(200).send('running...')
    })

    /**
     * Registro de rutas
     * Todas las rutas tienen el prefijo /api/v1
     * Ejemplo: /api/v1/users
     */
    await fastify.register(async (instance) => {
        await userRoutes(instance, userController)
    }, { prefix: '/api/v1' })

    await fastify.register(async (instance) => {
        await EmailAccountRoutes(instance, emailAccountController)
    }, { prefix: '/api/v1/email-accounts' })

    /**
     * Inicio del servidor
     * Puerto: variable de entorno PORT o 3000 por defecto
     * Host: 0.0.0.0 para aceptar conexiones externas
     */
    try {
        const PORT = Number(process.env.PORT) || 3000
        await fastify.listen({ port: PORT, host: '0.0.0.0' })
    } catch (err) {
        fastify.log.error(err)
        process.exit(1)
    }
}

start()

/**
 * Cierre del servidor
 * SIGINT: Ctrl+C en desarrollo
 * SIGTERM: señal de apagado en producción (Railway, AWS, etc.)
 * Cierra el servidor Fastify y el pool de conexiones MySQL
 */
process.on('SIGINT', async () => {
    try {
        await fastify.close()
        await closeDb()
    } catch (err) {
        console.error('Error closing:', err)
    } finally {
        process.exit(0)
    }
})

process.on('SIGTERM', async () => {
    try {
        await fastify.close()
        await closeDb()
    } catch (err) {
        console.error('Error closing:', err)
    } finally {
        process.exit(0)
    }
})