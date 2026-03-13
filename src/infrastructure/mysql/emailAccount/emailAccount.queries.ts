/** Consultas SQL de lectura para auth_user_email_accounts */

import { EmailAccountFiltersDTO } from "@application/dtos/EmailAccount/EmailAccountFiltersDTO";

/** Busca una cuenta de email por ID */
export const findEmailAccountByIdQuery = `
    SELECT 
        ea.id,
        ea.user_id,
        u.user_name,
        ea.email,
        ea.password,
        ea.provider,
        ea.port,
        ea.is_primary,
        ea.is_active,
        ea.registered_at,
        ea.registered_by,
        rb.user_name AS registered_by_name,
        ea.updated_at,
        ea.updated_by,
        ub.user_name AS updated_by_name 
    FROM auth_user_email_accounts ea
        INNER JOIN auth_users u  ON u.id  = ea.user_id
        INNER JOIN auth_users rb ON rb.id = ea.registered_by
        LEFT JOIN auth_users ub  ON ub.id = ea.updated_by 
    WHERE ea.id = ?`;

/** Busca una cuenta de email por dirección de email */
export const findEmailAccountByEmailQuery = `
    SELECT 
        ea.id,
        ea.user_id,
        u.user_name,
        ea.email,
        ea.password,
        ea.provider,
        ea.port,
        ea.is_primary,
        ea.is_active,
        ea.registered_at,
        ea.registered_by,
        rb.user_name AS registered_by_name,
        ea.updated_at,
        ea.updated_by,
        ub.user_name AS updated_by_name 
    FROM auth_user_email_accounts ea
		INNER JOIN auth_users u  ON u.id  = ea.user_id
		INNER JOIN auth_users rb ON rb.id = ea.registered_by
		LEFT JOIN auth_users ub  ON ub.id = ea.updated_by 
    WHERE ea.email = ?`;

/** Construye query de búsqueda con filtros, paginación y ordenamiento */
export const buildFindEmailAccountsFilteredQuery = (filters: EmailAccountFiltersDTO) => {
    const conditions: string[] = [];
    const params: (string | number | boolean)[] = [];

    if (filters.id) {
        conditions.push('ea.id = ?');
        params.push(filters.id);
    }

    if (filters.user_id) {
        conditions.push('ea.user_id = ?');
        params.push(filters.user_id);
    }

    if (filters.user_name) {
        conditions.push('u.user_name LIKE ?');
        params.push(`%${filters.user_name}%`);
    }

    if (filters.email) {
        conditions.push('ea.email LIKE ?');
        params.push(`%${filters.email}%`);
    }

    if (filters.provider) {
        conditions.push('ea.provider = ?');
        params.push(filters.provider);
    }

    if (filters.is_active !== undefined && filters.is_active !== null) {
        conditions.push('ea.is_active = ?');
        params.push(filters.is_active);
    }

    if (filters.is_primary !== undefined && filters.is_primary !== null) {
        conditions.push('ea.is_primary = ?');
        params.push(filters.is_primary);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const orderBy = filters.orderBy ?? 'ea.registered_at';
    const orderDir = filters.orderDir ?? 'DESC';
    const limit = filters.limit ?? 25;
    const offset = ((filters.page ?? 1) - 1) * limit;

    return {
        query: `SELECT 
            ea.id,
            ea.user_id,
            u.user_name,
            ea.email,
            ea.password,
            ea.provider,
            ea.port,
            ea.is_primary,
            ea.is_active,
            ea.registered_at,
            ea.registered_by,
            rb.user_name AS registered_by_name,
            ea.updated_at,
            ea.updated_by,
            ub.user_name AS updated_by_name 
        FROM auth_user_email_accounts ea
            INNER JOIN auth_users u  ON u.id  = ea.user_id
            INNER JOIN auth_users rb ON rb.id = ea.registered_by
            LEFT JOIN auth_users ub  ON ub.id = ea.updated_by 
        ${where} ORDER BY ${orderBy} ${orderDir} LIMIT ? OFFSET ?`,
        params: [...params, limit, offset]
    }
}

/** Construye query de conteo con los mismos filtros (sin paginación) */
export const buildCountEmailAccountsFilteredQuery = (filters: EmailAccountFiltersDTO) => {
    const conditions: string[] = [];
    const params: (string | number | boolean)[] = [];

    if (filters.id) {
        conditions.push('ea.id = ?');
        params.push(filters.id);
    }

    if (filters.user_id) {
        conditions.push('ea.user_id = ?');
        params.push(filters.user_id);
    }

    if (filters.email) {
        conditions.push('ea.email LIKE ?');
        params.push(`%${filters.email}%`);
    }

    if (filters.is_active !== undefined && filters.is_active !== null) {
        conditions.push('ea.is_active = ?');
        params.push(filters.is_active);
    }

    if (filters.is_primary !== undefined && filters.is_primary !== null) {
        conditions.push('ea.is_primary = ?');
        params.push(filters.is_primary);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    return {
        query: `SELECT COUNT(*) as total_records 
                  FROM auth_user_email_accounts ea
                        INNER JOIN auth_users u  ON u.id  = ea.user_id
                        INNER JOIN auth_users rb ON rb.id = ea.registered_by
                        LEFT JOIN auth_users ub  ON ub.id = ea.updated_by 
                ${where}`,
        params
    }
}
