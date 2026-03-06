/**
 * @file userRoutes.ts
 * Define las rutas HTTP para el módulo de usuarios.
 * Conecta cada endpoint con su método del controlador.
 *
 * Rutas disponibles:
 * POST   /api/v1/users          → Crear usuario
 * GET    /api/v1/users/:id      → Obtener usuario por ID
 * POST   /api/v1/users/filter   → Obtener usuarios con filtros
 * PUT    /api/v1/users/:id      → Actualizar usuario
 * DELETE /api/v1/users/:id      → Eliminar usuario
 *
 * Todas las rutas requieren autenticación mediante Bearer token.
 */

import { FastifyInstance } from 'fastify'
import { UserController } from '@presentation/controllers/UserController'
import { authMiddleware } from '@presentation/middlewares/authMiddleware'

export const userRoutes = async (
    fastify: FastifyInstance,
    controller: UserController
): Promise<void> => {
    /**
     * POST /users
     * Crea un nuevo usuario
     * Body: { user_name, email, password }
     */
    fastify.post('/users', { preHandler: authMiddleware }, (request, reply) =>
        controller.create(request, reply)
    )

    /**
     * GET /users/:id
     * Obtiene un usuario por su ID
     * Params: { id }
     */
    fastify.get('/users/:id', { preHandler: authMiddleware }, (request, reply) =>
        controller.getById(request, reply)
    )

    /**
     * POST /users/filter
     * Obtiene usuarios con filtros, paginación y ordenamiento
     * Body: { user_name?, email?, is_active?, page?, limit?, orderBy?, orderDir? }
     */
    fastify.post('/users/filter', { preHandler: authMiddleware }, (request, reply) =>
        controller.getAll(request, reply)
    )

    /**
     * PUT /users/:id
     * Actualiza un usuario existente
     * Params: { id }
     * Body: { user_name?, email?, password?, is_active? }
     */
    fastify.put('/users/:id', { preHandler: authMiddleware }, (request, reply) =>
        controller.update(request, reply)
    )

    /**
     * DELETE /users/:id
     * Elimina un usuario (soft delete)
     * Params: { id }
     */
    fastify.delete('/users/:id', { preHandler: authMiddleware }, (request, reply) =>
        controller.delete(request, reply)
    )
}