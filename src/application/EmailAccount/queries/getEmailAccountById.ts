import { IEmailAccountRepository } from "@domain/repositories/IEmailAccountRepository";
import { EmailAccount } from "@domain/entities/emailAccount";
import { AppError } from "@shared/AppError";

export class GetEmailAccountById {
    constructor(
        private readonly emailAccountRepository: IEmailAccountRepository
    ) { }

    async execute(id: number): Promise<EmailAccount> {
        if (!id || id <= 0) throw new AppError('El ID de la cuenta de email no es válido', 400)

        const emailAccount = await this.emailAccountRepository.findById(id)
        if (!emailAccount) throw new AppError('La cuenta de email no existe', 404)

        return emailAccount
    }
}