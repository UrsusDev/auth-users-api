import { IEmailAccountRepository } from "@domain/repositories/IEmailAccountRepository";
import { EmailAccount } from "@domain/entities/emailAccount";
import { EmailAccountFiltersDTO } from "@application/dtos/EmailAccount/EmailAccountFiltersDTO";

export class GetEmailAccountFiltered {
    constructor(
        private readonly emailAccountRepository: IEmailAccountRepository
    ) { }

    async execute(filters: EmailAccountFiltersDTO): Promise<{ records: EmailAccount[]; total_records: number }> {
        return await this.emailAccountRepository.findFiltered(filters)
    }
}