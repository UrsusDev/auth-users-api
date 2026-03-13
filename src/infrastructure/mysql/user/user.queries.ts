/**
 * @file user.queries.ts
 * Consultas SQL de lectura (SELECT) para la tabla auth_users.
 */

import { UserFiltersDTO } from '@application/dtos/User/UserFiltersDTO.js'

/** Busca un usuario por su ID */
export const findUserByIdQuery = `
  SELECT * FROM auth_users WHERE id = ? LIMIT 1
`

/** Busca un usuario por su email */
export const findUserByEmailQuery = `
  SELECT * FROM auth_users WHERE email = ? LIMIT 1
`

/**
 * Construye la query de búsqueda con filtros, paginación y ordenamiento
 * @param filters - Filtros, paginación y orden
 * @returns Query SQL y parámetros
 */
export const buildFindUsersFilteredQuery = (
    filters: UserFiltersDTO
): { query: string, params: (string | number | boolean)[] } => {
    const conditions: string[] = []
    const params: (string | number | boolean)[] = []

    if (filters.id) {
        conditions.push('id = ?')
        params.push(filters.id)
    }

    if (filters.user_name) {
        conditions.push('user_name LIKE ?')
        params.push(`%${filters.user_name}%`)
    }

    if (filters.email) {
        conditions.push('email LIKE ?')
        params.push(`%${filters.email}%`)
    }

    if (filters.is_active !== undefined && filters.is_active !== null) {
        conditions.push('is_active = ?')
        params.push(filters.is_active)
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
    const orderBy = filters.orderBy ?? 'registered_at'
    const orderDir = filters.orderDir ?? 'DESC'
    const limit = filters.limit ?? 25
    const offset = ((filters.page ?? 1) - 1) * limit

    return {
        query: `SELECT * FROM auth_users ${where} ORDER BY ${orderBy} ${orderDir} LIMIT ? OFFSET ?`,
        params: [...params, limit, offset]
    }
}

/**
 * Construye la query de conteo con filtros
 * @param filters - Filtros de búsqueda
 * @returns Query SQL y parámetros
 */
export const buildCountUsersFilteredQuery = (
    filters: UserFiltersDTO
): { query: string, params: (string | number | boolean)[] } => {
    const conditions: string[] = []
    const params: (string | number | boolean)[] = []

    if (filters.id) {
        conditions.push('id = ?')
        params.push(filters.id)
    }

    if (filters.user_name) {
        conditions.push('user_name LIKE ?')
        params.push(`%${filters.user_name}%`)
    }

    if (filters.email) {
        conditions.push('email LIKE ?')
        params.push(`%${filters.email}%`)
    }

    if (filters.is_active !== undefined && filters.is_active !== null) {
        conditions.push('is_active = ?')
        params.push(filters.is_active)
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

    return {
        query: `SELECT COUNT(*) as total_records FROM auth_users ${where}`,
        params
    }
}