import { getDb } from './mysql/mysqlConnection';
import { EmailAccount } from '@domain/entities/emailAccount';
import { EmailAccountFiltersDTO } from '@application/dtos/EmailAccount/EmailAccountFiltersDTO';
import { EmailAccountReqDTO } from '@application/dtos/EmailAccount/EmailAccountReqDTO';
import { IEmailAccountRepository } from '@domain/repositories/IEmailAccountRepository';
// commands
import {
    createEmailAccountQuery,
    buildUpdateEmailAccountQuery,
    deleteEmailAccountQuery,
    updateIsPrimaryForUserQuery
} from './mysql/emailAccount/emailAccount.commands';
// queries
import {
    findEmailAccountByIdQuery,
    findEmailAccountByEmailQuery,
    buildFindEmailAccountsFilteredQuery,
    buildCountEmailAccountsFilteredQuery
} from './mysql/emailAccount/emailAccount.queries';

export class MysqlEmailAccountRepository implements IEmailAccountRepository {
    // commands
    async create(emailAccount: EmailAccountReqDTO, sessionUserId: number): Promise<EmailAccount> {
        const [result]: any = await getDb().execute(createEmailAccountQuery, [
            emailAccount.user_id, emailAccount.email, emailAccount.password, emailAccount.provider, emailAccount.port, emailAccount.is_primary, sessionUserId
        ] as any[])
        return new EmailAccount({ ...emailAccount, id: result.insertId })
    }
    async update(emailAccount: EmailAccountReqDTO, sessionUserId: number): Promise<EmailAccount> {
        const { query, params } = buildUpdateEmailAccountQuery(emailAccount, sessionUserId)
        const [result]: any = await getDb().execute(query, params as any[])
        return await this.findById(emailAccount.id!) || emailAccount
    }
    async updateIsPrimaryForUser(userId: number, isPrimary: boolean, sessionUserId: number): Promise<boolean> {
        const [result]: any = await getDb().execute(updateIsPrimaryForUserQuery, [isPrimary, sessionUserId, userId])
        return result.affectedRows > 0
    }
    async delete(id: number): Promise<boolean> {
        const [result]: any = await getDb().execute(deleteEmailAccountQuery, [id])
        return result.affectedRows > 0
    }

    // queries
    async findById(id: number): Promise<EmailAccount | null> {
        const [rows]: any = await getDb().execute(findEmailAccountByIdQuery, [id] as any[])
        if (rows.length === 0) return null
        return new EmailAccount(rows[0])
    }
    async findByEmail(email: string): Promise<EmailAccount | null> {
        const [rows]: any = await getDb().execute(findEmailAccountByEmailQuery, [email] as any[])
        if (rows.length === 0) return null
        return new EmailAccount(rows[0])
    }
    async findFiltered(filters: EmailAccountFiltersDTO): Promise<{ records: EmailAccount[]; total_records: number }> {
        const { query, params } = buildFindEmailAccountsFilteredQuery(filters)
        const { query: countQuery, params: countParams } = buildCountEmailAccountsFilteredQuery(filters)

        const [rows]: any = await getDb().execute(query, params as any[])
        const [countResult]: any = await getDb().execute(countQuery, countParams as any[])

        return {
            records: rows.map((row: any) => new EmailAccount(row)),
            total_records: countResult[0].total_records
        }
    }
}
