import { IEmailAccountRepository } from "@domain/repositories/IEmailAccountRepository";
import { AppError } from "@shared/AppError";
import { EmailAccountReqDTO } from "@application/dtos/EmailAccount/EmailAccountReqDTO";
import { EmailAccount } from "@domain/entities/emailAccount";
import {
    validateEmail,
    validateMaxLength,
    validateRequired,
    collectErrors
} from '@shared/validators'
import { IApiError } from "@application/dtos/ResponseDTO";
import { IUserRepository } from "@domain/repositories/IUserRepository";

const validate = (input: EmailAccountReqDTO): IApiError[] => {
    return collectErrors([
        input.email && validateEmail(input.email),
        input.email && validateMaxLength(input.email, 'email', 280),
        input.provider && validateMaxLength(input.provider, 'provider', 100),
        validateRequired(input.is_primary, 'is_primary'),
    ])
}

/**
 * Caso de uso para actualizar una cuenta de email.
 * Valida que el ID sea válido y que la cuenta exista antes de actualizarla.
 */
export class UpdateEmailAccount {
    constructor(
        private readonly emailAccountRepository: IEmailAccountRepository,
        private readonly userRepository: IUserRepository
    ) { }

    /**
     * Actualiza una cuenta de email por su ID.
     * @param id - ID de la cuenta a actualizar.
     * @param input - Datos de la cuenta a actualizar.
     * @throws AppError 400 si el ID no es válido.
     * @throws AppError 404 si la cuenta no existe.
     */
    async execute(input: EmailAccountReqDTO, sessionUserId: number): Promise<EmailAccount> {
        if (!input.id || input.id <= 0) throw new AppError('El ID de la cuenta de email no es válido', 400)

        const errors = validate(input)
        if (errors.length > 0) throw new AppError('Error de validación', 422, errors)

        const exists = await this.emailAccountRepository.findById(input.id)
        if (!exists) throw new AppError('La cuenta de email no existe', 404)

        if (input.user_id) {
            const existsUser = await this.userRepository.findById(input.user_id)
            if (!existsUser) throw new AppError('El usuario no existe', 404)
        }

        if (input.email) {
            const existsEmail = await this.emailAccountRepository.findByEmail(input.email)
            if (existsEmail && existsEmail.id !== input.id) throw new AppError('La cuenta de email ya existe', 409)
        }

        if (input.is_primary) {
            await this.emailAccountRepository.updateIsPrimaryForUser(input.user_id!, false, sessionUserId)
        }

        return await this.emailAccountRepository.update(input, sessionUserId)
    }
}