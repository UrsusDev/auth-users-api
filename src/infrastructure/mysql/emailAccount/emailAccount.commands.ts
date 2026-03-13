import { EmailAccountReqDTO } from "@application/dtos/EmailAccount/EmailAccountReqDTO"


export const createEmailAccountQuery = `
    INSERT INTO auth_user_email_accounts (
        user_id,
        email,
        password,
        provider,
        port,
        is_primary,
        registered_by,
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
`

export const buildUpdateEmailAccountQuery = (emailAccount: EmailAccountReqDTO, sessionUserId: number) => {
    const setClause = Object.entries(emailAccount)
        .filter(([key]) => key !== 'id' && key !== 'updated_by')
        .map(([key, value]) => `${key} = ?`)
        .join(', ')
    return {
        query: `
        UPDATE auth_user_email_accounts
        SET 
            ${setClause},
            updated_at = NOW(),
            updated_by = ?
        WHERE id = ?
    `,
        params: [...Object.values(emailAccount), sessionUserId, emailAccount.id]
    }
}

export const updateIsPrimaryForUserQuery = `
    UPDATE auth_user_email_accounts
       SET is_primary = ?, updated_at = NOW(), updated_by = ?
     WHERE user_id = ?
`

export const deleteEmailAccountQuery = `
    DELETE FROM auth_user_email_accounts WHERE id = ?
`
