import { FastifyRequest, FastifyReply } from 'fastify'
// commands
import { CreateEmailAccount } from '@application/EmailAccount/commands/createEmailAccount'
import { UpdateEmailAccount } from '@application/EmailAccount/commands/updateEmailAccount'
import { DeleteEmailAccount } from '@application/EmailAccount/commands/deleteEmailAccount'
// queries
import { GetEmailAccountById } from '@application/EmailAccount/queries/getEmailAccountById'
import { GetEmailAccountFiltered } from '@application/EmailAccount/queries/getEmailAccountFiltered'
// dtos
import { ResponseDTO } from '@application/dtos/ResponseDTO'
import { EmailAccountFiltersDTO } from '@application/dtos/EmailAccount/EmailAccountFiltersDTO'
// entities
import { EmailAccount } from '@domain/entities/emailAccount'

export class EmailAccountController {
    constructor(
        private readonly createEmailAccount: CreateEmailAccount,
        private readonly updateEmailAccount: UpdateEmailAccount,
        private readonly deleteEmailAccount: DeleteEmailAccount,
        private readonly getEmailAccountById: GetEmailAccountById,
        private readonly getEmailAccountFiltered: GetEmailAccountFiltered
    ) { }

    /**
     * POST /api/v1/email-accounts
     * Crea una nueva cuenta de email
     */
    async create(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        const input = request.body as EmailAccount
        const sessionId = (request as any).user.userId

        const emailAccount = await this.createEmailAccount.execute(input, sessionId)
        const response = ResponseDTO.created(emailAccount, 'Cuenta de email creada exitosamente')
        return reply.status(response.statusCode).send(response)
    }

    /**
     * GET /api/v1/email-accounts/:id
     * Obtiene una cuenta de email por su ID
     */
    async getById(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        const { id } = request.params as { id: number }
        const emailAccount = await this.getEmailAccountById.execute(Number(id))
        const response = ResponseDTO.ok(emailAccount, 'Cuenta de email obtenida exitosamente')
        return reply.status(response.statusCode).send(response)
    }

    /**
     * POST /api/v1/email-accounts/filter
     * Obtiene cuentas de email con filtros, paginación y ordenamiento
     */
    async getAll(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        const filters = request.body as EmailAccountFiltersDTO
        const { records, total_records } = await this.getEmailAccountFiltered.execute(filters)
        const response = ResponseDTO.paginated(records, total_records, 'Cuentas de email obtenidas exitosamente')
        return reply.status(response.statusCode).send(response)
    }

    /**
     * PUT /api/v1/email-accounts/:id
     * Actualiza una cuenta de email existente
     */
    async update(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        const { id } = request.params as { id: number }
        const sessionId = (request as any).user.userId
        const input = request.body as EmailAccount
        const emailAccount = await this.updateEmailAccount.execute({ ...input, id: Number(id) }, sessionId)
        const response = ResponseDTO.ok(emailAccount, 'Cuenta de email actualizada exitosamente')
        return reply.status(response.statusCode).send(response)
    }

    /**
     * DELETE /api/v1/email-accounts/:id
     * Elimina una cuenta de email (soft delete)
     */
    async delete(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        const { id } = request.params as { id: number }
        await this.deleteEmailAccount.execute(Number(id))
        const response = ResponseDTO.ok(null, 'Cuenta de email eliminada exitosamente')
        return reply.status(response.statusCode).send(response)
    }
}   