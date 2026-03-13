import { FastifyInstance } from 'fastify'
import { EmailAccountController } from './controllers/EmailAccountController'
import { authMiddleware } from './middlewares/authMiddleware'

export const EmailAccountRoutes = async (
    fastify: FastifyInstance,
    controller: EmailAccountController
) => {
    fastify.post('/', { preHandler: authMiddleware }, (request, reply) => controller.create(request, reply))
    fastify.get('/:id', { preHandler: authMiddleware }, (request, reply) => controller.getById(request, reply))
    fastify.post('/filter', { preHandler: authMiddleware }, (request, reply) => controller.getAll(request, reply))
    fastify.put('/:id', { preHandler: authMiddleware }, (request, reply) => controller.update(request, reply))
    fastify.delete('/:id', { preHandler: authMiddleware }, (request, reply) => controller.delete(request, reply))
}