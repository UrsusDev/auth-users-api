/**
 * @file user.commands.ts
 * Comandos SQL de escritura (INSERT, UPDATE, DELETE) para la tabla auth_users.
 */

/** Inserta un nuevo usuario */
export const insertUserCommand = `
  INSERT INTO auth_users (user_name, email, password, is_active, registered_by)
  VALUES (?, ?, ?, ?, ?)
`

/** Actualiza un usuario existente */
/**
 * Construye el comando UPDATE solo con los campos que se enviaron.
 * @param user - Campos a actualizar
 * @returns Query SQL y parámetros
 */
export const buildUpdateUserCommand = (user: {
    id: number
    user_name?: string
    email?: string
    password?: string
    is_active?: boolean
    updated_by?: number | null
}): { query: string, params: any[] } => {
    const fields: string[] = []
    const params: any[] = []

    if (user.user_name !== undefined) {
        fields.push('user_name = ?')
        params.push(user.user_name)
    }
    if (user.email !== undefined) {
        fields.push('email = ?')
        params.push(user.email)
    }
    if (user.password !== undefined) {
        fields.push('password = ?')
        params.push(user.password)
    }
    if (user.is_active !== undefined) {
        fields.push('is_active = ?')
        params.push(user.is_active)
    }
    if (user.updated_by !== undefined) {
        fields.push('updated_by = ?')
        params.push(user.updated_by)
    }

    fields.push('updated_at = NOW()')
    params.push(user.id)

    return {
        query: `UPDATE auth_users SET ${fields.join(', ')} WHERE id = ?`,
        params
    }
}

/** Soft delete: desactiva el usuario en lugar de eliminarlo */
export const deleteUserCommand = `
  delete from auth_users WHERE id = ?
`