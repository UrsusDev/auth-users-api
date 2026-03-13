import { EmailAccountReqDTO } from "@application/dtos/EmailAccount/EmailAccountReqDTO";
import { EmailAccount } from "@domain/entities/emailAccount";
import { IEmailAccountRepository } from "@domain/repositories/IEmailAccountRepository";
import { AppError } from "@shared/AppError";
import { IApiError } from "@application/dtos/ResponseDTO";
import { collectErrors, validateEmail, validateMaxLength, validateMinLength, validatePassword, validateRequired, validateText } from "@shared/validators";

const validate = (input: EmailAccountReqDTO): IApiError[] => {
    return collectErrors([
        validateRequired(input.email, 'email'),
        input.email && validateEmail(input.email),
        input.email && validateMaxLength(input.email, 'email', 280),
        validateRequired(input.password, 'password'),
        validateRequired(input.provider, 'provider'),
        input.provider && validateMaxLength(input.provider, 'provider', 100),
        validateRequired(input.port, 'port'),
        validateRequired(input.is_primary, 'is_primary'),
    ])
}

export class CreateEmailAccount {
    constructor(
        private readonly emailAccountRepository: IEmailAccountRepository
    ) { }

    async execute(input: EmailAccountReqDTO, sessionUserId: number): Promise<EmailAccount> {
        const errors = validate(input)
        if (errors.length > 0) throw new AppError('Error de validación', 422, errors)

        const exists = await this.emailAccountRepository.findByEmail(input.email!)
        if (exists) throw new AppError('El correo electrónico ya existe', 409)

        if (input.is_primary) {
            await this.emailAccountRepository.updateIsPrimaryForUser(input.user_id!, false, sessionUserId)
        }

        const emailAccount = new EmailAccount({
            email: input.email,
            password: input.password,
            provider: input.provider,
            port: input.port,
            is_primary: input.is_primary,
            registered_by: sessionUserId
        })

        return await this.emailAccountRepository.create(emailAccount, sessionUserId)
    }
}