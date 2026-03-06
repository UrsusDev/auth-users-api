/**
 * @file UserController.ts
 * Controlador de usuarios.
 * Recibe las peticiones HTTP, llama al caso de uso correspondiente
 * y devuelve la respuesta formateada con ResponseDTO.
 */

import { FastifyRequest, FastifyReply } from 'fastify'
// commands
import { CreateUser } from '@application/user/commands/CreateUser'
import { UpdateUser } from '@application/user/commands/UpdateUser'
import { DeleteUser } from '@application/user/commands/DeleteUser'
// queries
import { GetUser } from '@application/user/queries/GetUser'
import { GetAllUsers } from '@application/user/queries/GetAllUsers'
// dtos
import { ResponseDTO } from '@application/dtos/ResponseDTO'
import { UserFiltersDTO } from '@application/dtos/UserFiltersDTO'
// entities
import { User } from '@domain/entities/User'

export class UserController {
    constructor(
        private readonly createUser: CreateUser,
        private readonly updateUser: UpdateUser,
        private readonly deleteUser: DeleteUser,
        private readonly getUser: GetUser,
        private readonly getAllUsers: GetAllUsers
    ) { }

    /**
     * POST /api/v1/users
     * Crea un nuevo usuario
     */
    async create(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        const input = request.body as User
        const userId = (request as any).user.userId

        const user = await this.createUser.execute(input, userId)
        const response = ResponseDTO.created(user, 'Usuario creado exitosamente')
        return reply.status(response.statusCode).send(response)
    }

    /**
     * GET /api/v1/users/:id
     * Obtiene un usuario por su ID
     */
    async getById(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        const { id } = request.params as { id: number }
        const user = await this.getUser.execute(Number(id))
        const response = ResponseDTO.ok(user, 'Usuario obtenido exitosamente')
        return reply.status(response.statusCode).send(response)
    }

    /**
     * POST /api/v1/users/filter
     * Obtiene usuarios con filtros, paginación y ordenamiento
     */
    async getAll(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        const filters = request.body as UserFiltersDTO
        const { records, total_records } = await this.getAllUsers.execute(filters)
        const response = ResponseDTO.paginated(records, total_records, 'Usuarios obtenidos exitosamente')
        return reply.status(response.statusCode).send(response)
    }

    /**
     * PUT /api/v1/users/:id
     * Actualiza un usuario existente
     */
    async update(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        const { id } = request.params as { id: number }
        const userId = (request as any).user.userId
        const input = request.body as User
        const user = await this.updateUser.execute({ ...input, id: Number(id) }, userId)
        const response = ResponseDTO.ok(user, 'Usuario actualizado exitosamente')
        return reply.status(response.statusCode).send(response)
    }

    /**
     * DELETE /api/v1/users/:id
     * Elimina un usuario (soft delete)
     */
    async delete(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        const { id } = request.params as { id: number }
        await this.deleteUser.execute(Number(id))
        const response = ResponseDTO.ok(null, 'Usuario eliminado exitosamente')
        return reply.status(response.statusCode).send(response)
    }
}